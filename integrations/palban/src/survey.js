import { $, root, esc, pad, api, local, toast, scene } from "./main";
export const makeNonce = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
export function survey(info) {
  let code = "",
    q = [],
    id = "",
    edition = "",
    answers = [],
    nonce = "",
    at = 0,
    reviewing = false;
  // A shared device must not show the previous participant's unfinished answers.
  // Only a server-issued opaque tag can select a draft. Remove stale drafts on next use.
  const pending = info.mode + "-pending";
  try {
    for (const k of Object.keys(localStorage)) {
      if (!/^pal:(live|rehearsal):/.test(k)) continue;
      const saved = local.get(k.slice(4));
      if (!(saved?.expires > Date.now())) localStorage.removeItem(k);
    }
  } catch {
    /* storage disabled */
  }
  const wrap = (title, step, content, cl = "") => {
    root.innerHTML = `<article class="sheet ${cl}"><div class="clip"></div><div class="folio"><span>제 1-8 호　│　학급조사본부</span><b>2026</b></div><div class="sheetHead"><h1>${title}</h1><i class="seal">팔반<br>본부</i></div>
 <div class="steps">${["참여 인증", "응답 작성", "확인 · 제출"].map((x, i) => `<span class="${i === step ? "here" : ""}"><em>${pad(i + 1)}</em> ${x}</span>`).join("")}</div>${content}</article>`;
    scrollTo(0, 0);
  };
  function enter() {
    wrap(
      "학급조사",
      0,
      `<div class="intro"><b>8반 퀴즈쇼 사전 조사</b><p>우리 반 친구들은 어떤 답을 가장 많이 골랐을까요?<br>조사 결과는 ‘팔반의 선택’에서 공개됩니다.</p></div>
 ${!info.open ? '<p class="warning">현재 온라인 접수 기간이 아닙니다.</p>' : ""}
 <form id="verify"><label for="code">일회용 참여번호</label><input id="code" name="code" required maxlength="20" placeholder="0000  0000  0000" autocomplete="off" autocapitalize="characters" spellcheck="false">
 <small>참여증에 적힌 영문과 숫자 12자리를 입력하세요.</small>
 <button class="primary wide">${info.open ? "조사표 받기" : local.get(pending) ? "접수 여부 확인" : "접수 상태 다시 확인"} <span>→</span></button></form>
 <div class="note">1인 1회　·　온라인 또는 종이 중 한 방식만 선택</div>`,
      "cover",
    );
    if (!info.open && !local.get(pending)) {
      $("#code").disabled = true;
      $("#verify").onsubmit = (e) => {
        e.preventDefault();
        location.reload();
      };
      return;
    }
    $("#verify").onsubmit = async (e) => {
      e.preventDefault();
      const button = $("#verify button");
      button.disabled = true;
      code = $("#code").value.trim();
      try {
        const b = await api("/api/ballot", { code, nonce: local.get(pending) });
        edition = b.edition;
        id = info.mode + ":" + edition + ":" + b.tag;
        if (b.saved) {
          done();
          return;
        }
        q = b.questions;
        const draft = local.get(id);
        if (draft?.pending) {
          nonce = draft.nonce;
          answers = draft.answers;
          review(true);
          return;
        }
        answers = draft?.answers || q.map(() => "");
        nonce = draft?.nonce || makeNonce();
        if (draft) toast("이 기기에 저장된 응답을 불러왔습니다.");
        question(draft?.at ?? 0);
      } catch (err) {
        toast(err.message);
        button.disabled = false;
      }
    };
    scene({ phase: "enter" });
  }
  function save(sending = false) {
    const ok = local.set(id, {
      answers,
      nonce,
      at,
      pending: sending,
      expires: Date.now() + 86400000,
    });
    const label = $("#saved");
    if (label)
      label.textContent = ok
        ? "이 기기에 임시 저장됨 · 24시간 이내 이어 쓰기"
        : "임시 저장 불가 · 창을 유지하세요";
  }
  function question(i) {
    at = i;
    const a = q[i];
    wrap(
      "학급조사표",
      1,
      `<div class="bar"><b>${esc(a.round)}</b><strong>${pad(i + 1)} / ${pad(q.length)}</strong></div>
 <progress max="${q.length}" value="${i + 1}"></progress>
 <form id="reply"><fieldset><legend>${esc(a.prompt)}</legend>
 ${a.choices.length ? a.choices.map((c, n) => `<label class="option"><input type="radio" name="answer" value="${esc(c)}" ${answers[i] === c ? "checked" : ""} required><em>${n + 1}</em><span>${esc(c)}</span></label>`).join("") : `<textarea rows="3" name="answer" required maxlength="40" placeholder="짧은 단어 또는 문장으로 적어 주세요.">${esc(answers[i])}</textarea><small>40자 이내로 작성하세요. 이름, 학번, 연락처나 특정 친구를 알아볼 수 있는 내용은 적지 마세요.</small>`}
 </fieldset><div class="actions"><button type="button" id="prev" ${i || reviewing ? "" : "disabled"}>이전</button><button class="primary">${reviewing || i === q.length - 1 ? "최종 검토" : "다음 문항"} →</button></div>
 <div class="note" id="saved"></div></form>`,
      "response",
    );
    const f = $("#reply");
    f.oninput = () => {
      answers[i] = f.elements.answer.value;
      save();
      scene({ phase: "mark", index: i, count: q.length });
    };
    f.onsubmit = (e) => {
      e.preventDefault();
      answers[i] = f.elements.answer.value.trim();
      if (!answers[i]) return toast("응답을 작성해 주세요.");
      save();
      if (reviewing || i === q.length - 1) review();
      else question(i + 1);
    };
    $("#prev").onclick = () => (reviewing ? review() : question(i - 1));
    save();
    scene({ phase: "write", index: i, count: q.length });
  }
  function review(retry = false) {
    reviewing = true;
    wrap(
      "최종 검토",
      2,
      `<p>제출 후에는 수정할 수 없습니다.</p>
 <ol class="review">${q.map((a, i) => `<li><button data-i="${i}" ${retry ? "disabled" : ""}><small>${pad(i + 1)}　${esc(a.prompt)}</small><b>${esc(answers[i])}</b>${retry ? "" : "<span>수정</span>"}</button></li>`).join("")}</ol>
 <p role="status" id="sendMsg">${retry ? "서버 접수 확인이 필요합니다. 같은 응답으로 재시도하세요." : ""}</p>
 <button class="primary wide" id="submit">${retry ? "접수 확인 및 재시도" : "봉인하고 제출하기"}</button>`,
      "reviewing",
    );
    $(".review").onclick = (e) => {
      const b = e.target.closest("button");
      if (b && !b.disabled) question(+b.dataset.i);
    };
    $("#submit").onclick = async () => {
      if (answers.some((v) => !v.trim()))
        return toast("모든 문항을 확인하세요.");
      const btn = $("#submit");
      btn.disabled = true;
      btn.textContent = "서버 저장 확인 중…";
      document
        .querySelectorAll(".review button")
        .forEach((b) => (b.disabled = true));
      local.set(pending, nonce);
      save(true);
      scene({ phase: "seal" });
      try {
        const res = await api("/api/submit", { answers, nonce, code, edition });
        if (res.saved === true) done();
        else throw Error("저장 확인이 필요합니다.");
      } catch (e) {
        if (e.status && e.status < 500) {
          save();
          local.del(pending);
          review(false);
        } else review(true);
        $("#sendMsg").textContent = e.message;
        $("#submit").scrollIntoView({ block: "center" });
      }
    };
    scene({ phase: "review" });
  }
  function done() {
    local.del(id);
    local.del(pending);
    answers = [];
    nonce = code = "";
    wrap(
      "접수증",
      2,
      `<div class="receipt"><div class="ink">접 수</div><h2>접수 완료</h2><p>서버에 응답이 저장되었습니다.<br>학급조사에 참여해 줘서 고맙습니다.</p></div><div class="note">팔반의 선택　·　2026 송년특집 공개경연</div>`,
      "received",
    );
    scene({ phase: "done" });
  }
  enter();
}
