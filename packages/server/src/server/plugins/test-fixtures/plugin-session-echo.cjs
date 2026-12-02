process.on("message", (message) => {
  if (message?.type !== "zentlink_frame") return;
  process.send?.(message);
});
