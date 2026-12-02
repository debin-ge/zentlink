"""Builds every Zentlink logo asset from one geometry definition.

Run from anywhere:  python3 brand/logo/build.py           (writes brand/logo/{svg,png,...})
                    python3 brand/logo/build.py --install (also copies into the packages)

Needs Google Chrome (rasterizes the SVGs), Pillow, and macOS `iconutil` for the .icns.
"""

import os
import shutil
import struct
import subprocess
import sys
import tempfile
from io import BytesIO

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# ---------------------------------------------------------------------------
# Palette
# ---------------------------------------------------------------------------
BG = "#0E1312"  # plate
INK = "#F5F7F6"  # cells on dark
INK_DARK = "#0E1312"  # cells on light
LIGHT_BG = "#F3F5F4"
CURSOR = "#3DDC97"  # the agent's cursor
DEV_BG = "#1463FF"  # dev-build plate
RUNNING = "#3B82F6"  # favicon status badges (unchanged from the previous icon set)
ATTENTION = "#22C55E"

# ---------------------------------------------------------------------------
# Geometry: a Z on a 5x5 grid, listed in stroke order (top bar, diagonal,
# bottom bar). Cells brighten along the stroke, like text streaming out of an
# agent, and the last cell is the green cursor.
# ---------------------------------------------------------------------------
Z = [(0, c) for c in range(5)] + [(1, 3), (2, 2), (3, 1)] + [(4, c) for c in range(5)]
CURSOR_CELL = Z[-1]
TRAIL = {cell: round(0.38 + 0.62 * i / (len(Z) - 2), 2) for i, cell in enumerate(Z[:-1])}

# Icon canvas: 700 units, cells 70 + 10 gap, grid 390 wide starting at 155.
CANVAS, ORIGIN, CELL, STEP, CELL_RX, PLATE_RX = 700, 155, 70, 80, 16, 156


def svg(w, h, body, vb=None, extra=""):
    vb = vb or f"0 0 {w} {h}"
    return (
        f'<svg width="{w}" height="{h}" viewBox="{vb}" fill="none" '
        f'xmlns="http://www.w3.org/2000/svg"{extra}>\n{body}\n</svg>\n'
    )


def cells(ink, cursor=CURSOR, trail=True, origin=ORIGIN, step=STEP, size=CELL, rx=CELL_RX, attrs=None):
    out = []
    for i, (r, c) in enumerate(Z):
        is_cur = (r, c) == CURSOR_CELL
        fill = cursor if is_cur else ink
        op = "" if is_cur or not trail or TRAIL[(r, c)] == 1 else f' fill-opacity="{TRAIL[(r, c)]}"'
        extra = attrs(i, is_cur) if attrs else ""
        out.append(
            f'  <rect x="{origin + c * step}" y="{origin + r * step}" width="{size}" height="{size}" '
            f'rx="{rx}" fill="{fill}"{op}{extra}/>'
        )
    return out


def plate(fill, rx=PLATE_RX):
    return f'  <rect width="{CANVAS}" height="{CANVAS}" rx="{rx}" fill="{fill}"/>'


def icon(bg=BG, ink=INK, cursor=CURSOR, rx=PLATE_RX):
    return svg(CANVAS, CANVAS, "\n".join([plate(bg, rx)] + cells(ink, cursor)))


def mark(ink, cursor=CURSOR, extra=""):
    """The cells alone, no plate, cropped to the grid."""
    return svg(390, 390, "\n".join(cells(ink, cursor, origin=0)), extra=extra)


# Favicon: drawn on a 16px grid so 16/32/48px renders land on whole pixels.
# 2px cells, 1px gaps, 1px margin. The plate radius stays <= 2 so it never clips a cell.
def favicon(size=16, badge=None):
    body = [f'  <rect width="16" height="16" rx="2" fill="{BG}"/>']
    body += cells(INK, origin=1, step=3, size=2, rx=0)
    if badge:
        body.append(f'  <circle cx="13" cy="13" r="3.6" fill="{badge}" stroke="{BG}" stroke-width="1.2"/>')
    return svg(size, size, "\n".join(body), vb="0 0 16 16", extra=' shape-rendering="crispEdges"')


