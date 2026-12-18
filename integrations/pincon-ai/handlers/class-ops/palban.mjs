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
  readActions,
} from "../../lib/palban.mjs";

// Apply the requested reset once to the production rehearsal dataset.
async function resetRehearsal(db, ref) {
  const marker = ref.doc("reset-2026-12-18");
  if ((await marker.get()).exists) return;
  const setupRef = ref.doc("setup");
  await db.runTransaction(async (tx) => {
    const [done, snapshot] = await tx.getAll(marker, setupRef);
    if (done.exists) return;

    const { setup } = initial();
    if (snapshot.exists) {
      const previous = JSON.parse(snapshot.get("json"));
      const { questions, teams, scale, weights, mode, tie } = previous;
      Object.assign(setup, {
        questions,
        teams,
        scale,
        weights,
        mode,
        tie,
        rev: previous.rev + 1,
      });
    }
    tx.set(setupRef, { json: JSON.stringify(setup) });
    for (const key of ["ballots", "receipts", "checkpoint"])
      tx.delete(ref.doc(key));
    tx.set(ref.doc("board"), { json: JSON.stringify(board(setup)) });
    tx.create(marker, { completed: true });
  });
}

export function eventStore(db, eventId, { reset = false } = {}) {
  // Server-only documents. Never expose the private event snapshot to the board.
  const ref = db
    .collection("palbanEvents2026")
    .doc(eventId)
    .collection("parts");
  const parts = ["setup", "ballots", "receipts", "checkpoint"];
  let pending = Promise.resolve();
  let migration;
  async function execute(actor, body, roster) {
    if (reset) {
      migration ??= resetRehearsal(db, ref).catch((error) => {
        migration = undefined;
        throw error;
      });
      await migration;
    }
    if (body.action === "board") {
      const snap = await ref.doc("board").get();
      return snap.exists
        ? JSON.parse(snap.get("json"))
        : board(initial().setup);
    }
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
        const result = operate(d, actor, body, roster);
        if (!readActions.has(body.action)) {
          for (const snap of snaps) {
            if (d[snap.id] === undefined) continue;
            const json = JSON.stringify(d[snap.id]);
            if (!snap.exists || snap.get("json") !== json)
              tx.set(snap.ref, { json });
          }
          if (body.action !== "submit" && body.action !== "paper") {
            tx.set(ref.doc("board"), { json: JSON.stringify(board(d.setup)) });
          }
        }
        return result;
      },
      { maxAttempts: 15 },
    );
  }
  // Avoid lock contention during a simultaneous class submission. Firestore
  // transactions still enforce ordering across separate function instances.
  return (actor, body, roster = []) => {
    if (readActions.has(body.action)) return execute(actor, body, roster);
    const task = pending.then(() => execute(actor, body, roster));
    pending = task.catch(() => {});
    return task;
  };
}

const stores = new Map();
function storeFor(eventId) {
  if (!stores.has(eventId)) {
    const reset =
      process.env.VERCEL_ENV === "production" &&
      eventId === "gochon-high-1-8-rehearsal";
    stores.set(eventId, eventStore(firestore(), eventId, { reset }));
  }
  return stores.get(eventId);
}
export default async function palban(req, res) {
  const headers = corsHeaders(req);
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
      process.env.PALBAN_LIVE === "1" &&
      process.env.VERCEL_ENV === "production";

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
        roster = (await classUsers("1-8")).filter((p) => !p.mustChangePin);
      }
    }
    const store = storeFor(SCHOOL_ID + "-1-8-" + (live ? "live" : "rehearsal"));
    const value = await store(actor, body, roster);
    return send(200, { ...value, live });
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
