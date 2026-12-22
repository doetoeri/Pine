import test from "node:test";
import assert from "node:assert/strict";
import { initial, operate } from "../lib/palban.mjs";
import { eventStore } from "../handlers/class-ops/palban.mjs";
import { Firestore } from "@google-cloud/firestore";
const roster = Array.from({ length: 33 }, (_, i) => ({
  uid: "demo" + i,
  number: i + 1,
  classKey: "1-8",
  status: "ACTIVE",
}));
const host = { ...roster[0], operator: true };
const valid = (qs, i = 0) =>
  qs.map((q) =>
    q.choices.length ? q.choices[i % q.choices.length] : "가상 비공개 응답",
  );
async function play(call) {
  let s = await call(host, { action: "admin" });
  const admin = async (action, p = {}) =>
    (s = await call(host, { action, rev: s.rev, ...p }));
  const board = () => call(null, { action: "board" });
  await assert.rejects(call(roster[0], { action: "admin" }), { status: 403 });
  await assert.rejects(
    call({ ...host, classKey: "1-7" }, { action: "admin" }),
    { status: 403 },
  );
  await assert.rejects(
    call({ ...host, status: "DISABLED" }, { action: "survey" }),
    { status: 403 },
  );
  await admin("teams", {
    teams: s.teams.map((t, i) => ({ ...t, uid: roster[i].uid })),
  });
  await admin("open");
  const submit = (p, i) =>
    call(p, {
      action: "submit",
      edition: s.edition,
      nonce: "send" + i,
      answers: valid(s.questions, i % 3),
    });
  const responses = await Promise.allSettled([
    ...roster.map(submit),
    ...roster.slice(0, 6).map((p, i) => submit(p, i + 33)),
  ]);
  const failures = responses.filter((r) => r.status === "rejected");
  assert.equal(failures.length, 6, failures[0]?.reason?.stack);
  assert.ok(failures.every((r) => r.reason.status === 409));
  assert.equal((await call(roster[0], { action: "survey" })).saved, true);
  await admin("close");
  assert.equal(s.used, 33);
  await admin("slide", { slide: 2 });
  assert.deepEqual(Object.keys(await board()), ["rules"]);
  await admin("slide", { slide: null });
  for (let round = 1; round <= 3; round++) {
    await admin("collect");
    await assert.rejects(call(roster[0], { action: "answer" }), {
      status: 403,
    });
    const game = structuredClone(s.game);
    for (const kind of ["title", "round", "standings"]) {
      if (round === 3 && kind === "standings") {
        await assert.rejects(admin("cue", { kind }), { status: 409 });
        continue;
      }
      await admin("cue", { kind });
      const cast = await board();
      assert.equal(cast.cue.kind, kind);
      assert.equal(cast.prompt, undefined);
      assert.equal(cast.shown, undefined);
      assert.equal(cast.sheets, undefined);
      if (round === 3) assert.equal(cast.scores, undefined);
    }
    await admin("cue", { kind: null });
    assert.deepEqual(s.game, game);
    await assert.rejects(
      call(roster[0], { action: "cue", kind: "title", rev: s.rev }),
      { status: 403 },
    );
    for (let j = 0; j < 4; j++) {
      const i = (round - 1) * 4 + j;
      const collecting = await board();
      assert.equal(collecting.stage, "collect");
      assert.equal(collecting.index, i);
      assert.equal(collecting.teamPicks, undefined);
      assert.equal(Array.isArray(collecting.scores), round < 3);
      assert.equal(collecting.placements, undefined);
      assert.doesNotMatch(
        JSON.stringify(collecting),
        /가상 비공개|경연 공개 답안/,
      );
      const q = s.questions[i];
      const count = round === 2 ? 2 : 1;
      const picks = (
        q.choices.length ? q.choices : ["경연 공개 답안", "기타"]
      ).slice(0, count);
      await admin("lock", {
        index: i,
        edits: s.teams.map((_, team) => ({
          team,
          version: s.sheets[round]?.[team]?.version ?? 0,
          picks,
        })),
      });
      const before = await board();
      assert.equal(before.stage, "reveal");
      assert.deepEqual(
        before.teamPicks,
        s.teams.map(() => picks),
      );
      assert.equal(before.shown.length, 0);
      assert.equal(before.index, i);
      for (const row of s.rows[i].ranked) {
        await admin("reveal");
        const shown = (await board()).shown.at(-1);
        assert.equal(shown.name, row.name);
        assert.equal(shown.ballots, 33);
        if (round === 3) {
          assert.equal(shown.points, undefined);
          assert.equal(shown.winners, undefined);
          assert.equal((await board()).scores, undefined);
        }
      }
      assert.ok(!JSON.stringify(await board()).includes("가상 비공개"));
      await admin("next");
    }
  }
  const final = await board();
  assert.equal(final.stage, "final");
  assert.equal(final.scores, undefined);
  assert.deepEqual(
    final.placements,
    s.teams.map((_, team) => ({ team, rank: 1 })),
  );
  assert.deepEqual(s.game.scores, Array(6).fill(150));
  await admin("checkpoint");
  await admin("score", { team: 0, score: 345 });
  const corrected = await board();
  assert.equal(corrected.scores, undefined);
  assert.deepEqual(corrected.placements.slice(0, 2), [
    { team: 0, rank: 1 },
    { team: 1, rank: 2 },
  ]);
  await admin("restore", { confirm: true });
  assert.equal(s.game.scores[0], 150);
  await admin("score", { team: 0, score: 300 });
  await admin("undo");
  assert.equal(s.game.scores[0], 150);
}
test("33 surveys, six teams, 12 questions, private projection and recovery", async () => {
  let d = initial();
  await play(async (actor, b) => {
    const copy = structuredClone(d);
    const result = operate(copy, actor, b, roster);
    d = copy;
    return result;
  });
});
test(
  "emulator transaction contention and board",
  { skip: !process.env.FIRESTORE_EMULATOR_HOST },
  async () => {
    const db = new Firestore({ projectId: "demo-palban" });
    try {
      const store = eventStore(db, "test-" + Date.now());
      await play((actor, b) => store(actor, b, roster));
    } finally {
      await db.terminate();
    }
  },
);