# macOS / desktop: Apple's icon grid puts an 824px plate inside a 1024px canvas,
# with a soft shadow beneath it.
def desktop_icon(bg=BG):
    s = 824 / CANVAS
    body = [
        '  <defs><filter id="s" x="-10%" y="-10%" width="120%" height="125%">'
        '<feDropShadow dx="0" dy="10" stdDeviation="12" flood-opacity="0.28"/></filter></defs>',
        f'  <g transform="translate(100 100) scale({s:.6f})">',
        f'    <rect width="{CANVAS}" height="{CANVAS}" rx="{PLATE_RX}" fill="{bg}" filter="url(#s)"/>',
    ]
    body += ["  " + c for c in cells(INK)]
    body.append("  </g>")
    return svg(1024, 1024, "\n".join(body))


# Android adaptive icon foreground: transparent 108dp canvas, art inside the
# 66dp safe zone. The grid takes 440 of 1024 px, centred (same scale as before).
def android_foreground():
    s = 440 / 390
    body = [f'  <g transform="translate({(1024 - 440) / 2} {(1024 - 440) / 2}) scale({s:.6f})">']
    body += ["  " + c for c in cells(INK, origin=0)]
    body.append("  </g>")
    return svg(1024, 1024, "\n".join(body))


# Android notification icon: white silhouette on transparent, solid cells (the
# system tints it and only reads alpha).
def notification_icon():
    return svg(390, 390, "\n".join(cells("#FFFFFF", cursor="#FFFFFF", trail=False, origin=0)))


# ---------------------------------------------------------------------------
# Wordmark: ZENTLINK in a pixel face on the same 5-row grid, closed by a
# full-height cursor block.
# ---------------------------------------------------------------------------
FONT = {
    "Z": ["11111", "00010", "00100", "01000", "11111"],
    "E": ["1111", "1000", "1110", "1000", "1111"],
    "N": ["10001", "11001", "10101", "10011", "10001"],
    "T": ["11111", "00100", "00100", "00100", "00100"],
    "I": ["111", "010", "010", "010", "111"],
    "L": ["1000", "1000", "1000", "1000", "1111"],
    "K": ["1001", "1010", "1100", "1010", "1001"],
}
WM_UNIT, WM_SIZE, WM_RX = 80, 74, 10


def wordmark_parts(ink, dx=0, dy=0):
    parts, x = [], 0
    for ch in "ZENTLINK":
        glyph = FONT[ch]
        for r, row in enumerate(glyph):
            for c, bit in enumerate(row):
                if bit == "1":
                    parts.append(
                        f'  <rect x="{dx + (x + c) * WM_UNIT}" y="{dy + r * WM_UNIT}" width="{WM_SIZE}" '
                        f'height="{WM_SIZE}" rx="{WM_RX}" fill="{ink}"/>'
                    )
        x += len(glyph[0]) + 1
    parts.append(
        f'  <rect x="{dx + x * WM_UNIT}" y="{dy}" width="{WM_SIZE}" height="{4 * WM_UNIT + WM_SIZE}" '
        f'rx="{WM_RX}" fill="{CURSOR}"/>'
    )
    w = x * WM_UNIT + WM_SIZE
    h = 4 * WM_UNIT + WM_SIZE
    return w, h, parts


def wordmark(ink):
    w, h, parts = wordmark_parts(ink)
    return svg(w, h, "\n".join(parts))


def lockup(ink):
    """Icon plate + wordmark. The wordmark is 0.56x the icon height, centred."""
    s = 0.56
    w, h, _ = wordmark_parts(ink)
    gap = 120
    body = [plate(BG)] + cells(INK)
    body.append(f'  <g transform="translate({CANVAS + gap} {(CANVAS - h * s) / 2:.1f}) scale({s})">')
    body += ["  " + p for p in wordmark_parts(ink)[2]]
    body.append("  </g>")
    return svg(int(CANVAS + gap + w * s), CANVAS, "\n".join(body))


