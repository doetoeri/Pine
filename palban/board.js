import { $, root, api, esc, pad } from "./common.js";
import { ruleCard } from "./rules.js";
let previous,
  signature = "",
  scene = "",
  audio;
root.innerHTML = `<div class="tube"><div class="showline"><strong class="showmark">팔반의 선택</strong><span>2026 송년특집 공개경연</span><button id="audio">음향 켜기</button><button id="full">전체 화면</button></div><section id="frame" aria-live="polite"></section><section id="scores"></section><small id="signal"></small></div>`;
$("#full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $("#signal").textContent = "브라우저에서 전체 화면을 사용할 수 없습니다.";
  }
};
document.onfullscreenchange = () =>
  ($("#full").textContent = document.fullscreenElement
    ? "화면 축소"
    : "전체 화면");
$("#audio").onclick = () => {
  if (audio) {
    audio.close();
    audio = null;
    $("#audio").textContent = "음향 켜기";
  } else {
    audio = new AudioContext();
    audio.resume();
    $("#audio").textContent = "음향 끄기";
    ding();
  }
};
function ding() {
  if (!audio) return;
  [523, 659, 784].forEach((hz, i) => {
    const note = audio.createOscillator(),
      gain = audio.createGain(),
      t = audio.currentTime + 0.07 * i;
    note.frequency.value = hz;
    note.connect(gain);
    gain.connect(audio.destination);
    gain.gain.setValueAtTime(0.07, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    note.start(t);
    note.stop(t + 0.36);
  });
}
function scores(s, reset) {
  const list = $("#scores");
  if (reset)
    list.innerHTML = s.teams
      .map(
        (team, i) =>
          `<div><span>${esc(team)}</span><strong id="score${i}"></strong></div>`,
      )
      .join("");
  s.scores.forEach((score, i) => {
    const slot = $("#score" + i),
      next = String(score).padStart(3, "0");
    if (slot.textContent === next) return;
    slot.textContent = next;
    if (!reset && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      slot.animate([{ transform: "rotateX(78deg)" }, { transform: "none" }], {
        duration: 220,
      });
  });
}
function draw(s) {
  const frame = $("#frame");
  const key = [
    s.stage,
    s.round,
    s.index,
    s.teams?.join("|"),
    s.rules?.slide,
  ].join("/");
  const reset = scene !== key;
  scene = key;
  $("#scores").hidden =
    !!s.rules || !["break", "collect", "reveal"].includes(s.stage);
  if (s.rules) {
    frame.innerHTML = ruleCard(s.rules);
    return;
  }
  if (!$("#scores").hidden) scores(s, reset);
  if (s.stage === "collect") {
    if (reset)
      frame.innerHTML = `<div class="cue">ROUND 0${s.round}　/　답안 접수</div><h1>팀의 선택은?</h1><p>문제당 ${s.limit}개 · 대표 한 명이 네 문제를 함께 제출!</p><div id="lamps"></div>`;
    $("#lamps").innerHTML = s.teams
      .map(
        (name, i) =>
          `<div class="${s.submitted[i] ? "lit" : ""}">${esc(name)}<b>${s.submitted[i] ? "제출 완료" : "의논 중"}</b></div>`,
      )
      .join("");
  } else if (s.stage === "reveal") {
    if (reset)
      frame.innerHTML = `<div class="cue">ROUND 0${s.round}　/　Q.${pad(s.index + 1)}</div><h1 class="prompt">${esc(s.prompt)}</h1><div id="answers"></div>`;
    if (!reset && previous?.shown?.length === s.shown.length) return;
    const last = s.shown.at(-1);
    if (last && (!previous?.shown || previous.shown.length < s.shown.length))
      ding();
    $("#answers").innerHTML = last
      ? `<div class="answer pop"><b>${last.rank}위</b><strong class="${last.name.length > 10 ? "long" : ""}">${esc(last.name)}</strong><span>${last.n}표</span></div>
     <div class="win">${last.winners.length ? last.winners.map((i) => esc(s.teams[i])).join(" · ") + "　+" + last.points + "점" : "맞힌 팀 없음"}</div>
     <div class="trail">${s.shown
       .slice(-4, -1)
       .map((a) => `<span>${a.rank}위　${esc(a.name)}　${a.n}표</span>`)
       .join("")}</div>`
      : '<div class="mystery">?　?　?</div>';
  } else if (s.stage === "final") {
    const high = Math.max(...s.scores);
    frame.innerHTML = `<div class="cue">최종 결과</div><h1>★ ${s.teams
      .filter((t, i) => s.scores[i] === high)
      .map(esc)
      .join(" · ")} 우승!</h1><div class="final">${s.teams
      .map((t, i) => ({ t, n: s.scores[i] }))
      .sort((a, b) => b.n - a.n)
      .map(
        (t) =>
          `<div>${1 + s.scores.filter((n) => n > t.n).length}위　${esc(t.t)} <b>${t.n}점</b></div>`,
      )
      .join("")}</div>`;
  } else if (s.stage === "break") {
    frame.innerHTML = `<div class="cue">중간 집계</div><h1>${s.round}라운드 종료!</h1><p>다음 라운드 대표는 답안을 준비하세요.</p>`;
  } else {
    frame.innerHTML = `<div class="cue">고촌고등학교 1학년 8반</div><h1 class="opening">팔반의 <em>선택</em></h1><p>우리 반이 가장 많이 고른 답은?</p>`;
  }
}
async function sync() {
  let delay = 1100;
  try {
    if (document.hidden) return;
    const s = await api("board"),
      next = JSON.stringify(s);
    $("#signal").textContent = "";
    if (next !== signature) {
      draw(s);
      signature = next;
      previous = s;
    }
  } catch {
    $("#signal").textContent = "연결 확인 중 · 마지막 화면을 유지합니다.";
    delay = 2700;
  } finally {
    setTimeout(sync, delay);
  }
}
sync();
