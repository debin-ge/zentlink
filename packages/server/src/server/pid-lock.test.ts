import { mkdtemp, open, readFile, rm, stat, utimes, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, test } from "vitest";

import {
  acquirePidLock,
  getPidLockInfo,
  isLocked,
  PidLockError,
  refreshPidLock,
  releasePidLock,
  updatePidLock,
} from "./pid-lock.js";

describe("pid-lock ownership", () => {
  test("writes and releases lock for explicit owner pid", async () => {
    const parent = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-owner-"));
    const zentlinkHome = join(parent, "home");
    const ownerPid = process.pid + 10_000;

    try {
      await (
        acquirePidLock as unknown as (
          home: string,
          sockPath: string | null,
          options: { ownerPid: number },
        ) => Promise<void>
      )(zentlinkHome, null, { ownerPid });

      if (process.platform !== "win32") {
        expect((await stat(zentlinkHome)).mode & 0o777).toBe(0o700);
      }
      const lock = await getPidLockInfo(zentlinkHome);
      expect(lock?.pid).toBe(ownerPid);
      expect(lock?.listen).toBeNull();
      expect(lock?.heartbeat).toBe(true);

      await (
        updatePidLock as unknown as (
          home: string,
          patch: { listen: string },
          options: { ownerPid: number },
        ) => Promise<void>
      )(zentlinkHome, { listen: "127.0.0.1:9368" }, { ownerPid });

      const updatedLock = await getPidLockInfo(zentlinkHome);
      expect(updatedLock?.listen).toBe("127.0.0.1:9368");

      await (
        releasePidLock as unknown as (home: string, options: { ownerPid: number }) => Promise<void>
      )(zentlinkHome, { ownerPid: ownerPid + 1 });
      const lockAfterWrongOwnerRelease = await getPidLockInfo(zentlinkHome);
      expect(lockAfterWrongOwnerRelease?.pid).toBe(ownerPid);

      await (
        releasePidLock as unknown as (home: string, options: { ownerPid: number }) => Promise<void>
      )(zentlinkHome, { ownerPid });
      const lockAfterOwnerRelease = await getPidLockInfo(zentlinkHome);
      expect(lockAfterOwnerRelease).toBeNull();
    } finally {
      await rm(parent, { recursive: true, force: true });
    }
  });

  test("keeps a stale heartbeat lock when the recorded pid is alive without a reachability check", async () => {
    const zentlinkHome = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-stale-heartbeat-"));
    const replacementOwnerPid = process.pid + 10_000;

    try {
      const pidPath = join(zentlinkHome, "zentlink.pid");
      await writeFile(
        pidPath,
        JSON.stringify({
          pid: process.pid,
          startedAt: new Date().toISOString(),
          hostname: "old-host",
          uid: process.getuid?.() ?? 0,
          listen: "127.0.0.1:9368",
          desktopManaged: true,
          heartbeat: true,
        }),
      );
      const staleTime = new Date(Date.now() - 10 * 60_000);
      await utimes(pidPath, staleTime, staleTime);

      await expect(isLocked(zentlinkHome)).resolves.toMatchObject({ locked: true });
      await expect(
        acquirePidLock(zentlinkHome, null, { ownerPid: replacementOwnerPid }),
      ).rejects.toThrow("Another Zentlink daemon is already running");

      const lock = await getPidLockInfo(zentlinkHome);
      expect(lock?.pid).toBe(process.pid);
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });

  test("preserves a stale live desktop heartbeat lock", async () => {
    const zentlinkHome = await mkdtemp(
      join(tmpdir(), "zentlink-pid-lock-stale-desktop-heartbeat-"),
    );
    const replacementOwnerPid = process.pid + 10_000;

    try {
      const pidPath = join(zentlinkHome, "zentlink.pid");
      await writeFile(
        pidPath,
        JSON.stringify({
          pid: process.pid,
          startedAt: new Date().toISOString(),
          hostname: "old-host",
          uid: process.getuid?.() ?? 0,
          listen: "127.0.0.1:9368",
          desktopManaged: true,
          heartbeat: true,
        }),
      );
      const staleTime = new Date(Date.now() - 10 * 60_000);
      await utimes(pidPath, staleTime, staleTime);

      await expect(
        acquirePidLock(zentlinkHome, null, { ownerPid: replacementOwnerPid }),
      ).rejects.toThrow("Another Zentlink daemon is already running");

      const lock = await getPidLockInfo(zentlinkHome);
      expect(lock?.pid).toBe(process.pid);
      expect(lock?.listen).toBe("127.0.0.1:9368");
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });

  test("keeps a stale live lock written by a pre-heartbeat daemon", async () => {
    const zentlinkHome = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-legacy-live-"));
    const pidPath = join(zentlinkHome, "zentlink.pid");

    try {
      await writeFile(
        pidPath,
        JSON.stringify({
          pid: process.pid,
          startedAt: new Date().toISOString(),
          hostname: "old-host",
          uid: process.getuid?.() ?? 0,
          listen: "127.0.0.1:9368",
          desktopManaged: true,
        }),
      );
      const staleTime = new Date(Date.now() - 10 * 60_000);
      await utimes(pidPath, staleTime, staleTime);

      await expect(
        acquirePidLock(zentlinkHome, null, { ownerPid: process.pid + 10_000 }),
      ).rejects.toThrow("Another Zentlink daemon is already running");

      const lock = await getPidLockInfo(zentlinkHome);
      expect(lock?.pid).toBe(process.pid);
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });

  test("preserves a stale live legacy desktop lock", async () => {
    const zentlinkHome = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-legacy-desktop-"));
    const replacementOwnerPid = process.pid + 10_000;
    const pidPath = join(zentlinkHome, "zentlink.pid");

    try {
      await writeFile(
        pidPath,
        JSON.stringify({
          pid: process.pid,
          startedAt: new Date().toISOString(),
          hostname: "old-host",
          uid: process.getuid?.() ?? 0,
          listen: "127.0.0.1:9368",
          desktopManaged: true,
        }),
      );
      const staleTime = new Date(Date.now() - 10 * 60_000);
      await utimes(pidPath, staleTime, staleTime);

      await expect(
        acquirePidLock(zentlinkHome, null, { ownerPid: replacementOwnerPid }),
      ).rejects.toThrow("Another Zentlink daemon is already running");

      const lock = await getPidLockInfo(zentlinkHome);
      expect(lock?.pid).toBe(process.pid);
      expect(lock?.heartbeat).toBeUndefined();
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });

  test("rejects a heartbeat refresh after another supervisor takes ownership", async () => {
    const zentlinkHome = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-refresh-owner-"));

    try {
      await acquirePidLock(zentlinkHome, null, { ownerPid: process.pid + 10_000 });

      await expect(refreshPidLock(zentlinkHome, { ownerPid: process.pid })).rejects.toBeInstanceOf(
        PidLockError,
      );
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });

  test("retries a heartbeat refresh while its owner is rewriting the lock", async () => {
    const zentlinkHome = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-refresh-rewrite-"));
    const pidPath = join(zentlinkHome, "zentlink.pid");

    try {
      await acquirePidLock(zentlinkHome, null, { ownerPid: process.pid });
      const lock = await getPidLockInfo(zentlinkHome);
      expect(lock).not.toBeNull();

      const rewriteHandle = await open(pidPath, "r+");
      await rewriteHandle.truncate(0);

      const refresh = refreshPidLock(zentlinkHome, { ownerPid: process.pid });
      await new Promise((resolve) => setTimeout(resolve, 250));
      await rewriteHandle.writeFile(JSON.stringify(lock));
      await rewriteHandle.close();

      await expect(refresh).resolves.toBeUndefined();
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });

  test("keeps a fresh lock when the recorded pid is alive", async () => {
    const zentlinkHome = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-fresh-heartbeat-"));

    try {
      await writeFile(
        join(zentlinkHome, "zentlink.pid"),
        JSON.stringify({
          pid: process.pid,
          startedAt: new Date().toISOString(),
          hostname: "current-host",
          uid: process.getuid?.() ?? 0,
          listen: "127.0.0.1:9368",
          desktopManaged: true,
          heartbeat: true,
        }),
      );

      await expect(
        acquirePidLock(zentlinkHome, null, { ownerPid: process.pid + 10_000 }),
      ).rejects.toThrow("Another Zentlink daemon is already running");

      const lock = await getPidLockInfo(zentlinkHome);
      expect(lock?.pid).toBe(process.pid);
      expect(lock?.listen).toBe("127.0.0.1:9368");
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });

  test("starts over an empty lock file left by a supervisor killed before writing it", async () => {
    const zentlinkHome = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-empty-"));
    const ownerPid = process.pid + 10_000;

    try {
      await writeFile(join(zentlinkHome, "zentlink.pid"), "");

      await expect(getPidLockInfo(zentlinkHome)).resolves.toBeNull();
      await acquirePidLock(zentlinkHome, null, { ownerPid });

      const lock = await getPidLockInfo(zentlinkHome);
      expect(lock?.pid).toBe(ownerPid);
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });

  test("keeps a lock file whose contents cannot be read as a lock", async () => {
    const zentlinkHome = await mkdtemp(join(tmpdir(), "zentlink-pid-lock-unparseable-"));
    const pidPath = join(zentlinkHome, "zentlink.pid");

    try {
      await writeFile(pidPath, JSON.stringify({ pid: "unknown" }));

      await expect(
        acquirePidLock(zentlinkHome, null, { ownerPid: process.pid + 10_000 }),
      ).rejects.toThrow("Cannot read daemon state");

      await expect(readFile(pidPath, "utf-8")).resolves.toBe(JSON.stringify({ pid: "unknown" }));
    } finally {
      await rm(zentlinkHome, { recursive: true, force: true });
    }
  });
});