def animated():
    """Cells light up in stroke order (to their trail opacity), then the cursor blinks."""
    style = [
        "  <style>",
        "    .c{opacity:0;transform-box:fill-box;transform-origin:center;animation:on .18s ease-out forwards}",
        "    .k{animation:on .18s ease-out forwards,blink 1.06s steps(1) 1.9s infinite}",
        "    @keyframes on{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}",
        "    @keyframes blink{0%{opacity:1}50%{opacity:0}}",
        "    @media (prefers-reduced-motion:reduce){.c{animation:none;opacity:1}}",
        "  </style>",
    ]

    def attrs(i, is_cur):
        return f' class="c{" k" if is_cur else ""}" style="animation-delay:{0.2 + i * 0.09:.2f}s"'

    return svg(CANVAS, CANVAS, "\n".join(style + [plate(BG)] + cells(INK, attrs=attrs)))


# ---------------------------------------------------------------------------
# Rasterization
# ---------------------------------------------------------------------------
def rasterize(svg_text, render=1024):
    """Render square SVG text to an RGBA image of render x render via headless Chrome."""
    return rasterize_wide(svg_text, render, render)


def rasterize_wide(svg_text, width, height):
    with tempfile.TemporaryDirectory() as tmp:
        src, html, out = (os.path.join(tmp, n) for n in ("in.svg", "in.html", "out.png"))
        open(src, "w").write(svg_text)
        open(html, "w").write(
            "<!doctype html><style>html,body{margin:0;background:transparent}"
            f"img{{display:block;width:{width}px;height:{height}px}}</style><img src='in.svg'>"
        )
        subprocess.run(
            [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
             "--default-background-color=00000000", "--force-device-scale-factor=1",
             f"--window-size={width},{height}", f"--screenshot={out}", f"file://{html}"],
            check=True, capture_output=True,
        )
        im = Image.open(out).convert("RGBA")
        im.load()
        return im


def opaque(im, color=BG):
    """Flatten onto a solid colour and drop alpha (App Store / Play Store requirement)."""
    base = Image.new("RGBA", im.size, color)
    base.alpha_composite(im)
    return base.convert("RGB")


def write_ico(path, images):
    """ICO with PNG-encoded entries (supported by Windows Vista+ and every browser)."""
    blobs = []
    for im in images:
        buf = BytesIO()
        im.save(buf, "PNG")
        blobs.append((im.size[0], buf.getvalue()))
    header = struct.pack("<HHH", 0, 1, len(blobs))
    offset = 6 + 16 * len(blobs)
    entries, data = b"", b""
    for size, blob in blobs:
        dim = 0 if size >= 256 else size
        entries += struct.pack("<BBBBHHII", dim, dim, 0, 0, 1, 32, len(blob), offset + len(data))
        data += blob
    with open(path, "wb") as f:
        f.write(header + entries + data)


def write_icns(path, master):
    with tempfile.TemporaryDirectory() as tmp:
        iconset = os.path.join(tmp, "icon.iconset")
        os.mkdir(iconset)
        for base in (16, 32, 128, 256, 512):
            for scale in (1, 2):
                px = base * scale
                name = f"icon_{base}x{base}{'@2x' if scale == 2 else ''}.png"
                master.resize((px, px), Image.LANCZOS).save(os.path.join(iconset, name))
        subprocess.run(["iconutil", "-c", "icns", iconset, "-o", path], check=True)


# ---------------------------------------------------------------------------
# Build
# ---------------------------------------------------------------------------
def out(*parts):
    path = os.path.join(HERE, *parts)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    return path


def save_svg(name, text):
    with open(out("svg", name), "w") as f:
        f.write(text)


