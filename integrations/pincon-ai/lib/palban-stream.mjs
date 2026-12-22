// This transport receives only the public board projection.
export function streamBoard(res, headers, subscribe) {
  return new Promise((resolve) => {
    let unsubscribe;
    let closed = false;
    const cleanup = () => {
      if (closed) return;
      closed = true;
      clearInterval(heartbeat);
      clearTimeout(lifetime);
      unsubscribe?.();
      resolve();
    };
    const finish = (rotate = false) => {
      if (closed) return;
      if (rotate) res.write("event: rotate\ndata: {}\n\n");
      cleanup();
      res.end();
    };
    const heartbeat = setInterval(() => {
      if (!closed) res.write("event: ping\ndata: {}\n\n");
    }, 4000);
    // Keep requests bounded across Vercel instances and reconnect before platform timeouts.
    const lifetime = setTimeout(() => finish(true), 24_000);
    res.once("close", cleanup);
    res.once("error", cleanup);
    try {
      res.writeHead(200, {
        ...headers,
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-store, no-transform",
        "X-Accel-Buffering": "no",
      });
      res.write(": board\n\n");
      unsubscribe = subscribe((view) => {
        if (!closed)
          res.write("event: board\ndata: " + JSON.stringify(view) + "\n\n");
      }, finish);
      if (closed) unsubscribe?.();
    } catch {
      finish();
    }
  });
}