test("gateway authenticates before opening the event store", async () => {
  const { default: router } = await import("../api/class-ops-router.mjs");
  for (const method of ["OPTIONS", "POST"]) {
    const res = {
      headers: {},
      setHeader(k, v) {
        this.headers[k] = v;
      },
      end(data) {
        this.data = data;
      },
    };
    await router(
      {
        url: "/api/class-ops-router?route=palban",
        method,
        headers: { origin: "https://pincon.app" },
        body: { action: "admin", as: "host" },
      },
      res,
    );
    assert.equal(res.statusCode, method === "OPTIONS" ? 204 : 401);
    assert.equal(
      res.headers["access-control-allow-origin"],
      "https://pincon.app",
    );
  }
});

test(
  "authorized reset deletes records, preserves question settings and unlocks editing",
  { skip: !process.env.FIRESTORE_EMULATOR_HOST },
  async () => {
    const db = new Firestore({ projectId: "demo-palban" });
    try {
      const key = "reset-test-" + Date.now();
      const oldStore = eventStore(db, key);
      await play((actor, body) => oldStore(actor, body, roster));
      const old = await oldStore(host, { action: "admin" }, roster);
      const request = {
        action: "resetSurvey",
        rev: old.rev,
        confirm: "초기화",
      };
      await assert.rejects(oldStore(roster[0], request, roster), {
        status: 403,
      });
      await assert.rejects(
        oldStore(host, { ...request, confirm: "다른 말" }, roster),
        { status: 400 },
      );
      const newStore = eventStore(db, key);
      const reset = await newStore(host, request, roster);
      await assert.rejects(oldStore(host, request, roster), { status: 409 });
      const view = await oldStore(null, { action: "board" });
      const parts = db
        .collection("palbanEvents2026")
        .doc(key)
        .collection("parts");
      const [checkpoint, ballots, receipts] = await parts
        .get()
        .then((snapshots) =>
          ["checkpoint", "ballots", "receipts"].map((id) =>
            snapshots.docs.find((doc) => doc.id === id),
          ),
        );
      assert.equal(checkpoint, undefined);
      assert.deepEqual(JSON.parse(ballots.get("json")), {});
      assert.deepEqual(JSON.parse(receipts.get("json")), {});
      assert.equal(view.stage, "ready");
      assert.deepEqual(view.scores, Array(6).fill(0));
      assert.equal(reset.used, 0);
      assert.equal(reset.checkpoint, null);
      assert.deepEqual(reset.sheets, {});
      assert.deepEqual(reset.questions, old.questions);
      assert.deepEqual(reset.teams, old.teams);
      assert.notEqual(reset.edition, old.edition);
      assert.equal(
        (await newStore(roster[0], { action: "survey" })).saved,
        false,
      );
      const edited = await newStore(
        host,
        {
          action: "questions",
          rev: reset.rev,
          questions: reset.questions.map((q, i) =>
            i === 0 ? { ...q, prompt: "우리 반 새 문항" } : q,
          ),
        },
        roster,
      );
      assert.equal(edited.questions[0].prompt, "우리 반 새 문항");
      const defaults = await newStore(
        host,
        {
          action: "defaultQuestions",
          rev: edited.rev,
          confirm: true,
        },
        roster,
      );
      assert.deepEqual(defaults.questions, initial().setup.questions);
      await newStore(host, { action: "open", rev: defaults.rev }, roster);
      await newStore(roster[0], {
        action: "submit",
        edition: defaults.edition,
        nonce: "new-response",
        answers: valid(edited.questions),
      });
      const freshInstance = eventStore(db, key);
      const current = await freshInstance(host, { action: "admin" }, roster);
      assert.equal(current.used, 1);
      assert.equal(current.stage, "survey");
      await newStore(host, { action: "close", rev: current.rev }, roster);
      const closed = await newStore(host, { action: "admin" }, roster);
      await newStore(host, { action: "collect", rev: closed.rev }, roster);
      await assert.rejects(
        newStore(roster[0], {
          action: "answer",
          round: 1,
          edition: old.edition,
          version: 0,
          nonce: "old-team-form",
          answers: valid(defaults.questions.slice(0, 4)).map((v) => [v]),
        }),
        { status: 403 },
      );
    } finally {
      await db.terminate();
    }
  },
);

