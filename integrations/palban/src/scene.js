import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
const pi = Math.PI;
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => n * n * (3 - 2 * n);
const pad = (n) => String(n).padStart(2, "0");
function texture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function letter(
  c,
  str,
  x,
  y,
  size,
  color = "#ffebbc",
  font = "Head",
  max = 1200,
  align = "center",
) {
  c.fillStyle = color;
  c.textAlign = align;
  c.textBaseline = "middle";
  c.font =
    (font === "Head" ? "400 " : "800 ") + size + "px " + font + ", system-ui";
  c.fillText(str, x, y, max);
}
function grain(c, w, h, amp) {
  const d = c.getImageData(0, 0, w, h);
  for (let i = 0; i < d.data.length; i += 4) {
    let a = (Math.random() - 0.5) * amp;
    for (let j = 0; j < 3; j++) d.data[i + j] += a;
  }
  c.putImageData(d, 0, 0);
}
function walnut() {
  return texture(1536, 1024, (c, w, h) => {
    const d = c.createImageData(w, h);
    const lines = Array.from({ length: 1536 }, () => Math.random() - 0.5);
    const noise = (n) => {
      const k = Math.floor(n),
        f = ease(n - k);
      return lines[k % 1536] * (1 - f) + lines[(k + 1) % 1536] * f;
    };
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const j = (y * w + x) * 4,
          board = Math.floor(y / 205),
          v =
            y +
            200 +
            3.8 * Math.sin(x / 222 + y / 62) +
            1.2 * Math.cos(x / 60 + y / 22) +
            noise(20 + x / 190 + y / 100) * 5;
        const ring = Math.sin(
          v * 0.47 + 3.6 * noise(v / 22) + Math.sin(x / 88 + y / 90),
        );
        let light =
          noise(v / 70) * 24 +
          noise(v / 15) * 19 +
          noise(v / 4) * 21 +
          noise(v * 1.7) * 29 +
          ring * 6 +
          noise(v * 3 + x * 0.01) * 13 +
          (Math.random() - 0.5) * 13 +
          lines[board] * 28;
        if (y % 205 === 0) light -= 47;
        if (y % 205 === 1) light += 18;
        d.data.set([115 + light, 65 + light * 0.75, 36 + light * 0.44, 255], j);
      }
    c.putImageData(d, 0, 0);
    for (let i = 0; i < 7600; i++) {
      let x = Math.random() * w,
        y = Math.random() * h;
      c.fillStyle = "rgba(30,12,2,.16)";
      c.fillRect(x, y, Math.random() * 14, 0.65);
    }
  });
}
function material(color, roughness = 0.62, metalness = 0, map = null) {
  return new T.MeshStandardMaterial({ color, roughness, metalness, map });
}
function ink(map) {
  return new T.MeshBasicMaterial({ map, transparent: false });
}
function put(parent, mesh, x = 0, y = 0, z = 0) {
  parent.add(mesh);
  mesh.position.set(x, y, z);
  return mesh;
}
function group(p, ...pos) {
  return put(p, new T.Group(), ...pos);
}
function mesh(p, g, m, ...pos) {
  const a = put(p, new T.Mesh(g, m), ...pos);
  a.castShadow = a.receiveShadow = true;
  return a;
}
function box(p, m, w, h, d, x = 0, y = 0, z = 0, r = 0) {
  return mesh(
    p,
    r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
    m,
    x,
    y,
    z,
  );
}
function face(p, m, w, h, x, y, z) {
  const a = mesh(p, new T.PlaneGeometry(w, h), m, x, y, z);
  a.castShadow = false;
  return a;
}
function cyl(p, m, rt, rb, h, x, y, z, segments = 36) {
  const a = mesh(p, new T.CylinderGeometry(rt, rb, h, segments), m, x, y, z);
  a.rotation.x = pi / 2;
  return a;
}
function release(p, except = []) {
  const seen = new Set(except);
  p.traverse((o) => {
    o.geometry?.dispose();
    if (o.material && !seen.has(o.material)) {
      o.material.map?.dispose();
      o.material.dispose();
      seen.add(o.material);
    }
  });
  p.removeFromParent();
}
function desk(scene, wood, gold, brass) {
  const top = material(0xffe6c1, 0.52, 0, wood);
  top.bumpMap = wood;
  top.bumpScale = 0.095;
  box(scene, top, 28, 18, 0.25, 0, 0, -0.14);
  const fol = group(scene, -5.65, 0.28, 0.08);
  fol.rotation.z = 0.22;
  const kraft = material(0xc58a45),
    ivory = material(0xf6e6ba),
    wine = material(0x70150d, 0.35),
    black = material(0x221c19, 0.36);
  box(fol, kraft, 5.25, 7.6, 0.14, 0, 0, 0, 0.06);
  for (let i = 0; i < 4; i++)
    box(
      fol,
      ivory,
      5.06,
      7.33,
      0.04,
      0,
      0.025 * i,
      0.1 + i * 0.042,
    ).rotation.z = 0.006 * i;
  box(fol, kraft, 5.24, 7.54, 0.06, 0, 0.05, 0.32);
  box(fol, kraft, 1.9, 0.55, 0.08, -1.48, 3.83, 0.32, 0.04);
  const cover = texture(630, 906, (c, w, h) => {
    c.fillStyle = "#daa849";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#372113";
    c.lineWidth = 3;
    c.strokeRect(30, 30, 570, 846);
    c.fillStyle = "#211910";
    c.fillRect(52, 46, 526, 58);
    letter(
      c,
      "고 촌 고 등 학 교    /    1 - 8",
      315,
      78,
      28,
      "#f8dfab",
      "Book",
    );
    letter(c, "학 급 조 사", 315, 219, 87, "#271e13", "Book");
    letter(c, "2026   송년특집   공개경연", 316, 309, 32, "#31190c", "Book");
    c.fillStyle = "#311e10";
    c.fillRect(52, 375, 525, 5);
    for (let i = 0; i < 3; i++) {
      letter(
        c,
        ["01", "02", "03"][i],
        98,
        438 + 110 * i,
        53,
        "#a3210f",
        "Georgia",
      );
      letter(
        c,
        ["접속", "응답", "제출"][i],
        167,
        438 + 110 * i,
        35,
        "#291c10",
        "Book",
        300,
        "left",
      );
      c.fillRect(50, 487 + 110 * i, 525, 2);
    }
    letter(c, "팔 반 주 체 학 생 회 의", 315, 796, 34, "#312010", "Book");
    grain(c, w, h, 31);
  });
  face(fol, material(0xffffff, 0.9, 0, cover), 5.23, 7.53, 0, 0.05, 0.356);
  for (let j = 0; j < 2; j++) {
    cyl(fol, brass, 0.19, 0.19, 0.05, -2.3, 2.08 - j * 4, 0.397);
    cyl(fol, black, 0.092, 0.092, 0.055, -2.3, 2.08 - j * 4, 0.408);
  }
  const clip = group(fol, -1.98, 3.65, 0.42);
  box(clip, black, 0.88, 0.58, 0.29, 0, 0, 0, 0.045);
  for (let k of [-1, 1])
    box(clip, brass, 0.035, 0.73, 0.035, k * 0.245, -0.36, 0.195);
  box(clip, brass, 0.51, 0.04, 0.04, 0, -0.72, 0.195);
  const padBase = group(scene, 5.94, -1.5, 0.24);
  padBase.rotation.z = -0.25;
  box(padBase, black, 2.94, 2.2, 0.44, 0, 0, 0, 0.19);
  box(padBase, brass, 2.87, 2.12, 0.18, 0, 0, 0.17, 0.09);
  box(padBase, wine, 2.65, 1.93, 0.16, 0, 0, 0.24, 0.07);
  const fabric = texture(300, 220, (c, w, h) => {
    c.fillStyle = "#be2013";
    c.fillRect(0, 0, w, h);
    grain(c, w, h, 65);
  });
  box(
    padBase,
    material(0xffddce, 1, 0, fabric),
    2.4,
    1.74,
    0.08,
    0,
    0,
    0.33,
    0.04,
  );
  const stamp = group(scene, 5.85, 1.84, 0.1);
  cyl(stamp, wine, 0.76, 0.72, 0.11, 0, 0, 0);
  cyl(stamp, black, 0.78, 0.78, 0.19, 0, 0, 0.145);
  cyl(stamp, gold, 0.795, 0.795, 0.067, 0, 0, 0.232);
  cyl(stamp, black, 0.64, 0.77, 0.12, 0, 0, 0.32);
  const handle = mesh(
    stamp,
    new T.LatheGeometry(
      [
        [0.43, 0.33],
        [0.46, 0.4],
        [0.43, 0.5],
        [0.32, 0.54],
        [0.26, 0.65],
        [0.24, 0.92],
        [0.34, 1.07],
        [0.47, 1.26],
        [0.48, 1.45],
        [0.44, 1.58],
        [0.37, 1.66],
        [0.18, 1.72],
        [0, 1.73],
      ].map((p) => new T.Vector2(...p)),
      48,
    ),
    material(0x862017, 0.24, 0.05),
  );
  handle.rotation.x = pi / 2;
  for (let [rad, h] of [
    [0.44, 0.46],
    [0.34, 1.07],
    [0.465, 1.51],
  ])
    cyl(stamp, gold, rad, rad, 0.048, 0, 0, h);
  cyl(stamp, gold, 0.265, 0.33, 0.08, 0, 0, 1.708);
  const seal = texture(180, 180, (c, w, h) => {
    c.fillStyle = "#a42214";
    c.fillRect(0, 0, w, h);
    letter(c, "接", 90, 94, 112, "#ffe3a0", "serif");
  });
  const disc = mesh(
    stamp,
    new T.CircleGeometry(0.241, 48),
    ink(seal),
    0,
    0,
    1.753,
  );
  disc.rotation.z = -0.1;
  const pencil = group(scene, -5, -3, 0.88);
  pencil.rotation.z = -0.29;
  function pencilPart(m, r1, r2, l, x) {
    const a = mesh(pencil, new T.CylinderGeometry(r1, r2, l, 8), m, x, 0, 0);
    a.rotation.z = -pi / 2;
  }
  pencilPart(material(0xbd3221), 0.115, 0.115, 4.48, 0);
  pencilPart(gold, 0.122, 0.122, 0.29, -2.27);
  pencilPart(black, 0.119, 0.119, 0.19, -2.48);
  pencilPart(ivory, 0.032, 0.115, 0.43, 2.45);
  pencilPart(black, 0.006, 0.034, 0.13, 2.73);
  for (let j = 0; j < 5; j++)
    pencilPart(brass, 0.126, 0.126, 0.012, -2.35 + 0.04 * j);
  const board = group(scene, 0, 0, 0.44);
  box(board, material(0x783c20, 0.57), 7.59, 9.23, 0.13, 0, 0, 0, 0.06);
  for (let j = 0; j < 4; j++) {
    let a = box(
      board,
      ivory,
      7.16,
      8.84,
      0.024,
      0.04 * j,
      -0.03 * j,
      0.09 + 0.025 * j,
    );
    a.rotation.z = 0.009 * j;
  }
  const tab = box(board, wine, 0.44, 1.04, 0.085, 3.83, 2.6, 0.06, 0.04);
  const page = group(board, -3.55, 0, 0.218);
  const pageSurface = box(page, ivory, 7.1, 8.77, 0.02, 3.55);
  return { stamp, board, tab, page, pageSurface, fol, padBase, pencil };
}
function studio(scene, wood, gold, brass) {
  const walnut = material(0xe4c5b2, 0.42, 0, wood),
    edge = material(0x291609, 0.31),
    felt = material(0x102820, 0.84);
  const a = group(scene);
  const velvet = material(0x842921, 0.75);
  for (let j = -21; j <= 21; j++) {
    const bar = mesh(
      a,
      new T.CylinderGeometry(0.43, 0.48, 13, 18),
      velvet,
      j * 0.58,
      0,
      -1.58,
    );
    bar.castShadow = false;
  }
  box(a, walnut, 24, 1.8, 5, 0, -5.19, -0.7);
  for (let j = 0; j < 3; j++) {
    box(a, brass, 16.54 - j * 0.5, 0.056, 0.06, 0, -4.16 + j * 0.1, 0.46);
  }
  for (let side of [-1, 1]) {
    for (let j = 0; j < 4; j++)
      box(
        a,
        j === 2 ? gold : brass,
        0.11,
        10,
        0.2,
        side * (6.85 + j * 0.29),
        0,
        -0.48,
        0.04,
      );
  }
  box(a, edge, 13.28, 8.62, 0.52, 0, 0, -0.6, 0.25);
  box(a, gold, 13.09, 8.48, 0.48, 0, 0, -0.47, 0.24);
  box(a, walnut, 12.93, 8.28, 0.49, 0, 0, -0.4, 0.23);
  box(a, brass, 12.28, 1.65, 0.41, 0, 3.12, 0.01, 0.2);
  box(a, material(0x85231b), 12.11, 1.52, 0.36, 0, 3.12, 0.12, 0.16);
  const marquee = texture(1900, 209, (c, w, h) => {
    c.fillStyle = "#891b10";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) {
      for (let side of [1, -1]) {
        c.fillStyle = ["#f9cc63", "#f4a337", "#eb812f", "#ed6326"][i % 4];
        c.fillRect(
          side === 1 ? 0 : w - 390 + i * 21,
          32 + 20 * i,
          390 - i * 21,
          8,
        );
      }
    }
    letter(c, "★", 480, 107, 103, "#ffce62", "serif");
    letter(c, "★", 1420, 107, 103, "#ffce62", "serif");
    c.shadowColor = "#421504";
    c.shadowOffsetY = 7;
    letter(c, "팔 반 의  선 택", 952, 130, 147, "#ffe6a7");
    grain(c, w, h, 14);
  });
  face(a, ink(marquee), 11.58, 1.25, 0, 3.12, 0.31);
  const lamp = new T.MeshStandardMaterial({
    color: 0xffce69,
    emissive: 0xffb637,
    emissiveIntensity: 2.2,
  });
  const bulb = new T.SphereGeometry(0.057, 10, 7);
  for (let i = 0; i < 36; i++)
    for (let y of [2.44, 3.8]) {
      const b = mesh(a, bulb, lamp, (i - 17.5) * 0.33, y, 0.36);
      b.castShadow = false;
    }
  for (let i = 0; i < 14; i++)
    for (let x of [-6.23, 6.23]) {
      mesh(a, bulb, lamp, x, 3.82 - i * 0.55, 0.1).castShadow = false;
    }
  box(a, edge, 12.2, 2.02, 0.55, 0, 1.26, 0.01, 0.2);
  box(a, brass, 12.05, 1.94, 0.53, 0, 1.26, 0.06, 0.18);
  box(a, felt, 11.92, 1.83, 0.49, 0, 1.26, 0.115, 0.17);
  const screen = new T.PlaneGeometry(11.59, 1.61, 50, 16);
  const pos = screen.attributes.position;
  for (let i = 0; i < pos.count; i++)
    pos.setZ(
      i,
      0.12 * (1 - (pos.getX(i) / 5.8) ** 2) * (1 - (pos.getY(i) / 0.81) ** 2),
    );
  screen.computeVertexNormals();
  const crt = mesh(a, screen, ink(null), 0, 1.26, 0.37);
  const glass = mesh(
    a,
    screen,
    new T.MeshPhysicalMaterial({
      transparent: true,
      opacity: 0.065,
      color: 0x738e85,
      metalness: 0.55,
      roughness: 0.16,
      clearcoat: 1,
    }),
    0,
    1.26,
    0.38,
  );
  glass.castShadow = false;
  box(a, felt, 12.13, 2.92, 0.28, 0, -1.28, 0.04, 0.12);
  let panels,
    rolling = [];
  function populate(s, prior) {
    const result = s.final;
    const scores = s.scores || Array(6).fill(0);
    const teams = s.teams || scores.map((_, i) => i + 1 + "팀");
    crt.material.map?.dispose();
    crt.material.map = texture(1800, 250, (c, w, h) => {
      let g = c.createRadialGradient(w / 2, 100, 30, w / 2, 120, 940);
      g.addColorStop(0, "#1d4844");
      g.addColorStop(1, "#071a19");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#171713";
      c.fillRect(27, 24, 179, 49);
      letter(
        c,
        s.waiting ? "STAND BY" : "● ON AIR",
        117,
        49,
        29,
        s.waiting ? "#edc472" : "#ff7e60",
        "monospace",
      );
      letter(
        c,
        s.waiting
          ? "2026 송년특집 공개경연"
          : result
            ? "2026 송년특집  /  최종 순위"
            : `제 ${s.r} 라운드     •     ${s.round}     /     ${s.mode === "rank" ? "팀당 " + s.limit + "개" : "표 수 × " + s.weight}`,
        900,
        49,
        40,
        "#ffd875",
        "Book",
        1250,
      );
      letter(
        c,
        s.waiting
          ? "CH 08"
          : result
            ? "FINAL"
            : `${pad(s.number)} / ${pad(s.total)}`,
        1658,
        49,
        38,
        "#ffe1ac",
        "monospace",
      );
      c.shadowColor = "#77d3b497";
      c.shadowBlur = 9;
      const text = s.waiting
        ? "정답은 우리 반에 있다!"
        : result
          ? "우승   " +
            teams
              .filter((t, i) => scores[i] === Math.max(...scores))
              .join(" · ")
          : s.prompt;
      const split = text.length > 33;
      if (split) {
        let mid = Math.ceil(text.length / 2);
        for (let i = 0; i < 2; i++)
          letter(
            c,
            i ? text.slice(mid) : text.slice(0, mid),
            900,
            121 + i * 71,
            65,
            "#fff7d4",
            "Head",
            1690,
          );
      } else letter(c, text, 900, 169, 95, "#fff7d4", "Head", 1690);
      for (let y = 0; y < h; y += 5) {
        c.fillStyle = "rgba(0,0,0,.11)";
        c.fillRect(0, y, w, 1);
      }
    });
    crt.material.needsUpdate = true;
    if (panels) release(panels, [brass, edge, gold, walnut]);
    panels = group(a);
    rolling = [];
    const ranked = teams
      .map((t, i) => ({
        answer: t,
        count: scores[i],
        rank: 1 + scores.filter((v) => v > scores[i]).length,
      }))
      .sort((a, b) => b.count - a.count);
    const lines = result ? ranked : s.revealed || [];
    const cols = result ? 2 : 1,
      per = result ? Math.ceil(teams.length / 2) : 3;
    const width = 11.72 / cols,
      height = 2.76 / per,
      from = Math.max(0, lines.length - cols * per);
    for (let j = 0; j < per * cols; j++) {
      let r = lines[from + j],
        y = 0.1 - ((j % per) + 0.5) * height,
        x = (Math.floor(j / per) - (cols - 1) / 2) * width;
      const g = group(panels, x, y, 0.32);
      box(g, edge, width - 0.045, height - 0.045, 0.18, 0, 0, 0, 0.045);
      const map = texture(result ? 810 : 1570, 118, (c, w, h) => {
        let bg = c.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, r ? "#f6e5b8" : "#353c38");
        bg.addColorStop(1, r ? "#d7bb84" : "#1a211f");
        c.fillStyle = bg;
        c.fillRect(0, 0, w, h);
        c.fillStyle = r ? "#922416" : "#181d19";
        c.fillRect(0, 0, 143, h);
        letter(
          c,
          r ? r.rank + "위" : pad(from + j + 1),
          72,
          60,
          54,
          r ? "#fff3cc" : "#baaa81",
          "Book",
        );
        if (r) {
          letter(
            c,
            r.answer,
            155 + (w - (result ? 395 : 645)) / 2,
            69,
            65,
            "#221d14",
            "Head",
            w - (result ? 400 : 670),
          );
          letter(
            c,
            r.count + (result ? "점" : "표"),
            w - (result ? 129 : 355),
            58,
            54,
            "#782816",
            "Book",
            210,
          );
          if (!result)
            letter(
              c,
              r.teams.length ? "+" + r.points + " 점" : "—",
              w - 135,
              58,
              52,
              "#793015",
              "Book",
              226,
            );
        } else {
          for (let i = 0; i < 7; i++)
            letter(c, "◆", w / 2 + (i - 3) * 83, 58, 20, "#867654", "serif");
          if (j === 2 && s.notice)
            letter(c, s.notice, w - 221, 58, 40, "#ffd174", "Book", 420);
        }
        c.fillStyle = "rgba(5,8,4,.22)";
        c.fillRect(0, 58, w, 2);
        grain(c, w, h, 11);
      });
      face(g, ink(map), width - 0.18, height - 0.11, 0, 0, 0.1);
      for (let a of [-1, 1])
        cyl(
          panels,
          brass,
          0.058,
          0.058,
          0.21,
          x + a * (width * 0.5 - 0.07),
          y,
          0.38,
        );
      if (r && (result || prior?.revealed?.[from + j]?.answer !== r.answer))
        rolling.push([g, 0.035 * j]);
    }
    const span = 12.15 / teams.length;
    teams.forEach((t, i) => {
      const x = (i - (teams.length - 1) / 2) * span;
      box(panels, brass, span - 0.038, 1.23, 0.61, x, -3.42, 0.22, 0.09);
      box(panels, edge, span - 0.098, 1.15, 0.64, x, -3.42, 0.26, 0.06);
      const label = texture(294, 64, (c, w, h) => {
        c.fillStyle = [
          "#982d1f",
          "#285250",
          "#886219",
          "#4c465b",
          "#794029",
          "#36536a",
        ][i % 6];
        c.fillRect(0, 0, w, h);
        letter(c, t, w / 2, 33, 47, "#fff3ca", "Book", w - 30);
      });
      face(panels, ink(label), span - 0.19, 0.4, x, -3.12, 0.591);
      const g = group(panels, x, -3.65, 0.62);
      box(g, edge, span - 0.22, 0.61, 0.09);
      const map = texture(290, 110, (c, w, h) => {
        c.fillStyle = "#151713";
        c.fillRect(0, 0, w, h);
        const str = String(scores[i]).padStart(3, "0");
        for (let j = 0; j < str.length; j++) {
          let dx = w / str.length,
            xx = j * dx;
          c.fillStyle = "#2c2e29";
          c.fillRect(xx + 4, 1, dx - 7, 53);
          letter(
            c,
            str[j],
            xx + dx / 2,
            58,
            97,
            "#ffdf99",
            "monospace",
            dx - 9,
          );
        }
        c.fillStyle = "#0009";
        c.fillRect(0, 54, w, 3);
      });
      face(g, ink(map), span - 0.27, 0.607, 0, 0, 0.05);
      if (prior?.scores && prior.scores[i] !== scores[i])
        rolling.push([g, 0.19]);
    });
  }
  return {
    populate,
    animate(t) {
      for (let [obj, delay] of rolling)
        obj.rotation.x = pi * (1 - ease(clamp((t - delay) / 0.58)));
    },
  };
}
export function start(container, tv, lost) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  const canvas = renderer.domElement;
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(32, 1, 0.1, 80);
  container.replaceChildren(canvas);
  const onLost = (e) => {
    e.preventDefault();
    lost();
  };
  canvas.addEventListener("webglcontextlost", onLost);
  const env = new T.PMREMGenerator(renderer),
    room = new RoomEnvironment(),
    target = env.fromScene(room, 0.025, 0.1, 50, { size: 64 });
  scene.environment = target.texture;
  scene.environmentIntensity = 0.56;
  room.dispose();
  env.dispose();
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const key = put(
    scene,
    new T.DirectionalLight(0xffecd4, tv ? 1.68 : 1.86),
    -4.8,
    6.4,
    9,
  );
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, {
    left: -10,
    right: 10,
    top: 9,
    bottom: -9,
    near: 0.1,
    far: 32,
  });
  key.shadow.normalBias = 0.016;
  key.shadow.bias = -0.00025;
  put(scene, new T.HemisphereLight(0xffefde, 0xc8b091, 0.48));
  put(scene, new T.PointLight(0xffbf78, 38, 21), 5, 4, 5);
  const wood = walnut(),
    gold = material(0xdfae58, 0.24, 0.72),
    brass = material(0xb78e51, 0.37, 0.61);
  const set = tv
    ? studio(scene, wood, gold, brass)
    : desk(scene, wood, gold, brass);
  const overlay = document.createElement("canvas");
  overlay.className = "stampMotion";
  let state = {},
    time,
    raf,
    still,
    span = 10.8,
    disposed = false,
    dx = 0,
    dy = 0,
    px = 0,
    py = 0;
  function size() {
    const w = innerWidth,
      h = innerHeight;
    renderer.setPixelRatio(Math.min(w < 600 ? 1.25 : 1.5, devicePixelRatio));
    renderer.setSize(w, h);
    cam.aspect = w / h;
    span = tv
      ? Math.max(9.9, 16.5 / cam.aspect)
      : Math.max(10.7, (14 / cam.aspect) * 0.62);
    if (!tv) {
      const scale = Math.max(
        0.67,
        Math.min(1.54, (span * (w < 680 ? Math.min(70, w / 5.55) : 73)) / h),
      );
      const offset = ((Math.min(w * 0.92, 548) / 2 + 145) * span) / h;
      set.board.scale.set(scale, scale, 1);
      set.fol.position.x = -offset - 0.55;
      set.pencil.position.x = -offset - 0.7;
      set.stamp.position.x = offset;
      set.padBase.position.x = offset;
    }
    cam.updateProjectionMatrix();
    trigger();
  }
  const overlayScene = new T.Scene();
  overlayScene.environment = scene.environment;
  overlayScene.add(new T.HemisphereLight(0xffffdd, 0xaf8866, 1.7));
  put(overlayScene, new T.DirectionalLight(0xffead1, 2), -3, 5, 7);
  const envelope = group(overlayScene);
  const mail = texture(880, 390, (c, w, h) => {
    c.fillStyle = "#e1b974";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#9d763f";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(w / 2, h * 0.75);
    c.lineTo(w, 0);
    c.moveTo(0, h);
    c.lineTo(w * 0.31, h * 0.43);
    c.moveTo(w, h);
    c.lineTo(w * 0.69, h * 0.43);
    c.stroke();
    letter(c, "학 급 조 사 본 부", 440, 345, 34, "#73411b", "Book");
    grain(c, w, h, 28);
  });
  box(envelope, material(0xffe0a6), 5.9, 2.6, 0.05);
  face(envelope, material(0xffffff, 0.8, 0, mail), 5.9, 2.6, 0, 0, 0.028);
  const flapGroup = group(envelope, 0, 1.3, 0.04);
  const flap = new T.BufferGeometry();
  flap.setAttribute(
    "position",
    new T.Float32BufferAttribute([-2.95, 0, 0, 0, -1.82, 0, 2.95, 0, 0], 3),
  );
  flap.computeVertexNormals();
  const flapMat = material(0xf2d193, 0.88);
  flapMat.side = T.DoubleSide;
  mesh(flapGroup, flap, flapMat);
  function frame(now) {
    if (disposed) return;
    const t = still ? 3 : Math.max(0, (now - time) / 1000),
      p = ease(clamp(t / 0.58));
    const dist = span / (2 * Math.tan((cam.fov * pi) / 360));
    px += (dx - px) * 0.17;
    py += (dy - py) * 0.17;
    cam.position.set(
      (tv ? 0 : px) + 0.55 * (1 - p),
      tv ? -0.38 : -1 + py,
      dist + (1 - p) * 0.61,
    );
    cam.lookAt(0, tv ? span * 0.025 : 0, 0);
    if (tv) set.animate(t);
    else {
      const { stamp, board, page, tab } = set;
      tab.position.y =
        2.63 - ((state.index || 0) / Math.max(1, state.count - 1)) * 5.4;
      board.rotation.z = 0.016 + (1 - p) * 0.04;
      page.rotation.y =
        state.phase === "write" ? -pi * (1 - ease(clamp(t / 0.46))) : 0;
      page.visible = page.rotation.y > -pi / 2;
      const flying = state.phase === "done" && !still && t < 0.88;
      if (flying) {
        if (stamp.parent !== overlayScene) {
          stamp.userData.x = stamp.position.x;
          overlayScene.add(stamp);
          document.body.append(overlay);
        }
        const a =
          t < 0.38 ? ease(clamp(t / 0.38)) : 1 - ease(clamp((t - 0.44) / 0.38));
        const rect = document.querySelector(".ink")?.getBoundingClientRect();
        const yy = rect
          ? (0.5 - (rect.top + rect.height / 2) / innerHeight) * span
          : 0;
        envelope.position.set(
          0,
          yy - 0.25 - 2.2 * (1 - ease(clamp(t / 0.22))),
          0,
        );
        envelope.scale.setScalar(Math.min(1, (cam.aspect * span) / 7.45));
        flapGroup.rotation.x = -pi * (1 - ease(clamp((t - 0.09) / 0.28)));
        envelope.rotation.z = 0.13 * (1 - a);
        overlay.style.opacity = String(1 - ease(clamp((t - 0.56) / 0.26)));
        stamp.position.set(
          stamp.userData.x * (1 - a),
          1.84 * (1 - a) + yy * a,
          0.17 + Math.sin(a * pi) * 1.25,
        );
        stamp.rotation.x = 0.38 * (1 - a);
        stamp.rotation.y = -0.26 * a;
        overlay.width = canvas.width;
        overlay.height = canvas.height;
        renderer.render(overlayScene, cam);
        overlay.getContext("2d").drawImage(canvas, 0, 0);
      } else {
        if (stamp.parent === overlayScene) {
          scene.add(stamp);
          stamp.position.set(stamp.userData.x, 1.84, 0.1);
          overlay.remove();
        }
        stamp.rotation.x = 0.38;
        stamp.rotation.y = -0.18;
        stamp.position.z =
          0.1 + (state.phase === "mark" ? 0.19 * Math.sin(p * pi) : 0);
      }
    }
    renderer.render(scene, cam);
    if (t < 0.9 || Math.abs(px - dx) + Math.abs(py - dy) > 0.002)
      raf = requestAnimationFrame(frame);
    else raf = 0;
  }
  function trigger() {
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function move(e) {
    if (tv || still || e.pointerType !== "mouse") return;
    dx = (e.clientX / innerWidth - 0.5) * 0.62;
    dy = (0.5 - e.clientY / innerHeight) * 0.44;
    trigger();
  }
  addEventListener("resize", size);
  addEventListener("pointermove", move, { passive: true });
  size();
  return {
    update(next, reduce) {
      still = reduce;
      if (tv && next.phase === "board") set.populate(next, state);
      time = performance.now();
      if (!tv && next.phase === "mark") time -= 220;
      state = next;
      trigger();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.remove();
      overlay.remove();
      release(scene);
      release(overlayScene);
      target.dispose();
      key.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