def build():
    # --- Vector sources --------------------------------------------------
    sources = {
        "icon.svg": icon(),
        "icon-light.svg": icon(LIGHT_BG, INK_DARK),
        "icon-square.svg": icon(rx=0),
        "icon-dev.svg": icon(DEV_BG),
        "icon-desktop.svg": desktop_icon(),
        "icon-desktop-dev.svg": desktop_icon(DEV_BG),
        "mark-white.svg": mark(INK),
        "mark-black.svg": mark(INK_DARK),
        "mark-mono.svg": mark("currentColor", cursor="currentColor"),
        "favicon.svg": favicon(),
        "favicon-running.svg": favicon(badge=RUNNING),
        "favicon-attention.svg": favicon(badge=ATTENTION),
        "wordmark-white.svg": wordmark(INK),
        "wordmark-black.svg": wordmark(INK_DARK),
        "lockup-white.svg": lockup(INK),
        "lockup-black.svg": lockup(INK_DARK),
        "animated.svg": animated(),
        "android-foreground.svg": android_foreground(),
        "notification.svg": notification_icon(),
    }
    for name, text in sources.items():
        save_svg(name, text)

    # --- Raster -----------------------------------------------------------
    # Favicon masters render at 960px (a multiple of 16, 32, 48 and 64) so a box
    # filter lands every 2-unit cell on whole pixels. Everything else renders at 1024.
    r = {}
    for key in ("icon.svg", "icon-light.svg", "icon-square.svg", "icon-desktop.svg", "icon-desktop-dev.svg",
                "android-foreground.svg", "mark-white.svg", "mark-black.svg", "notification.svg"):
        r[key] = rasterize(sources[key])
    for key in ("favicon.svg", "favicon-running.svg", "favicon-attention.svg"):
        r[key] = rasterize(sources[key], 960)

    def size(key, px):
        return r[key].resize((px, px), Image.BOX if key.startswith("favicon") else Image.LANCZOS)

    for px in (16, 32, 48, 64, 128, 180, 192, 256, 512, 1024):
        size("icon.svg", px).save(out("png", f"icon-{px}.png"))
    for px in (256, 512, 1024):
        size("icon-light.svg", px).save(out("png", f"icon-light-{px}.png"))
        size("mark-white.svg", px).save(out("png", f"mark-white-{px}.png"))
        size("mark-black.svg", px).save(out("png", f"mark-black-{px}.png"))
    for px in (16, 32, 48, 64):
        size("favicon.svg", px).save(out("png", f"favicon-{px}.png"))
    for state in ("running", "attention"):
        size(f"favicon-{state}.svg", 48).save(out("png", f"favicon-{state}-48.png"))
    wm_w, wm_h, _ = wordmark_parts(INK)
    for ink in ("white", "black"):
        rasterize_wide(sources[f"wordmark-{ink}.svg"], 1200, round(1200 * wm_h / wm_w)).save(
            out("png", f"wordmark-{ink}-1200.png"))
        lw = int(sources[f"lockup-{ink}.svg"].split('width="')[1].split('"')[0])
        rasterize_wide(sources[f"lockup-{ink}.svg"], 1600, round(1600 * CANVAS / lw)).save(
            out("png", f"lockup-{ink}-1600.png"))

    # Platform sets
    square = r["icon-square.svg"]
    opaque(square).save(out("ios", "AppIcon-1024.png"))
    square.resize((180, 180), Image.LANCZOS).save(out("web", "apple-touch-icon.png"))
    square.resize((192, 192), Image.LANCZOS).save(out("web", "pwa-icon-192.png"))
    square.resize((512, 512), Image.LANCZOS).save(out("web", "pwa-icon-512.png"))
    write_ico(out("web", "favicon.ico"), [size("favicon.svg", px) for px in (16, 32, 48)])

    opaque(square).resize((512, 512), Image.LANCZOS).save(out("android", "play-store-512.png"))
    r["android-foreground.svg"].save(out("android", "adaptive-foreground-1024.png"))
    note = r["notification.svg"].resize((72, 72), Image.LANCZOS)
    note_canvas = Image.new("RGBA", (96, 96), (0, 0, 0, 0))
    note_canvas.alpha_composite(note, (12, 12))
    note_canvas.save(out("android", "notification-96.png"))

    desk = r["icon-desktop.svg"]
    desk.save(out("desktop", "icon-1024.png"))
    desk.resize((512, 512), Image.LANCZOS).save(out("desktop", "icon.png"))
    for px, name in ((32, "32x32.png"), (64, "64x64.png"), (128, "128x128.png"), (256, "128x128@2x.png")):
        desk.resize((px, px), Image.LANCZOS).save(out("desktop", name))
    r["icon-desktop-dev.svg"].resize((1254, 1254), Image.LANCZOS).save(out("desktop", "icon-dev.png"))
    write_icns(out("desktop", "icon.icns"), desk)
    write_ico(out("desktop", "icon.ico"),
              [size("favicon.svg", 16), size("icon.svg", 24), size("favicon.svg", 32), size("favicon.svg", 48),
               size("icon.svg", 64), size("icon.svg", 256)])

    return sources