test("monitoring reports missing accounts and counts without exposing them on the board", () => {
  const d = initial();
  operate(d, host, { action: "open", rev: d.setup.rev }, roster);
  operate(d, roster[0], {
    action: "submit",
    edition: d.setup.edition,
    answers: valid(d.setup.questions),
    nonce: "survey-monitor",
  });
  const admin = operate(d, host, { action: "admin" }, roster);
  assert.equal(admin.used, 1);
  assert.equal(admin.missing.length, 32);
  assert.ok(!admin.missing.some(({ uid }) => uid === roster[0].uid));
  assert.equal(admin.rows[3].rows[0].n, 1);
  assert.equal(admin.rows[3].ranked.length, 0);
  assert.equal(admin.rows[0].ranked[0].n, 1);
  const publicView = operate(d, null, { action: "board" });
  assert.equal(publicView.missing, undefined);
  assert.equal(publicView.rows, undefined);
  assert.throws(() => operate(d, roster[1], { action: "admin" }, roster), {
    status: 403,
  });
});

test(
  "reminders go only to currently missing accounts, once per survey, with independent practice",
  { skip: !process.env.FIRESTORE_EMULATOR_HOST },
  async () => {
    const db = new Firestore({ projectId: "demo-palban" });
    const key = "monitor-" + Date.now();
    const sender = { ...host, uid: key };
    try {
      const normal = eventStore(db, key, { reminders: true });
      const other = eventStore(db, key, { reminders: true });
      const practice = eventStore(db, key + "-practice", { practice: true });
      const main = await normal(sender, { action: "open", rev: 0 }, roster);
      await normal(
        roster[0],
        {
          action: "submit",
          edition: main.edition,
          nonce: "already-submitted",
          answers: valid(main.questions),
        },
        roster,
      );
      const remind = {
        action: "remindSurvey",
        edition: main.edition,
        confirm: true,
      };
      await assert.rejects(normal(roster[0], remind, roster), { status: 403 });
      assert.deepEqual(
        await normal(sender, { ...remind, uid: roster[0].uid }, roster),
        { sent: 0, alreadySent: 0 },
      );
      await assert.rejects(
        normal(sender, { ...remind, edition: "old" }, roster),
        { status: 409 },
      );
      const [one, two] = await Promise.all([
        normal(sender, remind, roster),
        other(sender, remind, roster),
      ]);
      assert.equal(one.sent + two.sent, 32);
      assert.equal(one.alreadySent + two.alreadySent, 32);
      const notices = await db
        .collectionGroup("personalNotifications")
        .where("createdByUid", "==", key)
        .get();
      assert.equal(notices.size, 32);
      assert.ok(
        notices.docs.every((doc) => doc.get("targetUid") !== roster[0].uid),
      );
      let mock = await practice(
        sender,
        { action: "practiceSurvey", rev: 0 },
        roster,
      );
      assert.equal(mock.used, 24);
      assert.deepEqual(mock.missing, []);
      await assert.rejects(
        practice(sender, { ...remind, edition: mock.edition }, roster),
        { status: 403 },
      );
      for (let round = 1; round <= 3; round++) {
        mock = await practice(
          sender,
          { action: "collect", rev: mock.rev },
          roster,
        );
        for (let j = 0; j < 4; j++) {
          mock = await practice(
            sender,
            { action: "practiceTeams", rev: mock.rev },
            roster,
          );
          assert.equal(Object.keys(mock.sheets[round]).length, 6);
          mock = await practice(
            sender,
            { action: "lock", rev: mock.rev, index: mock.game.index },
            roster,
          );
          mock = await practice(
            sender,
            { action: "reveal", rev: mock.rev },
            roster,
          );
          mock = await practice(
            sender,
            { action: "next", rev: mock.rev, skip: true },
            roster,
          );
        }
      }
      assert.equal(mock.stage, "final");
      assert.equal((await normal(sender, { action: "admin" }, roster)).used, 1);
      await assert.rejects(
        normal(sender, { action: "practiceSurvey", rev: main.rev }, roster),
        { status: 403 },
      );
    } finally {
      await db.terminate();
    }
  },
);

