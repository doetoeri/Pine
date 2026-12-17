// A short original ident and stings. The audio clock anchors the accents to each reveal.
export function sting(ctx, kind, start = ctx.currentTime, delays = []) {
  const bus = ctx.createGain();
  bus.gain.value = 0.32;
  bus.connect(ctx.destination);
  function tone(hz, offset, duration, level, end = hz, type = "sine") {
    const osc = ctx.createOscillator(),
      vol = ctx.createGain();
    const t = start + offset;
    osc.type = type;
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(end, t + duration * 0.72);
    vol.gain.setValueAtTime(0.0001, t);
    vol.gain.exponentialRampToValueAtTime(level, t + 0.012);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(vol);
    vol.connect(bus);
    osc.start(t);
    osc.stop(t + duration + 0.01);
  }
  function accent(t, root = 73.42) {
    tone(160, t, 0.6, 0.85, 42);
    tone(root, t, 1.55, 0.62);
    [2, 3, 4, 5, 6, 8].forEach((harmonic, i) => {
      tone(
        root * harmonic,
        t + i * 0.037,
        1.34,
        0.23 / (1 + i * 0.25),
        root * harmonic,
        "triangle",
      );
      tone(root * harmonic * 1.003, t + i * 0.037 + 0.11, 1.42, 0.08);
    });
  }
  function tick(t) {
    tone(1300, t, 0.086, 0.18, 740);
    tone(92, t, 0.29, 0.48, 46);
  }
  if (kind === "title") {
    tone(49, 0, 1.8, 0.42, 110, "triangle");
    [146.83, 220, 293.66, 440, 587.33, 880].forEach((hz, i) =>
      tone(hz, 0.11 * i, 0.74, 0.18),
    );
    accent(0.82);
  } else if (kind === "ranking") {
    delays.forEach((t) => tick(t));
    const last = delays.at(-1) ?? 1;
    tone(52, 0, last + 0.25, 0.53, 126, "triangle");
    accent(last, 98);
  } else if (kind === "round") {
    tick(0);
    tick(0.21);
    accent(0.52, 55);
  } else if (kind === "answer") {
    tick(0);
    tick(0.22);
    accent(0.58, 82.41);
  } else if (kind === "submit") {
    tone(554, 0, 0.22, 0.15);
    tone(830, 0.08, 0.34, 0.2);
  } else {
    tone(246, 0, 0.3, 0.23, 369, "triangle");
    tone(492, 0.105, 0.3, 0.13);
  }
  return bus;
}