# ---------------------------------------------------------------------------
# Install into the packages (same filenames the configs already point at)
# ---------------------------------------------------------------------------
INSTALL = {
    # website
    "svg/mark-white.svg": ["packages/website/public/logo.svg"],
    "web/favicon.ico": ["packages/website/public/favicon.ico"],
    # app (Expo)
    "ios/AppIcon-1024.png": ["packages/app/assets/images/icon.png",
                             "packages/app/ios/ZentlinkDebug/Images.xcassets/AppIcon.appiconset/App-Icon-1024x1024@1x.png"],
    "android/adaptive-foreground-1024.png": ["packages/app/assets/images/android-icon-foreground.png"],
    "android/notification-96.png": ["packages/app/assets/images/notification-icon.png"],
    "png/favicon-48.png": ["packages/app/assets/images/favicon.png",
                           "packages/app/assets/images/favicon-dark.png",
                           "packages/app/assets/images/favicon-light.png"],
    "png/favicon-running-48.png": ["packages/app/assets/images/favicon-dark-running.png",
                                   "packages/app/assets/images/favicon-light-running.png"],
    "png/favicon-attention-48.png": ["packages/app/assets/images/favicon-dark-attention.png",
                                     "packages/app/assets/images/favicon-light-attention.png"],
    "web/apple-touch-icon.png": ["packages/app/public/apple-touch-icon.png"],
    "web/pwa-icon-192.png": ["packages/app/public/pwa-icon-192.png"],
    "web/pwa-icon-512.png": ["packages/app/public/pwa-icon-512.png"],
    "android/play-store-512.png": ["fastlane/metadata/android/en-US/images/icon.png"],
    # desktop (Electron)
    "desktop/icon.png": ["packages/desktop/assets/icon.png"],
    "desktop/icon.icns": ["packages/desktop/assets/icon.icns"],
    "desktop/icon.ico": ["packages/desktop/assets/icon.ico"],
    "desktop/icon-dev.png": ["packages/desktop/assets/icon-dev.png"],
    "desktop/32x32.png": ["packages/desktop/assets/32x32.png"],
    "desktop/64x64.png": ["packages/desktop/assets/64x64.png"],
    "desktop/128x128.png": ["packages/desktop/assets/128x128.png"],
    "desktop/128x128@2x.png": ["packages/desktop/assets/128x128@2x.png"],
}

# SVG favicons are written with the size the old files declared (48px).
SVG_INSTALL = {
    "favicon.svg": ["packages/website/public/favicon.svg",
                    "packages/app/assets/images/favicon-dark.svg",
                    "packages/app/assets/images/favicon-light.svg"],
    "favicon-running.svg": ["packages/app/assets/images/favicon-dark-running.svg",
                            "packages/app/assets/images/favicon-light-running.svg"],
    "favicon-attention.svg": ["packages/app/assets/images/favicon-dark-attention.svg",
                              "packages/app/assets/images/favicon-light-attention.svg"],
}


def install():
    for src, dests in INSTALL.items():
        for dest in dests:
            shutil.copyfile(os.path.join(HERE, src), os.path.join(REPO, dest))
    for name, dests in SVG_INSTALL.items():
        text = open(os.path.join(HERE, "svg", name)).read().replace('width="16" height="16"', 'width="48" height="48"', 1)
        for dest in dests:
            open(os.path.join(REPO, dest), "w").write(text)
    # Expo's splash image: the plated icon, rendered at 3x its 200pt display width.
    Image.open(os.path.join(HERE, "png", "icon-1024.png")).resize((600, 600), Image.LANCZOS).save(
        os.path.join(REPO, "packages/app/assets/images/splash-icon.png"))


if __name__ == "__main__":
    build()
    if "--install" in sys.argv:
        install()
    print("ok")