test("only the host can confirm the current question, with its scores and private picks kept in order", () => {
  const d = initial();
  const options = { practice: true };
  const admin = (action, fields = {}) =>
    operate(d, host, { action, rev: d.setup.rev, ...fields }, roster, options);
  const board = () => operate(d, null, { action: "board" });
  admin("practiceSurvey");
  admin("collect");

  const correct = admin("admin").rows[0].ranked[0].name;
  const edits = [{ team: 0, version: 0, picks: [correct] }];
  for (const action of ["answer", "teamPicks", "lock"]) {
    assert.throws(
      () =>
        operate(
          d,
          roster[0],
          { action, rev: d.setup.rev, index: 0, edits, force: true },
          roster,
          options,
        ),
      { status: 403 },
    );
  }
  assert.throws(() => admin("next", { skip: true }), { status: 409 });
  assert.throws(() => admin("lock", { index: 1, edits, force: true }), {
    status: 409,
  });
  assert.throws(() => admin("lock", { index: 0, edits }), { status: 409 });
  assert.deepEqual(d.setup.sheets, {});
  assert.equal(board().teamPicks, undefined);
  assert.deepEqual(board().choices, d.setup.questions[0].choices);

  admin("lock", { index: 0, edits, force: true });
  assert.deepEqual(board().teamPicks, [[correct], [], [], [], [], []]);
  assert.deepEqual(board().shown, []);
  assert.throws(() => admin("lock", { index: 0, edits, force: true }), {
    status: 409,
  });
  admin("reveal");
  assert.deepEqual(board().shown[0].winners, [0]);
  assert.equal(board().scores[0], 10);
  const remove = { index: 0, edits: [{ team: 0, version: 1, picks: [] }] };
  assert.throws(() => admin("teamPicks", remove), { status: 409 });
  admin("undo");
  admin("teamPicks", remove);
  admin("reveal");
  assert.equal(board().scores[0], 0);
  admin("next", { skip: true });
  assert.equal(board().stage, "collect");
  assert.equal(board().index, 1);
  assert.equal(board().teamPicks, undefined);
  assert.equal(board().submitted.filter(Boolean).length, 0);
  admin("undo");
  assert.equal(board().stage, "reveal");
  assert.equal(board().index, 0);
});

