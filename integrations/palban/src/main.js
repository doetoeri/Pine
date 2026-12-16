import { survey } from "./survey";
import { admin } from "./admin";
import { board } from "./board";
export const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  root = $("#app");
export const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const pad = (n) => String(n).padStart(2, "0");
export const local = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem("pal:" + k));
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem("pal:" + k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  },
  del(k) {
    try {
      localStorage.removeItem("pal:" + k);
    } catch {}
  },
};
let timer;
export function toast(t) {
  clearTimeout(timer);
  $("#alert").textContent = t;
  $("#alert").hidden = !t;
  timer = setTimeout(() => ($("#alert").hidden = true), 6500);
}
export async function api(path, payload) {
  const c = new AbortController(),
    timeout = setTimeout(() => c.abort(), 15000);
  try {
    let res = await fetch(path, {
      method: payload ? "POST" : "GET",
      body: payload ? JSON.stringify(payload) : undefined,
      headers: payload
        ? { "Content-Type": "application/json", "X-Palban": "1" }
        : {},
      cache: "no-store",
      signal: c.signal,
    });
    let v = await res.json();
    if (!res.ok)
      throw Object.assign(new Error(v.error || "다시 시도하세요."), {
        status: res.status,
      });
    return v;
  } catch (e) {
    if (e.status) throw e;
    throw Error("통신을 확인할 수 없습니다. 연결 후 다시 시도하세요.");
  } finally {
    clearTimeout(timeout);
  }
}
const route = location.pathname,
  tv = route === "/board",
  desk = route === "/",
  body = document.body;
let flat = !!local.get("flat"),
  still =
    local.get("still") ?? matchMedia("(prefers-reduced-motion:reduce)").matches,
  renderer,
  current = {},
  seq = 0,
  ac;
body.className = tv ? "tv" : desk ? "desk" : "office";
function mode() {
  body.classList.toggle("still", still);
  $("#dimension").textContent = flat ? "3D 전환" : "2D 전환";
  $("#motion").textContent = still ? "동작 켜기" : "동작 끄기";
  $("#motion").hidden = $("#dimension").hidden = !desk && !tv;
}
export function scene(values) {
  current = values;
  if (renderer) renderer.update(current, still);
}
async function render() {
  const gen = ++seq;
  renderer?.dispose();
  renderer = null;
  body.classList.remove("webgl");
  mode();
  if (flat || (!desk && !tv)) return;
  try {
    const mod = await import("/assets/scene.js");
    await Promise.all([
      document.fonts.load("400 64px Head", "학급조사"),
      document.fonts.load("800 60px Book", "팔반의 선택"),
    ]);
    if (gen !== seq) return;
    renderer = mod.start($("#world"), tv, () => {
      flat = true;
      render();
      toast("그래픽 복구를 위해 2D로 전환했습니다.");
    });
    scene(current);
    body.classList.add("webgl");
  } catch (e) {
    console.warn(e);
    flat = true;
    mode();
    toast("이 기기에서는 2D로 표시합니다.");
  }
}
$("#motion").onclick = () => {
  still = !still;
  local.set("still", still);
  mode();
  scene(current);
};
$("#dimension").onclick = () => {
  flat = !flat;
  local.set("flat", flat);
  render();
};
$("#full").hidden = $("#sound").hidden = !tv;
$("#full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast("브라우저의 전체 화면 기능을 사용하세요.");
  }
};
document.onfullscreenchange = () =>
  ($("#full").textContent = document.fullscreenElement
    ? "전체 화면 해제"
    : "전체 화면");
$("#sound").onclick = () => {
  if (ac) {
    ac.close();
    ac = null;
  } else {
    ac = new AudioContext();
    ac.resume();
    chime();
  }
  $("#sound").textContent = ac ? "음향 켬" : "음향 끔";
};
export function chime() {
  if (!ac) return;
  [392, 523, 659].forEach((hz, i) => {
    let o = ac.createOscillator(),
      g = ac.createGain(),
      t = ac.currentTime + i * 0.075;
    o.type = "triangle";
    o.frequency.value = hz;
    o.connect(g);
    g.connect(ac.destination);
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
    o.start(t);
    o.stop(t + 0.4);
  });
}
function online() {
  $("#status").textContent = navigator.onLine
    ? ""
    : "연결 끊김 · 입력을 유지하고 연결 후 재시도하세요.";
}
addEventListener("offline", online);
addEventListener("online", online);
online();
mode();
async function start() {
  try {
    const info = await api("/api/info");
    $("#mode").textContent = info.mode === "live" ? "본행사" : "리허설";
    render();
    if (tv) board();
    else if (desk) survey(info);
    else await admin(route, info);
  } catch (e) {
    root.innerHTML = `<section class="sheet">${esc(e.message)} <button>다시 연결</button></section>`;
    $("main button").onclick = start;
  }
}
start();
