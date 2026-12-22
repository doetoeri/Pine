import {
  $,
  root,
  esc,
  pad,
  notify,
  demo,
  practice,
} from "./common.js?v=host-answers";
import { ruleCard } from "./rules.js?v=host-answers";
import { sting } from "./sound.js";
import { followBoard } from "./feed.js?v=board-feed";

const sample = demo && new URLSearchParams(location.search).has("preview");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const body = document.body;
const colors = [
  "#67dcff",
  "#ff8097",
  "#a995ff",
  "#63efd3",
  "#ffb86d",
  "#8aabff",
];
const name = (text) => `<span class="name" data-fit>${esc(text)}</span>`;
const strip = (label, description) =>
  `<div class="strap"><b>${label}</b><span>${description}</span></div>`;
const ring = `<div class="dial" aria-hidden="true"><div></div><div></div><div></div></div>`;
root.innerHTML = `<div class="set" aria-hidden="true"><div class="silk"></div><div class="sky"></div><div class="ray"></div><div class="beam"></div><div class="beam right"></div></div>
<div class="tv-corner"><div class="channel"><i></i>PinCon</div><div class="program">팔반의 선택</div><div class="status"><em>${sample ? "연출 예시" : "리허설"}</em><time></time></div></div>
<section id="frame" aria-live="polite"></section>
<section id="scores" aria-label="팀별 누적 점수" hidden></section>
<div class="wipe" hidden aria-hidden="true"><i></i><i></i><i></i></div>
<small id="signal" role="status"></small>
<div class="remote">
<button id="menu" aria-controls="header" aria-expanded="false">화면 이동</button>
<button id="audio">음향 켜기</button><button id="motion">모션 끄기</button>
<button id="play">다시 재생</button><button id="full">전체 화면</button></div>`;
const frame = $("#frame"),
  rail = $("#scores");
let active,
  previous,
  key = "",
  signature = "",
  motion = !reduced.matches,
  ctx,
  bus,
  hideTimer,
  reelTimer;
const watch = new Intl.DateTimeFormat("ko-KR", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Seoul",
});
function clock() {
  $("time").textContent = watch.format(new Date());
}
clock();
setInterval(clock, 1000);
function menu(on) {
  $("#header").hidden = !on;
  $("#menu").setAttribute("aria-expanded", String(on));
}
menu(false);
$("#menu").onclick = () => menu($("#header").hidden);
function wake() {
  clearTimeout(hideTimer);
  body.classList.add("awake");
  hideTimer = setTimeout(() => {
    if (
      $("#header").hidden &&
      !document.activeElement?.matches(":focus-visible")
    )
      body.classList.remove("awake");
  }, 2800);
}
for (const event of ["pointerdown", "pointermove", "keydown", "focusin"])
  addEventListener(event, wake, { passive: true });
addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
if (!sample) wake();
$("#full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    notify("브라우저의 전체 화면 기능을 이용해 주세요.");
  }
};
document.onfullscreenchange = () => {
  $("#full").textContent = document.fullscreenElement
    ? "화면 축소"
    : "전체 화면";
  menu(false);
  body.classList.remove("awake");
};
function stopSound() {
  if (bus) {
    bus.gain.cancelScheduledValues(ctx.currentTime);
    bus.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
    bus = null;
  }
}
function sound(kind, delays) {
  if (!ctx || !motion) return;
  stopSound();
  bus = sting(ctx, kind, ctx.currentTime, delays);
}
$("#audio").onclick = async () => {
  if (ctx) {
    stopSound();
    const old = ctx;
    ctx = null;
    $("#audio").textContent = "음향 켜기";
    await old.close();
    return;
  }
  try {
    ctx = new AudioContext();
    await ctx.resume();
    $("#audio").textContent = "음향 끄기";
    sound("submit");
  } catch {
    ctx = null;
    notify("브라우저의 오디오 재생 설정을 확인하세요.");
  }
};
function toggle(on) {
  motion = on;
  body.classList.toggle("instant", !on);
  $("#motion").textContent = on ? "모션 끄기" : "모션 켜기";
  if (!on) {
    stopSound();
    finishCounts();
    $(".wipe").hidden = true;
    frame.classList.remove("opening-round");
    if (document.body.dataset.scene === "collect") $(".round-intro")?.remove();
  }
}
$("#motion").onclick = () => toggle(!motion);
reduced.addEventListener("change", () => toggle(!reduced.matches));

