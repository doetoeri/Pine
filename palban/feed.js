// Stay on the public stream when available. Polling also supports older deployments.
export function followBoard(url, onView, onDisconnect) {
  let active = false;
  let source;
  let streaming = false;
  let revision = -1;
  let generation = 0;
  let reconnectDelay = 800;
  let pollTimer, retryTimer, deadline;

  function publish(value) {
    if (!value || !(value.stage || value.rules)) return false;
    const { revision: next, ...view } = value;
    if (Number.isFinite(next)) {
      if (next < revision) return true;
      revision = next;
    }
    onView(view);
    return true;
  }

  function poll(delay) {
    clearTimeout(pollTimer);
    if (!active || streaming) return;
    const request = generation;
    pollTimer = setTimeout(async () => {
      let retry = 750;
      try {
        const response = await fetch(url, {
          cache: "no-store",
          signal: AbortSignal.timeout(4000),
        });
        if (!response.ok) throw new Error("board-unavailable");
        const value = await response.json();
        if (active && !streaming && request === generation) publish(value);
      } catch {
        retry = 1250;
        if (active && !streaming && request === generation) onDisconnect();
      } finally {
        if (active && !streaming && request === generation) poll(retry);
      }
    }, delay);
  }

  function disconnect(current, rotate = false) {
    if (source !== current) return;
    current.close();
    source = undefined;
    streaming = false;
    generation++;
    clearTimeout(deadline);
    if (!active) return;
    poll(rotate ? 350 : 0);
    clearTimeout(retryTimer);
    retryTimer = setTimeout(connect, rotate ? 75 : reconnectDelay);
    reconnectDelay = rotate ? 800 : Math.min(reconnectDelay * 2, 8000);
  }

  function connect() {
    if (!active || !globalThis.EventSource || source) return;
    const streamUrl = new URL(url, location.href);
    streamUrl.searchParams.set("stream", "1");
    const current = (source = new EventSource(streamUrl));
    const watch = (ms) => {
      clearTimeout(deadline);
      deadline = setTimeout(() => disconnect(current), ms);
    };
    watch(5500);
    current.addEventListener("board", (event) => {
      if (source !== current) return;
      let value;
      try {
        value = JSON.parse(event.data);
      } catch {
        disconnect(current);
        return;
      }
      if (!publish(value)) return;
      streaming = true;
      clearTimeout(pollTimer);
      reconnectDelay = 800;
      watch(9500);
    });
    current.addEventListener("ping", () => {
      if (source === current && streaming) watch(9500);
    });
    current.addEventListener("rotate", () => disconnect(current, true));
    current.onerror = () => disconnect(current);
  }

  function visibility() {
    const visible = !document.hidden;
    if (active === visible) return;
    active = visible;
    if (visible) {
      connect();
      poll(320);
    } else {
      generation++;
      clearTimeout(pollTimer);
      clearTimeout(retryTimer);
      clearTimeout(deadline);
      source?.close();
      source = undefined;
      streaming = false;
    }
  }

  document.addEventListener("visibilitychange", visibility);
  visibility();
}
