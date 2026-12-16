import { $, $$, root, esc, pad, api, toast } from "./main";
import { makeNonce } from "./survey";
import { printKit } from "./print";
const labels = {
  ready: "개설 준비",
  open: "온라인 접수 중",
  paper: "종이 접수 중",
  closed: "검수 중",
  show: "공개경연",
};
const cmd = (act, label, cl = "", more = "") =>
  `<button type="button" class="${cl}" data-act="${act}" ${more}>${label}</button>`;
const opts = (list, v) =>
  list
    .map(
      (t) =>
        `<option ${v === t ? "selected" : ""} value="${esc(t)}">${esc(t)}</option>`,
    )
    .join("");
const number = (v, min, max, c) =>
  `<input class="${c}" type="number" required value="${v}" min="${min}" max="${max}">`;
const btn = (text) => `<button class="primary">${text}</button>`;
const rows = (items) =>
  items
    .map((i) => `<tr>${i.map((x) => `<td>${x}</td>`).join("")}</tr>`)
    .join("");
const table = (head, items) =>
  `<div class="table"><table><thead><tr>${head.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows(items)}</tbody></table></div>`;
export async function admin(route, info) {
  let s,
    busy = false,
    tab =
      route === "/host"
        ? "진행석"
        : route === "/paper"
          ? "종이 등록"
          : "접수 관리",
    reviewIndex = 0,
    team = 0,
    editor,
    slides = [],
    timer,
    formNonce = makeNonce();
  const live = info.mode === "live";
  const tabs = [
    "접수 관리",
    "문항 편집",
    "종이 등록",
    "집계 · 검수",
    "경연 규칙",
    "진행석",
    "인쇄 · 백업",
  ];
  async function load() {
    try {
      s = await api("/api/admin");
      draw();
    } catch (e) {
      if (e.status === 401) login();
      else throw e;
    }
  }
  function login() {
    s = null;
    slides = [];
    $("#print").replaceChildren();
    clearInterval(timer);
    root.innerHTML = `<section class="sheet login"><div class="clip"></div><div class="folio">팔반주체학생회의　/　관계자 전용</div><h1>조사본부</h1><form><label>관리자 암호<input name="password" required type="password" autocomplete="current-password"></label>${btn("입장")}</form><a href="/">학생 조사표로 돌아가기</a></section>`;
    $("form").onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api("/api/login", { password: $("[name=password]").value });
        await load();
      } catch (e) {
        toast(e.message);
      }
    };
  }
  async function act(action, params = {}) {
    if (busy) return;
    if (
      ["open", "start"].includes(action) &&
      live &&
      !confirm("실제 운영 모드입니다. 문항과 규칙의 최종 승인을 확인했습니까?")
    )
      return;
    busy = true;
    try {
      s = await api("/api/control", {
        rev: s.rev,
        action,
        confirmed: live,
        ...params,
      });
      if (s.cards) {
        slides = s.cards;
        delete s.cards;
      }
      if (action === "start") {
        tab = "진행석";
        team = 0;
        history.replaceState(null, "", "/host");
      }
      if (action === "lock") {
        tab = "집계 · 검수";
        slides = [];
        $("#print").replaceChildren();
      }
      if (action === "configure") {
        tab = "접수 관리";
        reviewIndex = 0;
      }
      if (action === "rules") team = 0;
      draw();
      toast("저장했습니다.");
    } catch (e) {
      toast(e.message);
      if (e.status === 401) login();
    } finally {
      busy = false;
    }
  }
  function dashboard() {
    const { stage: z, used, total, target } = s;
    const step = {
      ready: cmd("open", "온라인 조사 열기", "primary"),
      open: cmd("close", "온라인 마감", "primary"),
      paper:
        cmd("lock", "종이 마감 · 검수 시작", "primary") +
        cmd("open", "온라인 재개"),
      closed:
        cmd("start", "공개경연 시작", "primary") +
        cmd("open", "온라인 재개") +
        (!used ? cmd("prepare", "준비로 돌아가기") : ""),
      show: cmd("go", "진행석 열기", "primary"),
    }[z];
    return `<div class="dashboard"><div><h2>접수 대장</h2><div class="big">${used} <small>/ ${target}명　${Math.round((100 * used) / target)}%</small></div><progress value="${used}" max="${target}"></progress><p>발급 ${total}장　·　미사용 ${total - used}장　·　미발급 ${target - total}장</p>
 ${step} ${cmd("refresh", "새로고침")}
 <p>온라인 마감 → 종이 등록 → 검수 → 경연 순으로 진행하세요. 주관식은 공개 승인한 표현만 순위에 포함됩니다.</p></div>
 <figure><img width="158" src="/qr.png" alt="조사 페이지 QR"><figcaption><a href="/qr.png" download="palban.png">조사 QR 저장</a></figcaption></figure></div>
 ${
   !["open", "ready"].includes(z)
     ? ""
     : `<hr><h2>일회용 참여증</h2>
 <p>번호는 발급 직후 한 번만 표시됩니다. 인쇄한 뒤 섞어서 나눠 주세요.</p>
 <form id="mint" class="row"><label>발급 수 ${number(Math.max(1, target - total), 1, 60, "count")}</label>${btn("참여증 발급")}</form>
 <form id="revoke" class="row"><input name="code" maxlength="24" required placeholder="회수할 참여번호"><button>번호 회수</button>${cmd("revokeAll", "미사용 전체 회수")}</form>`
 }
 ${slides.length ? `<section class="cards"><h3>지금 인쇄하세요 · 화면을 떠나면 번호가 사라집니다.</h3>${cmd("cards", "참여증 인쇄", "primary")} ${cmd("hide", "번호 숨기기")}<div>${slides.map((c) => `<b>${esc(c)}</b>`).join("")}</div></section>` : ""}`;
  }
  function edit() {
    if (s.stage !== "ready")
      return "<p>발급된 조사표를 보호하기 위해 문항이 잠겼습니다. 응답이 0건이면 마감 후 준비로 돌아갈 수 있습니다.</p>";
    editor = JSON.parse(JSON.stringify(s.questions));
    return `<h2>문항 편집</h2><p>초기 문항은 리허설용 후보입니다. 선택지는 한 줄에 하나씩 입력하세요. 비우면 주관식입니다. 저장 시 조사표 버전이 바뀌며 표 수 배율은 1로 돌아갑니다.</p><form id="editor"><label>조사 정원 ${number(s.target, 1, 60, "target")}</label><div id="fields"></div>${cmd("add", "+ 문항 추가")} ${btn("문항 저장")}</form>`;
  }
  function fields() {
    $("#fields").innerHTML = editor
      .map(
        (a, i) =>
          `<fieldset class="edit"><legend>${pad(i + 1)}번</legend><div class="row"><label>라운드 ${number(a.r, 1, 3, "r")}</label><label>주제 <input class="topic" value="${esc(a.round)}" required maxlength="16"></label>${cmd("up", "↑", "", `data-i="${i}"`)} ${cmd("del", "삭제", "", `data-i="${i}"`)}</div><label>문항<input class="prompt" required maxlength="70" value="${esc(a.prompt)}"></label><label>선택지 2~8개<textarea class="choices" rows="3">${esc(a.choices.join("\n"))}</textarea></label></fieldset>`,
      )
      .join("");
  }
  function collect() {
    editor = $$(".edit").map((el) => {
      const v = (c) => el.querySelector("." + c).value;
      return {
        r: +v("r"),
        round: v("topic"),
        prompt: v("prompt"),
        choices: v("choices")
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
      };
    });
  }
  function rules() {
    return `<h2>배점 및 팀 편성</h2><p>11월 9일 제안은 같은 답을 맞힌 팀 모두가 득점합니다. ZIP 0.1은 정답을 최초 공개한 한 팀에만 응답 수만큼 점수를 줍니다.</p><form id="rules"><fieldset ${s.stage === "show" ? "disabled" : ""}>
 <label>운영 방식 <select id="system"><option value="rank">11월 9일 제안 · 순위 배점</option><option value="votes" ${s.mode === "votes" ? "selected" : ""}>ZIP 0.1 · 실제 표 수 × 배율</option></select></label>
 <label>공동순위 <select id="tie"><option value="competition">1·1·3위</option><option value="dense" ${s.tie === "dense" ? "selected" : ""}>1·1·2위</option></select></label>
 <label>팀 이름 2~8개 · 쉼표로 구분<input id="teams" value="${esc(s.teams.join(", "))}" required></label>
 <h3>순위 배점표</h3>
 ${table(
   ["라운드", "팀별 답 수", "1위", "2위", "3위"],
   s.scale.map((r, i) => [
     i + 1,
     number(r.limit, 1, 3, "limit"),
     ...r.points.map((p) => number(p, 0, 100, "points")),
   ]),
 )}
 <details><summary>표 수 방식의 문항별 배율</summary><div class="row">${s.weights.map((v, i) => `<label>${i + 1}번 ${number(v, 1, 5, "weight")}</label>`).join("")}</div></details>
 ${btn("규칙 저장")}</fieldset></form>`;
  }
  function paper() {
    if (!["open", "paper"].includes(s.stage))
      return "<p>온라인 접수 중이거나 종이 접수 단계에서만 등록할 수 있습니다.</p>";
    return `<h2>종이 조사표 등록　<small>판본 ${s.edition.slice(0, 6)}</small></h2><form id="manual"><label>참여번호<input name="code" required maxlength="24" autocomplete="off"></label>
 ${s.questions.map((q, i) => `<label>${i + 1}. ${esc(q.prompt)}${q.choices.length ? `<select name="q${i}" required><option value="">응답 선택</option>${q.choices.map((v, k) => `<option value="${esc(v)}">${k + 1}. ${esc(v)}</option>`).join("")}</select>` : `<input name="q${i}" maxlength="40" required>`}</label>`).join("")}
 ${btn("종이 응답 등록")}</form>`;
  }
  function tally() {
    const j = reviewIndex,
      a = s.questions[j],
      data = s.rows[j],
      allow = s.stage === "closed" && !a.choices.length;
    return `<h2>응답 집계 · 주관식 검수</h2><p>개인을 식별할 수 있는 답은 승인하지 마세요. 비슷한 표현은 의미를 확인한 뒤 합치세요. 병합하면 해당 문항의 승인 상태가 초기화됩니다.</p>
 <label>문항<select id="review">${s.questions.map((q, i) => `<option value="${i}" ${j === i ? "selected" : ""}>${pad(i + 1)}. ${q.choices.length ? "" : "[주관식] "}${esc(q.prompt)}</option>`).join("")}</select></label>
 ${table(
   ["응답", "표", "순위", "공개", "대표 표현"],
   data.map((r, i) => [
     esc(r.word),
     r.n,
     r.rank || "—",
     allow
       ? cmd(
           r.approved ? "exclude" : "approve",
           r.approved ? "승인 취소" : "공개 승인",
           r.approved ? "" : "primary",
           `data-i="${i}"`,
         )
       : r.approved
         ? "가능"
         : "제외",
     allow && data.length > 1
       ? `<select aria-label="대표 표현" id="alias${i}"><option value="">합칠 대상</option>${opts(
           data.filter((v) => v !== r).map((x) => x.word),
           r.hint,
         )}</select>${cmd("merge", "병합", "", `data-i="${i}"`)}${r.hint ? "<small>유사 표현 제안</small>" : ""}`
       : "—",
   ]),
 )}
 <a href="/stats.csv">집계 CSV 저장</a>　${s.stage === "closed" ? cmd("reset_review", "전체 검수 초기화") + cmd("start", "공개경연 시작", "primary") : ""}`;
  }
  function host() {
    if (s.stage !== "show")
      return `<h2>학급회장 진행석</h2><p>조사와 종이 접수를 마감하고, 주관식 답을 검수한 뒤 시작하세요.</p>${s.stage === "closed" ? cmd("start", "공개경연 시작", "primary") : ""}`;
    const g = s.game,
      i = g.idx,
      q = s.questions[i],
      data = s.rows[i].filter((r) => r.approved),
      rule = s.scale[q.r - 1],
      rank = s.mode === "rank";
    const scores = `<div class="scorestrip">${s.teams.map((t, k) => `<span>${esc(t)}<b>${g.scores[k]}</b></span>`).join("")}</div>`;
    const undo = cmd("undo", "실행 취소", "", "" + (s.undo ? "" : "disabled"));
    if (g.final)
      return `<h2>최종 결과</h2>${scores}${undo} ${cmd("refresh", "새로고침")}`;
    return `<div class="bar"><strong>${q.r}라운드　/　${esc(q.round)}　·　${i + 1} / ${s.questions.length}</strong><a href="/board" target="_blank" rel="noopener">전자칠판 열기 ↗</a></div>
 <h2>${esc(q.prompt)}</h2>${scores}
 ${
   rank
     ? `<details ${!g.picks ? "open" : ""}><summary>팀별 답변 ${g.picks ? "확정됨" : "입력"} · 각 ${rule.limit}개</summary>
 <p>정답에 없는 답과 패스는 빈칸으로 둡니다. 같은 팀 안에서는 서로 다른 답만 인정합니다.</p><form id="picks"><fieldset ${g.revealed.length ? "disabled" : ""}>
 ${s.teams
   .map(
     (t, k) =>
       `<div class="pick"><b>${esc(t)}</b>${Array.from(
         { length: rule.limit },
         (_, l) =>
           `<select aria-label="${esc(t)} 답 ${l + 1}"><option value="">오답 / 패스</option>${opts(
             data.map((x) => x.word),
             g.picks?.[k]?.[l],
           )}</select>`,
       ).join("")}</div>`,
   )
   .join("")}
 ${btn("팀 답변 확정")}</fieldset></form></details>`
     : "<p>해당 팀을 지정한 뒤 정답을 공개하세요. 표 수 배율 × " +
       s.weights[i] +
       "</p>"
 }
 <div class="row"><label>조작할 팀 <select id="team">${opts(s.teams, s.teams[team])}</select></label>${cmd("miss", "오답 기록")} ${cmd("adjust", "점수 수정")} ${undo}</div>
 <h3>정답 공개판　·　오답 ${g.misses.length}회</h3>
 <div class="reveal">${
   data
     .map((r) => {
       let shown = g.revealed.some((v) => v.answer === r.word),
         j = s.rows[i].indexOf(r);
       return cmd(
         "reveal",
         `${r.rank}위　${esc(r.word)}　${r.n}표　${shown ? "공개됨" : "공개"}`,
         shown ? "" : "primary",
         `data-i="${j}" ${shown || (rank && !g.picks) ? "disabled" : ""}`,
       );
     })
     .join("") || "승인된 답이 없습니다."
 }</div>
 <hr>${cmd("next", i === s.questions.length - 1 ? "최종 순위 발표" : "다음 문항 →", "primary")} ${cmd("refresh", "새로고침")} ${!s.undo ? cmd("review", "검수로 돌아가기") : ""}`;
  }
  function printPage() {
    return `<h2>인쇄실과 자료 보관</h2><p>판본 ${s.edition.slice(0, 6)}　·　현재 문항과 팀 이름이 반영됩니다.</p>
 ${cmd("print", "조사표 · 표지 · 진행표 인쇄")} ${cmd("poster", "QR 안내문 인쇄")}
 <hr><h3>관리자 전용</h3><a href="/stats.csv">집계 CSV</a>　<a href="/api/backup">서명된 백업 다운로드</a>
 <p>응답이 포함됩니다. 암호화된 보관 장소에 저장하고 열람을 제한하세요. 같은 모드와 복구 키에서만 복원됩니다. 현재 상태를 먼저 백업하세요.</p>
 <form id="restore"><input type="file" id="file" accept=".json" required>${btn("백업 복구")}</form>`;
  }
  function draw() {
    clearInterval(timer);
    const content = [dashboard, edit, paper, tally, rules, host, printPage][
      tabs.indexOf(tab)
    ]();
    root.innerHTML = `<article class="sheet officeSheet"><div class="folio"><span>팔반주체학생회의　/　학급회장</span><span>${labels[s.stage]}　${s.used}/${s.target}명</span></div><div class="officeTitle"><h1>${tab === "진행석" ? "팔반의 선택" : "학급조사본부"}</h1><div><a href="/board" target="_blank" rel="noopener">전자칠판 ↗</a> ${cmd("logout", "퇴장")}</div></div>
 <nav>${tabs.map((x) => cmd("tab", x, x === tab ? "active" : "", `data-tab="${x}"`)).join("")}</nav>${content}</article>`;
    if ($("#fields")) fields();
    if ($("#review"))
      $("#review").onchange = (e) => {
        reviewIndex = +e.target.value;
        draw();
      };
    if ($("#team"))
      $("#team").onchange = (e) => (team = e.target.selectedIndex);
    if (tab === tabs[0] && !slides.length && s.stage === "open")
      timer = setInterval(async () => {
        if (busy || document.activeElement.tagName === "INPUT") return;
        const before = s;
        try {
          const next = await api("/api/admin");
          if (
            !busy &&
            before === s &&
            tab === tabs[0] &&
            (next.used !== s.used || next.rev !== s.rev)
          ) {
            s = next;
            draw();
          }
        } catch {
          clearInterval(timer);
          toast("접수 현황을 갱신할 수 없습니다. 새로고침하세요.");
        }
      }, 7000);
  }
  root.onclick = async (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || busy) return;
    const { act: a, i, tab: name } = el.dataset,
      k = +i;
    try {
      if (a === "tab" || a === "go") {
        slides = [];
        $("#print").replaceChildren();
        tab = name || "진행석";
        history.replaceState(
          null,
          "",
          tab === "진행석"
            ? "/host"
            : tab === "종이 등록"
              ? "/paper"
              : "/admin",
        );
        await load();
        return;
      }
      if (a === "refresh") return await load();
      if (a === "hide") {
        slides = [];
        $("#print").replaceChildren();
        draw();
        return;
      }
      if (a === "logout") {
        await api("/api/logout", {});
        location.replace("/admin");
        return;
      }
      if (a === "revokeAll") {
        if (confirm("모든 미사용 참여증을 무효화합니까?")) {
          slides = [];
          await act("revoke", { all: true });
        }
        return;
      }
      if (["print", "cards", "poster"].includes(a))
        return await printKit(s, a, slides, info.mode);
      if (["up", "del", "add"].includes(a)) {
        collect();
        if (a === "del") editor.splice(k, 1);
        if (a === "up" && k)
          [editor[k], editor[k - 1]] = [editor[k - 1], editor[k]];
        if (a === "add")
          editor.push({ r: 3, round: "8반의 생각", prompt: "", choices: [] });
        fields();
        return;
      }
      if (a === "adjust") {
        let score = prompt(s.teams[team] + "의 새 총점", s.game.scores[team]);
        if (score?.trim()) await act(a, { team, score: +score });
        return;
      }
      if (a === "miss") return act(a, { team });
      if (a === "reveal")
        return act(a, { team, word: s.rows[s.game.idx][k].word });
      if (["merge", "approve", "exclude"].includes(a))
        return act(a, {
          word: s.rows[reviewIndex][k].word,
          j: reviewIndex,
          new: $("#alias" + k)?.value,
        });
      if (a === "start") {
        const skipped = s.questions.flatMap((q, j) =>
          s.rows[j].some((x) => x.approved) ? [] : [j + 1],
        );
        if (
          !confirm(
            (skipped.length
              ? "공개 가능한 응답이 없는 문항 " +
                skipped.join(", ") +
                "번이 있습니다. "
              : "") + "경연을 시작하면 검수와 배점이 잠깁니다. 계속할까요?",
          )
        )
          return;
      }
      if (
        a === "next" &&
        s.rows[s.game.idx].some(
          (r) =>
            r.approved && !s.game.revealed.some((x) => x.answer === r.word),
        ) &&
        !confirm("남은 답을 공개하지 않고 진행합니까?")
      )
        return;
      if (
        ["close", "lock", "reset_review"].includes(a) &&
        !confirm(el.textContent + "을 진행합니까?")
      )
        return;
      await act(a);
    } catch (err) {
      toast(err.message);
    }
  };
  root.onsubmit = async (e) => {
    e.preventDefault();
    if (busy || !s) return;
    const f = e.target,
      o = Object.fromEntries(new FormData(f));
    try {
      switch (f.id) {
        case "mint":
          return act("mint", { count: +$(".count").value });
        case "revoke":
          slides = [];
          return act("revoke", o);
        case "editor":
          collect();
          return act("configure", {
            questions: editor,
            target: +$(".target").value,
          });
        case "rules":
          return act("rules", {
            teams: $("#teams").value.split(","),
            mode: $("#system").value,
            tie: $("#tie").value,
            scale: $$(".limit").map((el, i) => ({
              limit: +el.value,
              points: $$(".points")
                .slice(i * 3, i * 3 + 3)
                .map((x) => +x.value),
            })),
            weights: $$(".weight").map((el) => +el.value),
          });
        case "picks":
          return act("picks", {
            picks: $$(".pick").map((row) =>
              [...row.querySelectorAll("select")]
                .map((el) => el.value)
                .filter(Boolean),
            ),
          });
        case "manual":
          busy = true;
          await api("/api/paper", {
            edition: s.edition,
            nonce: formNonce,
            code: o.code,
            answers: s.questions.map((_, i) => o["q" + i]),
          });
          formNonce = makeNonce();
          await load();
          scrollTo(0, 0);
          toast("종이 응답이 저장됐습니다.");
          break;
        case "restore":
          if (!confirm("백업 상태로 복원합니까? 현재 경연 상태가 교체됩니다."))
            return;
          busy = true;
          const payload = JSON.parse(await $("#file").files[0].text());
          s = await api("/api/restore", {
            ...payload,
            rev: s.rev,
            used: s.used,
          });
          team = reviewIndex = 0;
          tab = tabs[0];
          draw();
          toast("복구를 마쳤습니다.");
          break;
      }
    } catch (err) {
      toast(err.message);
    } finally {
      if (["manual", "restore"].includes(f.id)) busy = false;
    }
  };
  await load();
}
