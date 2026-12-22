import {
  corsHeaders,
  requireProfile,
  isClassOperator,
  SCHOOL_ID,
} from "../../lib/class-accounts.mjs";
import { classUsers } from "../../lib/class-ops-store.mjs";
import { firestore } from "../../lib/firebase.mjs";
import { sendJson, jsonBody } from "../../lib/request.mjs";
import {
  board,
  check,
  initial,
  operate,
  publicScoreView,
  readActions,
} from "../../lib/palban.mjs";
import { notificationRecord } from "../accounts/personal-notifications.mjs";
import { streamBoard } from "../../lib/palban-stream.mjs";

const reminder = {
  title: "8반 학급조사 참여 안내",
  body: "아직 학급조사 응답이 접수되지 않았어요. PinCon 알림을 확인한 뒤 https://pincon.app/palban/ 에서 학급조사에 참여해 주세요.",
};

async function writeReminders(tx, db, actor, targets) {
  if (!targets.length) return { sent: 0, alreadySent: 0 };
  const notifications = db.collection(
    `schools/${SCHOOL_ID}/personalNotifications`,
  );
  const refs = targets.map(({ key }) => notifications.doc("palban-" + key));
  const snapshots = await tx.getAll(...refs);
  let sent = 0;
  for (const [i, snapshot] of snapshots.entries()) {
    if (snapshot.exists) continue;
    tx.create(
      snapshot.ref,
      notificationRecord(actor, targets[i].person, reminder),
    );
    sent++;
  }
  return { sent, alreadySent: targets.length - sent };
}

export function eventStore(db, eventId, options = {}) {
  // Server-only documents. Never expose the private event snapshot to the board.
  const ref = db
    .collection("palbanEvents2026")
    .doc(eventId)
    .collection("parts");
  const parts = ["setup", "ballots", "receipts", "checkpoint"];
  const publicBoard = ref.doc("board");
  let pending = Promise.resolve();
  async function readProjection(snapshot) {
    if (!snapshot.exists) return { view: board(initial().setup), revision: 0 };
    const view = JSON.parse(snapshot.get("json"));
    if (
      !view.cue &&
      ["collect", "reveal"].includes(view.stage) &&
      !view.perQuestion
    ) {
      const setup = await ref.doc("setup").get();
      if (setup.exists)
        return {
          view: board(JSON.parse(setup.get("json"))),
          revision: setup.updateTime.toMillis(),
        };
    }
    return {
      view: publicScoreView(view),
      revision: snapshot.updateTime.toMillis(),
    };
  }
  const readBoard = async () => readProjection(await publicBoard.get());
  async function execute(actor, body, roster) {
    if (body.action === "board") return (await readBoard()).view;
    return db.runTransaction(
      async (tx) => {
        const needed = ["team", "answer"].includes(body.action)
          ? ["setup"]
          : body.action === "survey"
            ? ["setup", "receipts"]
            : body.action === "submit"
              ? ["setup", "receipts", "ballots"]
              : parts;
        const snaps = await tx.getAll(...needed.map((k) => ref.doc(k)));
        const d = initial();
        for (const doc of snaps)
          if (doc.exists) d[doc.id] = JSON.parse(doc.get("json"));
        const result = operate(d, actor, body, roster, options);
        if (body.action === "remindSurvey")
          return writeReminders(tx, db, actor, result.targets);
        if (!readActions.has(body.action)) {
          for (const snap of snaps) {
            if (d[snap.id] === undefined) {
              if (snap.exists) tx.delete(snap.ref);
              continue;
            }
            const json = JSON.stringify(d[snap.id]);
            if (!snap.exists || snap.get("json") !== json)
              tx.set(snap.ref, { json });
          }
          if (body.action !== "submit" && body.action !== "paper") {
            tx.set(publicBoard, { json: JSON.stringify(board(d.setup)) });
          }
        }
        return result;
      },
      { maxAttempts: 15 },
    );
  }
  // Avoid lock contention during a simultaneous class submission. Firestore
  // transactions still enforce ordering across separate function instances.
  const request = (actor, body, roster = []) => {
    if (readActions.has(body.action)) return execute(actor, body, roster);
    const task = pending.then(() => execute(actor, body, roster));
    pending = task.catch(() => {});
    return task;
  };
  request.readBoard = readBoard;
  request.watchBoard = (update, onError) => {
    let generation = 0;
    const unsubscribe = publicBoard.onSnapshot(
      async (snapshot) => {
        const received = ++generation;
        try {
          const projection = await readProjection(snapshot);
          if (received === generation) update(projection);
        } catch {
          if (received === generation) onError();
        }
      },
      () => onError(),
    );
    return () => {
      generation++;
      unsubscribe();
    };
  };
  return request;
}

const stores = new Map();
function storeFor(eventId, options) {
  if (!stores.has(eventId))
    stores.set(eventId, eventStore(firestore(), eventId, options));
  return stores.get(eventId);
}
export default async function palban(req, res, { practice = false } = {}) {
  const headers = { ...corsHeaders(req), "Cache-Control": "no-store" };
  const send = (code, data) => sendJson(res, code, data, headers);
  if (req.method === "OPTIONS") return send(204, {});
  if (!["GET", "POST"].includes(req.method))
    return send(405, { error: "잘못된 요청입니다." });
  try {
    const body =
      req.method === "GET" ? { action: "board" } : await jsonBody(req);
    check(
      body &&
        typeof body.action === "string" &&
        JSON.stringify(body).length < 40000,
    );
    const live =
      !practice &&
      process.env.PALBAN_LIVE === "1" &&
      process.env.VERCEL_ENV === "production";
    const reminders = !practice && process.env.VERCEL_ENV === "production";

    let actor = null,
      roster = [];
    if (body.action !== "board") {
      const { profile, token } = await requireProfile(req);
      check(
        profile.classKey === "1-8" && !profile.mustChangePin,
        "1학년 8반 계정과 PIN 변경 여부를 확인해 주세요.",
        403,
      );
      actor = {
        ...profile,
        uid: token.uid,
        operator: isClassOperator(profile),
      };
      if (
        actor.operator &&
        !["team", "answer", "submit", "survey"].includes(body.action)
      ) {
        roster = await classUsers("1-8");
      }
    }
    const eventId =
      SCHOOL_ID +
      "-1-8-" +
      (practice ? "practice" : live ? "live" : "rehearsal");
    const store = storeFor(eventId, { practice, reminders });
    if (req.method === "GET") {
      const metadata = { live, practice, reminders };
      const render = ({ view, revision }) => ({
        ...view,
        ...metadata,
        revision,
      });
      const acceptsStream = /\btext\/event-stream\b/.test(
        req.headers?.accept || "",
      );
      if (acceptsStream) {
        const origin = req.headers?.origin;
        if (origin && headers["access-control-allow-origin"] !== origin)
          return send(403, {
            error: "이 주소에서 전자칠판을 연결할 수 없습니다.",
          });
        return streamBoard(res, headers, (update, onError) =>
          store.watchBoard((projection) => update(render(projection)), onError),
        );
      }
      return send(200, render(await store.readBoard()));
    }
    const value = await store(actor, body, roster);
    return send(200, { ...value, live, practice, reminders });
  } catch (error) {
    const status = error.status || 503;
    return send(
      Number.isInteger(status) && status >= 400 && status < 600 ? status : 503,
      {
        error: error.eventError
          ? error.message
          : status === 401
            ? "PinCon에 다시 로그인하세요."
            : status === 403
              ? "학급 계정 상태를 확인하세요."
              : "연결을 확인하고 다시 시도하세요.",
      },
    );
  }
}