const counts = new Map();
let raf;
function animateCounts(t) {
  for (const [el, item] of counts) {
    if (!el.isConnected) {
      counts.delete(el);
      continue;
    }
    const progress = Math.min(1, Math.max(0, (t - item.start) / item.duration));
    el.textContent = item.format(
      item.from + (item.to - item.from) * (1 - Math.pow(1 - progress, 3)),
    );
    if (progress === 1) counts.delete(el);
  }
  raf = counts.size ? requestAnimationFrame(animateCounts) : null;
}
function count(
  el,
  from,
  to,
  delay = 0,
  duration = 650,
  format = (n) => Math.round(n),
) {
  if (!motion || from === to) {
    el.textContent = format(to);
    return;
  }
  el.textContent = format(from);
  counts.set(el, {
    from,
    to,
    start: performance.now() + delay,
    duration,
    format,
  });
  if (!raf) raf = requestAnimationFrame(animateCounts);
}
function finishCounts() {
  for (const [el, item] of counts) el.textContent = item.format(item.to);
  counts.clear();
  cancelAnimationFrame(raf);
  raf = null;
}
toggle(motion);
function fit() {
  const items = [...root.querySelectorAll("[data-fit]")];
  items.forEach((el) => el.style.removeProperty("font-size"));
  for (let n = 0; n < 3; n++) {
    const sizes = items.map((el) => {
      const ratio = Math.min(
        el.clientWidth / Math.max(1, el.scrollWidth),
        Math.sqrt(el.clientHeight / Math.max(1, el.scrollHeight)),
      );
      return ratio < 0.997
        ? parseFloat(getComputedStyle(el).fontSize) * ratio * 0.97
        : 0;
    });
    if (!sizes.some(Boolean)) break;
    items.forEach((el, i) => {
      if (sizes[i]) el.style.fontSize = sizes[i] + "px";
    });
  }
}
addEventListener("resize", fit);
document.fonts.addEventListener("loadingdone", fit);
function sweep() {
  if (!motion) return;
  const veil = $(".wipe");
  veil.hidden = false;
  for (const animation of veil.getAnimations({ subtree: true }))
    animation.cancel();
  veil.replaceChildren(...[1, 2, 3].map(() => document.createElement("i")));
}
function opening() {
  frame.innerHTML = `${ring}<section class="ident">
 <div class="year"><i></i><span>2026</span><i></i></div>
 <h1 class="wordmark" aria-label="팔반의 선택">${[..."팔반의선택"].map((char, i) => `<span aria-hidden="true" data-letter="${char}" style="--i:${i}">${char}</span>`).join("")}</h1>
 <div class="glint"></div>
 <div class="subtitle">송년특집 공개경연</div></section>
 <div class="location">고촌고등학교　1학년 8반</div>`;
  sound("title");
}
function roundTitle(s) {
  return `<div class="round-logo"><div class="round-type">ROUND</div><b>${pad(s.round)}</b></div>`;
}
function roundCard(s, hold) {
  const label = ["첫 번째", "두 번째", "마지막"][s.round - 1];
  const body = `<div class="round-intro">${ring}${roundTitle(s)}<span>${label} 라운드</span></div>`;
  if (hold) frame.innerHTML = body;
  else frame.insertAdjacentHTML("beforeend", body);
  sound("round");
}
const letter = (i) => String.fromCharCode(65 + i);
function choices(s) {
  if (!Array.isArray(s.choices)) return "";
  if (!s.choices.length) return '<p class="essay-type">주관식</p>';
  const columns = s.choices.length >= 9 ? 5 : Math.min(4, s.choices.length);
  return `<ol class="question-choices" aria-label="선택지" style="--columns:${columns}">${s.choices
    .map(
      (choice, i) =>
        `<li><b aria-hidden="true">${letter(i)}</b><span data-fit>${esc(choice)}</span></li>`,
    )
    .join("")}</ol>`;
}
function collect(s, reset, entering) {
  if (reset)
    frame.innerHTML = `<div class="collect ${s.prompt ? "active-question" : ""}">
  ${strip("ROUND " + pad(s.round), s.prompt ? `제 ${s.index + 1} 문항 · 답안 접수` : "답안 접수")}
  <h1 class="prompt" data-fit>${esc(s.prompt || (s.limit === 1 ? "가장 많은 선택은?" : "우리 반의 선택은?"))}</h1>
  ${choices(s)}
  <p class="collect-hint">팀의 답을 사회자에게 알려 주세요 <i></i> 문제당 ${s.limit}개</p>
  <div id="lamps">${s.teams.map((v, i) => `<div style="--team:${colors[i]};--i:${i}">${name(v)}<b></b></div>`).join("")}</div>
  <div class="completion"><strong></strong> / 6팀 입력</div></div>`;
  const lamps = [...$("#lamps").children];
  s.submitted.forEach((yes, i) => {
    const lamp = lamps[i];
    if (reset || yes !== previous?.submitted?.[i]) {
      lamp.classList.toggle("lit", yes);
      lamp.querySelector("b").textContent = yes ? "답안 입력" : "의논 중";
    }
  });
  $(".completion strong").textContent = s.submitted.filter(Boolean).length;
  if (entering) roundCard(s, false);
  else if (
    !reset &&
    previous?.submitted?.filter(Boolean).length <
      s.submitted.filter(Boolean).length
  )
    sound("submit");
}
const showTeamScores = (s) => s.round < 3 && Array.isArray(s.scores);
function scores(s, reset, last) {
  const visible = showTeamScores(s);
  const sameTeams = JSON.stringify(previous?.teams) === JSON.stringify(s.teams);
  if (reset)
    rail.innerHTML = s.teams
      .map(
        (team, i) =>
          `<div style="--team:${colors[i]}">${name(team)}${visible ? `<strong id="score${i}"></strong><em></em>` : ""}</div>`,
      )
      .join("");
  if (!visible) return;
  s.scores.forEach((score, i) => {
    const slot = $("#score" + i),
      cell = slot.parentElement,
      old = sameTeams ? (previous?.scores?.[i] ?? score) : score;
    if (!reset && old === score && !last) return;
    cell.classList.remove("gain");
    if (last?.winners?.includes(i) && score > old) {
      cell.querySelector("em").textContent = "+" + last.points;
      void cell.offsetWidth;
      cell.classList.add("gain");
    }
    count(slot, old, score, last ? 650 : 0, 550, (n) =>
      String(Math.round(n)).padStart(3, "0"),
    );
  });
}
function teamPicks(s, reset) {
  if (
    !reset &&
    JSON.stringify(previous?.teamPicks) === JSON.stringify(s.teamPicks)
  )
    return;
  rail.classList.toggle("has-picks", Array.isArray(s.teamPicks));
  for (const [i, cell] of [...rail.children].entries()) {
    cell.querySelector(".on-air-picks")?.remove();
    if (!Array.isArray(s.teamPicks)) continue;
    const picks = s.teamPicks[i] || [];
    cell.querySelector(".name").insertAdjacentHTML(
      "afterend",
      `<ul class="on-air-picks" aria-label="${esc(s.teams[i])} 선택">${
        picks.length
          ? picks
              .map((pick) => {
                const index = s.choices?.indexOf(pick) ?? -1;
                return `<li>${index < 0 ? "" : `<b>${letter(index)}</b>`}<span data-fit>${esc(pick)}</span></li>`;
              })
              .join("")
          : '<li class="unsubmitted"><span>미제출</span></li>'
      }</ul>`,
    );
  }
}
function question(s, reset, last) {
  if (reset) {
    frame.innerHTML = `<div class="question-screen">
  ${strip("ROUND " + pad(s.round), "제 " + (s.index + 1) + " 문항")}
  <h1 class="prompt" data-fit>${esc(s.prompt)}</h1>
  ${choices(s)}
  <div id="answers"></div></div>`;
  }
  if (!reset && JSON.stringify(previous.shown) === JSON.stringify(s.shown))
    return;
  const result = s.shown.at(-1);
  if (!result) {
    $("#answers").innerHTML =
      `<div class="pending"><i></i><b>집계 결과 공개 대기</b><i></i></div>`;
    sound("question");
    return;
  }
  const visible = showTeamScores(s);
  const winners = visible
    ? (result.winners ?? []).map((i) => s.teams[i]).join(" · ")
    : "";
  const tie = s.shown.filter((v) => v.rank === result.rank).length > 1;
  const pct = result.ballots ? (result.n * 100) / result.ballots : null;
  $("#answers").innerHTML = `<div class="tally ${last ? "unfold" : ""}">
   <div class="answer"><div class="place" data-fit>${tie ? "공동 " : ""}<b>${result.rank}</b>위</div>
   <strong class="result ${result.name.length > 10 ? "long" : ""}" data-fit>${esc(result.name)}</strong>
   <div class="share">${pct === null ? "" : '<div><b id="percent"></b>%</div>'}<span><b id="votes"></b>표</span></div>
   <div class="meter" style="--amount:${pct || 0}%"></div></div>
   ${visible ? `<div class="win">${winners ? `<span data-fit>${esc(winners)}</span><b>+${result.points}점</b>` : "맞힌 팀 없음"}</div>` : ""}
   <div class="trail">${s.shown
     .slice(-4, -1)
     .map((a) => `<span><b>${a.rank}위</b> ${esc(a.name)}　${a.n}표</span>`)
     .join("")}</div></div>`;
  if (last) sound("answer");
  count($("#votes"), last ? 0 : result.n, result.n, 580);
  if (pct !== null)
    count($("#percent"), last ? 0 : pct, pct, 580, 750, (n) => n.toFixed(1));
}
function ranking(s) {
  const final = s.stage === "final";
  const visible = showTeamScores(s);
  const rows = visible
    ? s.teams
        .map((text, i) => ({ text, i, score: s.scores[i] }))
        .sort((a, b) => b.score - a.score)
        .map((row, _, ranked) => ({
          ...row,
          rank: 1 + ranked.findIndex(({ score }) => score === row.score),
        }))
    : (s.placements ?? []).map(({ team, rank }) => ({
        i: team,
        rank,
        text: s.teams[team],
      }));
  if (!rows.length) {
    roundCard(s, true);
    return;
  }
  const levels = [...new Set(rows.map((t) => t.rank))];
  const best = rows[0].score;
  const bottom = Math.min(rows.at(-1).score, 0);
  const leaders = rows.filter((t) => t.rank === 1);
  const delays = levels.map((_, i) =>
    i === 0
      ? Math.max(1.25, (levels.length - 1) * 0.34 + 1.1)
      : 0.28 + (levels.length - 1 - i) * 0.34,
  );
  const label = final
    ? "최종 순위"
    : s.stage === "break"
      ? s.round + "라운드 종료"
      : s.round + "라운드 중간 순위";
  const lead =
    leaders.length > 1
      ? "공동 " + (final ? "우승" : "선두")
      : final
        ? "최종 우승"
        : "현재 선두";
  const runnerUp = rows.find((row) => row.rank > 1);
  frame.innerHTML = `<div class="standings ${visible ? "" : "rank-only"}">
   <div class="summary">${strip(final ? "FINAL" : "ROUND " + pad(s.round), label)}
   <div class="drums" aria-hidden="true" style="--at:${delays[0]}s"><div>${Array.from({ length: 23 }, (_, i) => `<i style="--delay:${-(i % 6) * 0.105}s"></i>`).join("")}</div>${final ? "우승 팀" : "선두"} 공개 직전</div>
   <div class="leader" style="--at:${delays[0]}s">
     <div class="laurel"><span></span>${lead}<span></span></div>
     <h1 class="best ${leaders.length > 1 ? "shared" : ""}" data-fit>${leaders.map((t) => esc(t.text)).join(" · ")}</h1>
     ${visible ? '<div class="best-total"><b></b>점</div>' : ""}
     ${leaders.length > 1 ? `<p>${leaders.length}개 팀 동점</p>` : visible ? `<p>2위와 ${best - runnerUp.score}점 차</p>` : ""}
   </div></div>
   <ol class="ranks">${rows
     .map(({ text, i, score, rank }) => {
       const width =
         visible && best !== bottom
           ? (100 * (score - bottom)) / (best - bottom)
           : 0;
       return `<li style="--team:${colors[i]};--at:${delays[levels.indexOf(rank)]}s;--width:${width}%" class="${rank === 1 ? "top" : ""}">
       <b>${rank}</b>${name(text)}${visible ? '<div class="track"><i></i></div><strong></strong>' : ""}</li>`;
     })
     .join("")}</ol>
  </div>`;
  root.querySelectorAll(".ranks li strong").forEach((el, i) => {
    count(
      el,
      0,
      rows[i].score,
      delays[levels.indexOf(rows[i].rank)] * 1000,
      540,
    );
  });
  if (visible) count($(".best-total b"), 0, best, delays[0] * 1000, 680);
  sound("ranking", delays.slice().reverse());
}
function draw(s, replay = false) {
  const cue =
    s.cue?.kind === "standings" && s.round >= 3 && s.stage !== "final"
      ? "round"
      : s.cue?.kind;
  const kind =
    cue ||
    (s.rules
      ? "rules"
      : s.stage === "reveal"
        ? "question"
        : s.stage === "collect"
          ? "collect"
          : ["final", "break"].includes(s.stage)
            ? "standings"
            : "title");
  const next = [
    kind,
    s.stage,
    s.round,
    s.index,
    s.cue?.id,
    s.rules?.slide,
    showTeamScores(s),
    JSON.stringify(s.teams),
  ].join("/");
  const reset = key !== next || replay;
  const last =
    kind === "question" &&
    s.shown.length &&
    (reset || s.shown.length > previous.shown.length)
      ? s.shown.at(-1)
      : null;
  const newRound =
    kind === "collect" &&
    reset &&
    motion &&
    (!previous ||
      previous.round !== s.round ||
      ["review", "break"].includes(previous.stage) ||
      replay);
  if (reset) {
    if (key && motion) sweep();
    else $(".wipe").hidden = true;
    frame.replaceChildren();
    stopSound();
    body.dataset.scene = kind;
    body.dataset.final = String(kind === "standings" && s.stage === "final");
    rail.hidden =
      !(showTeamScores(s) && kind === "collect") &&
      !(
        kind === "question" &&
        (showTeamScores(s) || Array.isArray(s.teamPicks))
      );
    rail.classList.toggle("without-scores", !showTeamScores(s));
    frame.classList.toggle("opening-round", !!newRound);
  }
  if (
    last ||
    reset ||
    JSON.stringify(s.scores) !== JSON.stringify(previous?.scores)
  )
    finishCounts();
  if (!rail.hidden) {
    scores(s, reset, last);
    teamPicks(s, reset);
  } else {
    rail.classList.remove("has-picks");
    if (reset) rail.replaceChildren();
  }
  switch (kind) {
    case "collect":
      collect(s, reset, newRound);
      break;
    case "question":
      question(s, reset, last);
      break;
    case "title":
      if (reset) opening();
      break;
    case "round":
      if (reset) roundCard(s, true);
      break;
    case "standings":
      if (
        reset ||
        JSON.stringify(previous?.scores) !== JSON.stringify(s.scores) ||
        JSON.stringify(previous?.placements) !== JSON.stringify(s.placements)
      )
        ranking(s);
      break;
    case "rules":
      frame.innerHTML = ruleCard(s.rules);
      sound("question");
      break;
  }
  key = next;
  active = s;
  previous = s;
  fit();
  if (!sample)
    $(".status em").textContent = practice
      ? "예행연습"
      : s.live
        ? "LIVE"
        : "리허설";
}
$("#play").onclick = () => {
  if (sample) runReel();
  else if (active) draw(active, true);
};
function receive(s) {
  const next = JSON.stringify(s);
  $("#signal").textContent = "";
  $("#mode").textContent = practice ? "예행연습" : s.live ? "본행사" : "리허설";
  if (next !== signature) {
    draw(s);
    signature = next;
  }
}
async function runReel() {
  const { reel, runtime } = await import("./reel.js?v=hidden-scores");
  clearTimeout(reelTimer);
  const start = performance.now();
  key = "";
  previous = null;
  let i = 0;
  function step() {
    if (document.hidden) return;
    const elapsed = (performance.now() - start) / 1000;
    if (elapsed >= runtime) {
      runReel();
      return;
    }
    while (i + 1 < reel.length && elapsed >= reel[i + 1].time) i++;
    draw(reel[i].view);
    const at = reel[i + 1]?.time ?? runtime;
    reelTimer = setTimeout(step, Math.max(16, 1000 * (at - elapsed)));
  }
  step();
}
if (sample) {
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) runReel();
  });
  runReel();
} else {
  const apiBase = demo ? "" : globalThis.PINCON_ACCOUNT_API_BASE;
  const url = apiBase + "/api/class-ops/palban" + (practice ? "/practice" : "");
  followBoard(url, receive, () => {
    $("#signal").textContent = "연결 확인 중 · 자동 재연결";
  });
}