test(
  "board listener receives committed updates from another instance",
  {
    skip: !process.env.FIRESTORE_EMULATOR_HOST,
    timeout: 12_000,
  },
  async () => {
    const db = new Firestore({ projectId: "demo-palban" });
    const id = "board-listener-" + Date.now();
    const operatorStore = eventStore(db, id, { practice: true });
    const boardStore = eventStore(db, id, { practice: true });
    const read = (stage) =>
      new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          stop();
          reject(new Error("Board listener timed out"));
        }, 4000);
        const finish = (complete, value) => {
          clearTimeout(timeout);
          stop();
          complete(value);
        };
        const stop = boardStore.watchBoard(
          (update) => {
            if (update.view.stage === stage) finish(resolve, update);
          },
          () => finish(reject, new Error("Firestore listener failed")),
        );
      });
    try {
      const initial = await read("ready");
      const updated = read("collect");
      const seeded = await operatorStore(
        host,
        { action: "practiceSurvey", rev: 0 },
        roster,
      );
      await operatorStore(host, { action: "collect", rev: seeded.rev }, roster);
      const streamed = await updated;
      assert.ok(streamed.revision > initial.revision);
      assert.deepEqual(streamed, await boardStore.readBoard());
      assert.deepEqual(streamed.view.choices, seeded.questions[0].choices);
      assert.equal(streamed.view.teamPicks, undefined);
      assert.equal(streamed.view.rows, undefined);
      const cachedDoc = db.doc(`palbanEvents2026/${id}/parts/board`);
      const oldBoard = {
        stage: "reveal",
        round: 3,
        perQuestion: true,
        choices: [],
        teams: ["1팀", "2팀"],
        scores: [91, 72],
        shown: [
          {
            name: "가상 응답",
            rank: 1,
            n: 24,
            ballots: 33,
            points: 20,
            winners: [0],
          },
        ],
      };
      const hidden = read("reveal");
      await cachedDoc.set({ json: JSON.stringify(oldBoard) });
      const projected = await hidden;
      assert.deepEqual(projected, await boardStore.readBoard());
      assert.equal(projected.view.scores, undefined);
      assert.deepEqual(projected.view.shown, [
        { name: "가상 응답", rank: 1, n: 24, ballots: 33 },
      ]);
      await cachedDoc.set({
        json: JSON.stringify({ ...oldBoard, stage: "final" }),
      });
      const final = await boardStore.readBoard();
      assert.equal(final.view.scores, undefined);
      assert.deepEqual(final.view.placements, [
        { team: 0, rank: 1 },
        { team: 1, rank: 2 },
      ]);
    } finally {
      await db.terminate();
    }
  },
);
