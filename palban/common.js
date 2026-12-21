export const $ = (q) => document.querySelector(q),
  root = $("#app");
export const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const demo = globalThis.PALBAN_DEMO === true;
export const practice =
  new URLSearchParams(location.search).get("practice") === "1";
const page = document.body.dataset.page;
const endpoint = "/api/class-ops/palban" + (practice ? "/practice" : "");
export const path = (p) =>
  "/palban/" +
  (p === "survey" ? "" : p + "/") +
  (practice ? "?practice=1" : "");
const links = {
  survey: "조사",
  team: "참여자",
  board: "전자칠판",
  admin: "관리자",
};
$("#header").innerHTML =
  `<a href="/" class="brand"><span></span>PinCon</a><nav>${Object.entries(links)
    .map(
      ([id, name]) =>
        `<a href="${path(id)}" ${id === page ? 'aria-current="page"' : ""}>${name}</a>`,
    )
    .join(
      "",
    )}</nav><small id="mode">${practice ? "예행연습" : demo ? "리허설" : ""}</small>`;
export const pad = (n) => String(n).padStart(2, "0");
export const title = (kicker, title, desc = "") =>
  `<div class="title"><div class="brow">${esc(kicker)}</div><h1>${esc(title)}</h1>${desc ? `<p>${esc(desc)}</p>` : ""}</div>`;
let timer, account;
export function notify(message) {
  clearTimeout(timer);
  $("#notice").textContent = message;
  $("#notice").hidden = false;
  timer = setTimeout(() => ($("#notice").hidden = true), 4500);
}
export function store(key, data) {
  try {
    if (data === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
export function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
export async function api(action, params = {}) {
  const body = { action, ...params };
  let data;
  if (demo || action === "board") {
    const publicRead = action === "board";
    const response = await fetch(
      demo ? endpoint : globalThis.PINCON_ACCOUNT_API_BASE + endpoint,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
        ...(publicRead
          ? {}
          : {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...body, as: account }),
            }),
      },
    );
    data = await response.json();
    if (!response.ok)
      throw Object.assign(Error(data.error), { status: response.status });
  } else {
    const { accountRequest, currentFirebaseUser } = await import(
      "/next/core/student-auth.js"
    );
    if ((await currentFirebaseUser())?.uid !== account)
      throw Object.assign(Error("계정이 바뀌었습니다. 새로고침하세요."), {
        status: 409,
      });
    data = await accountRequest(endpoint, {
      method: "POST",
      body,
      networkRetries: 0,
    });
  }
  $("#mode").textContent = practice
    ? "예행연습"
    : data.live
      ? "본행사"
      : "리허설";
  return data;
}
export function message(err) {
  if (err.status === 401)
    return "로그인이 만료됐습니다. 새로고침 후 로그인하세요.";
  return err.status && err.status < 500
    ? err.message
    : "연결을 확인한 뒤 다시 시도하세요.";
}
export async function attempt(button, fn) {
  if (button?.disabled) return;
  if (button) button.disabled = true;
  try {
    await fn();
  } catch (e) {
    notify(message(e));
  } finally {
    if (button) button.disabled = false;
  }
}
export async function connect(callback) {
  if (demo) {
    account = page === "admin" ? "host" : page === "team" ? "rep1" : "guest";
    if (page === "team") {
      const select = document.createElement("select");
      select.id = "demoRole";
      select.setAttribute("aria-label", "리허설 대표 변경");
      select.innerHTML = Array.from(
        { length: 6 },
        (_, i) => `<option value="rep${i + 1}">${i + 1}팀 대표</option>`,
      ).join("");
      $("#header").after(select);
      select.onchange = () => {
        account = select.value;
        run();
      };
    }
    return run();
  }
  async function run() {
    try {
      await callback(account);
    } catch (e) {
      root.innerHTML = `<section class="paper"><h2>${esc(message(e))}</h2><button id="retry">다시 연결</button> <a href="/">PinCon 홈</a></section>`;
      $("#retry").onclick = () => location.reload();
    }
  }
  try {
    const { currentFirebaseUser, signInStudent } = await import(
      "/next/core/student-auth.js"
    );
    const user = await currentFirebaseUser();
    if (user && !user.isAnonymous) {
      account = user.uid;
      return run();
    }
    root.innerHTML = `<section class="paper login">${title("고촌고등학교 1학년 8반", links[page] + " 로그인", "PinCon 학급 계정으로 입장하세요.")}
    <form><label>학번<input inputmode="numeric" pattern="[0-9]{5}" maxlength="5" required name="number" autocomplete="username"></label>
    <label>PIN<input type="password" inputmode="numeric" name="pin" minlength="6" maxlength="12" required autocomplete="current-password"></label>
    <button class="primary wide">입장하기 →</button></form></section>`;
    $("form").onsubmit = (e) => {
      e.preventDefault();
      const input = new FormData(e.target);
      attempt($("form button"), async () => {
        try {
          const login = await signInStudent({
            studentNumber: input.get("number"),
            pin: input.get("pin"),
            remember: false,
          });
          account = login.user.uid;
          await run();
        } catch {
          notify("학번과 PIN 또는 계정 상태를 확인하세요.");
        }
      });
    };
  } catch {
    root.innerHTML =
      '<p class="paper">로그인 연결을 확인하세요. <a href="">다시 시도</a></p>';
  }
}
export function answerField(
  q,
  name,
  value = "",
  placeholder = "답을 입력하세요",
  required = true,
) {
  const constraint = required ? "required" : "";
  return q.choices.length
    ? `<select name="${name}" ${constraint}><option value="">답 선택</option>${q.choices.map((v) => `<option value="${esc(v)}" ${v === value ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>`
    : `<input name="${name}" ${constraint} maxlength="40" placeholder="${placeholder}" value="${esc(value)}">`;
}
export const nonce = () => crypto.randomUUID();
