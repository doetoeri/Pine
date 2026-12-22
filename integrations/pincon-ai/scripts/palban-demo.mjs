// Local rehearsal server. Never imports Firebase or accepts real account credentials.
import { createServer } from "node:http";
import { readFileSync, existsSync, writeFileSync, renameSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { extname } from "node:path";
import { board, initial, operate, readActions } from "../lib/palban.mjs";
import { streamBoard } from "../lib/palban-stream.mjs";
const site = new URL("../../../", import.meta.url);
const dbPath = process.env.PALBAN_DEMO_PATH;
const roster = Array.from({ length: 33 }, (_, i) => ({
  uid: i === 32 ? "guest" : "rep" + (i + 1),
  number: i + 1,
  classKey: "1-8",
  status: "ACTIVE",
}));
const host = { ...roster[0], uid: "host", operator: true };
function start() {
  const d = initial();
  const s = d.setup;
  s.teams.forEach((team, i) => (team.uid = roster[i].uid));
  operate(d, host, { action: "open", rev: s.rev }, roster);
  const words = [
    ["연필", "지우개", "샤프"],
    ["축구", "피구", "농구"],
    ["빙고", "끝말잇기", "보드게임"],
  ];
  for (let i = 0; i < 24; i++) {
    const answers = s.questions.map((q, j) => {
      const choices = q.choices.length ? q.choices : words[Math.floor(j / 4)];
      return choices[(j + [0, 0, 0, 1, 1, 2, 3, 4][i % 8]) % choices.length];
    });
    operate(d, roster[i], {
      action: "submit",
      nonce: "demo" + i,
      edition: s.edition,
      answers,
    });
  }
  for (const i of [3, 7, 11]) {
    const names = operate(d, host, { action: "admin" }).rows[i].rows.map(
      (r) => ({ value: r.value, name: r.value }),
    );
    s.stage = "review";
    operate(d, host, { action: "review", rev: s.rev, index: i, names });
    s.stage = "survey";
  }
  return d;
}
let state =
  dbPath && existsSync(dbPath) ? JSON.parse(readFileSync(dbPath)) : start();
function save(d) {
  if (dbPath) {
    writeFileSync(dbPath + ".tmp", JSON.stringify(d), { mode: 0o600 });
    renameSync(dbPath + ".tmp", dbPath);
  }
  state = d;
}
save(state);
let practiceState = initial();
const feeds = new Map(
  [false, true].map((practice) => [
    practice,
    { listeners: new Set(), revision: Date.now() },
  ]),
);
const projection = (practice) => ({
  ...board((practice ? practiceState : state).setup),
  practice,
  revision: feeds.get(practice).revision,
});
const types = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};
createServer(async (req, res) => {
  function send(status, type, body) {
    res.writeHead(status, {
      "Content-Type": type,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(body);
  }
  const path = new URL(req.url, "http://localhost").pathname;
  try {
    if (path === "/firebase-config.js")
      return send(200, types[".js"], "globalThis.PALBAN_DEMO=true;");
    if (
      path === "/api/class-ops/palban" ||
      path === "/api/class-ops/palban/practice"
    ) {
      const practice = path.endsWith("/practice");
      const feed = feeds.get(practice);
      if (req.method === "GET") {
        if (/\btext\/event-stream\b/.test(req.headers.accept || "")) {
          return streamBoard(res, {}, (update) => {
            feed.listeners.add(update);
            update(projection(practice));
            return () => feed.listeners.delete(update);
          });
        }
        return send(
          200,
          "application/json",
          JSON.stringify(projection(practice)),
        );
      }
      let raw = "";
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 50000) throw Error();
      }
      const b = JSON.parse(raw);
      const actor = b.as === "host" ? host : roster.find((p) => p.uid === b.as);
      const d = structuredClone(practice ? practiceState : state);
      const value = operate(d, actor, b, roster, { practice });
      if (!readActions.has(b.action)) {
        if (practice) practiceState = d;
        else save(d);
        feed.revision = Math.max(feed.revision + 1, Date.now());
        const projected = projection(practice);
        for (const update of feed.listeners) update(projected);
      }
      return send(
        200,
        "application/json",
        JSON.stringify({ ...value, practice }),
      );
    }
    const alias = {
      "/": "/palban/",
      "/admin": "/palban/admin/",
      "/host": "/palban/admin/",
      "/board": "/palban/board/",
      "/team": "/palban/team/",
    };
    if (alias[path] || /^\/palban(\/(admin|team|board))?$/.test(path)) {
      res.writeHead(302, { Location: alias[path] || path + "/" });
      return res.end();
    }
    if (
      !/^\/palban\/(?:[a-z]+\.(?:css|js)|(?:admin|team|board)\/|)$/.test(
        path,
      ) &&
      !/^\/palban\/media\/[a-z]+\.(?:woff2|webp)$/.test(path) &&
      ![
        "/next/assets/pincon-icon.svg",
        "/integrations/palban/public/fonts/black-han-sans.woff2",
      ].includes(path)
    ) {
      return send(404, "text/plain", "Not found");
    }
    const file = fileURLToPath(
      new URL("." + path + (path.endsWith("/") ? "index.html" : ""), site),
    );
    return send(200, types[extname(file)], readFileSync(file));
  } catch (err) {
    send(
      err.status || 400,
      "application/json",
      JSON.stringify({
        error: err.eventError ? err.message : "요청을 확인하세요.",
      }),
    );
  }
}).listen(
  Number(process.env.PORT || 18766),
  process.env.PALBAN_HOST || "127.0.0.1",
);
