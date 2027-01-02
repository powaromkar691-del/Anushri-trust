import { emblem } from "@/lib/brand-paths";

export type Ribbon = {
  /** Cuts at viewport x. Returns the point of the cut in viewport px, for the confetti. Later calls do nothing and return the same point. */
  cut(x: number): { x: number; y: number };
  /** Where a cut at viewport x would land: beside the bow, never on it. Lets the scissors glide there before they close. */
  aim(x: number): { x: number; y: number };
  /** Lets go of both outer ends, so the halves drop off the screen. */
  release(): void;
  /** Distance in px from a viewport point to the ribbon's centre line, for opening the scissors as they come near. */
  distance(x: number, y: number): number;
  destroy(): void;
};

type Pen = CanvasRenderingContext2D;

const TAU = Math.PI * 2;
/** Most brightness steps baked into the silk; gradients per frame would be too slow. Fewer on sharp screens, to fit old graphics chips. */
const LEVELS = 48, TALLEST = 8000;
/** Length of one repeat of the pattern and the spare pattern on both sides of it, in band heights. */
const REPEAT = 2.5, SPARE = 0.3;
const STEP = 1 / 120, PASSES = 26, GAP = 12;
/** The bow covers this much of the ribbon to each side of its knot, in band heights. */
const BOW = 1.72;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

function sheet(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(width);
  canvas.height = Math.ceil(height);
  return { canvas, pen: canvas.getContext("2d")! };
}

function vertical(g: Pen, height: number, stops: [number, string][]) {
  const fill = g.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) fill.addColorStop(at, color);
  return fill;
}

/** Gold that is lightest in the middle; also for shapes that are turned or moved, where a gradient over the whole band would shift. */
function petals(g: Pen, r: number) {
  const fill = g.createRadialGradient(0, 0, 0, 0, 0, r);
  for (const [at, color] of [[0, "#fff0bd"], [0.35, "#edcb78"], [0.75, "#f5dd9a"], [1, "#d6a94e"]] as const) fill.addColorStop(at, color);
  return fill;
}

function flower(g: Pen, x: number, y: number, r: number) {
  g.save();
  g.translate(x, y);
  g.fillStyle = petals(g, r);
  for (const [count, size, turn] of [[8, 1, 0], [8, 0.62, Math.PI / 8]]) {
    for (let i = 0; i < count; i++) {
      g.save();
      g.rotate((i / count) * TAU + turn);
      g.beginPath();
      g.moveTo(0, -r * 0.16);
      g.bezierCurveTo(r * 0.34 * size, -r * 0.42 * size, r * 0.27 * size, -r * 0.86 * size, 0, -r * size);
      g.bezierCurveTo(-r * 0.27 * size, -r * 0.86 * size, -r * 0.34 * size, -r * 0.42 * size, 0, -r * 0.16);
      g.fill();
      g.globalCompositeOperation = "destination-out";
      g.lineWidth = r * 0.035;
      g.stroke();
      if (size === 1) { g.beginPath(); g.moveTo(0, -r * 0.66); g.lineTo(0, -r * 0.84); g.stroke(); }
      g.restore();
    }
  }
  g.globalCompositeOperation = "destination-out";
  g.beginPath(); g.arc(0, 0, r * 0.23, 0, TAU); g.fill();
  g.globalCompositeOperation = "source-over";
  g.beginPath(); g.arc(0, 0, r * 0.17, 0, TAU); g.fill();
  g.restore();
}

/** The Trust's emblem as a small woven medallion. */
function medallion(g: Pen, x: number, y: number, r: number) {
  g.save();
  g.translate(x, y);
  g.fillStyle = g.strokeStyle = petals(g, r);
  g.lineWidth = r * 0.085;
  g.beginPath(); g.arc(0, 0, r * 0.955, 0, TAU); g.stroke();
  for (let i = 0; i < 28; i++) {
    g.beginPath(); g.arc(Math.cos((i / 28) * TAU) * r * 0.85, Math.sin((i / 28) * TAU) * r * 0.85, r * 0.035, 0, TAU); g.fill();
  }
  const k = (r * 1.24) / 920;
  g.scale(k, k);
  g.fillStyle = g.strokeStyle = "#f5dd9a";
  g.translate(-emblem.ax, -484);
  g.lineWidth = emblem.w * 1.9;
  g.stroke(new Path2D(emblem.line));
  g.stroke(new Path2D(emblem.cradle));
  g.beginPath(); g.arc(emblem.ax, emblem.ringY, emblem.ringR, 0, TAU); g.stroke();
  g.beginPath(); g.arc(emblem.ax, emblem.sunY, emblem.sunR, 0, TAU); g.fill();
  g.restore();
}

/** Everything woven in gold over one repeat, in device pixels. The reverse of the cloth shows only the borders. */
function zari(h: number, p: number, back: boolean) {
  const { canvas, pen: g } = sheet(p, h);
  g.fillStyle = g.strokeStyle = vertical(g, h, [[0, "#b8862f"], [0.1, "#f5dd9a"], [0.2, "#d3a548"], [0.36, "#f5dd9a"], [0.52, "#e6c06a"], [0.7, "#d6a94e"], [0.84, "#f5dd9a"], [1, "#b8862f"]]);
  const temples = Math.round(p / (h * 0.104)), t = p / temples;
  for (const side of [0, 1]) {
    g.save();
    if (side) { g.translate(0, h); g.scale(1, -1); }
    g.fillRect(0, h * 0.03, p, h * 0.034);
    g.fillRect(0, h * 0.082, p, h * (back ? 0.012 : 0.03));
    for (let i = 0; i < temples && !back; i++) {
      g.beginPath();
      g.moveTo(i * t + t * 0.06, h * 0.108); g.lineTo(i * t + t * 0.94, h * 0.108); g.lineTo(i * t + t / 2, h * 0.196);
      g.fill();
      g.beginPath(); g.arc(i * t + t / 2, h * 0.214, h * 0.0095, 0, TAU); g.fill();
    }
    g.restore();
  }
  if (!back) {
    flower(g, p * 0.25, h / 2, h * 0.255);
    medallion(g, p * 0.75, h / 2, h * 0.262);
    for (const x of [0, p / 2, p]) {
      for (const [dy, r] of [[0, 0.046], [-0.13, 0.02], [0.13, 0.02]]) {
        g.beginPath();
        g.moveTo(x, h * (0.5 + dy - r * 1.35)); g.lineTo(x + h * r, h * (0.5 + dy)); g.lineTo(x, h * (0.5 + dy + r * 1.35)); g.lineTo(x - h * r, h * (0.5 + dy));
        g.fill();
      }
    }
  }
  // Fine slanting threads keep the gold from looking like flat paint.
  g.globalCompositeOperation = "source-atop";
  g.strokeStyle = "rgb(96 58 8 / .24)";
  g.lineWidth = Math.max(0.6, h * 0.007);
  g.beginPath();
  for (let x = -h; x < p; x += h * 0.021) { g.moveTo(x, h); g.lineTo(x + h * 0.45, 0); }
  g.stroke();
  return canvas;
}

type Silk = { canvas: HTMLCanvasElement; levels: number; h: number; row: number; lead: number; side: number; scale: number };

/** One repeat of the ribbon in every brightness: the face on the left, the reverse on the right. */
function weave(height: number, scale: number): Silk {
  const h = height * scale, p = Math.round(h * REPEAT), lead = Math.ceil(h * SPARE), side = p + lead * 2 + 4, row = Math.ceil(h) + 4, levels = Math.min(LEVELS, Math.floor(TALLEST / row));
  const { canvas, pen: g } = sheet(side * 2, row * levels);
  for (const back of [false, true]) {
    const { canvas: cloth, pen: c } = sheet(p + lead * 2, h);
    c.fillStyle = back
      ? vertical(c, h, [[0, "#5c0e1b"], [0.2, "#7d1426"], [0.5, "#8a1a2d"], [0.8, "#7d1426"], [1, "#580d1a"]])
      : vertical(c, h, [[0, "#6a1020"], [0.16, "#8a182b"], [0.42, "#a81f36"], [0.6, "#a31e34"], [0.86, "#83162a"], [1, "#640f1e"]]);
    c.fillRect(0, 0, p + lead * 2, h);
    for (let y = 0; y < h; y += Math.max(1, scale)) {
      c.fillStyle = Math.random() < 0.5 ? `rgb(255 190 180 / ${Math.random() * 0.07})` : `rgb(30 0 8 / ${Math.random() * 0.12})`;
      c.fillRect(0, y, p + lead * 2, Math.max(1, scale));
    }
    const gold = zari(h, p, back);
    c.shadowColor = "rgb(38 2 10 / .75)"; c.shadowBlur = h * 0.018; c.shadowOffsetY = h * 0.01;
    c.globalAlpha = back ? 0.6 : 1;
    for (const x of [lead - p, lead, lead + p]) c.drawImage(gold, x, 0);
    for (let level = 0; level < levels; level++) {
      const x = back ? side : 0, y = level * row, v = (level / (levels - 1)) * 2 - 1;
      g.globalCompositeOperation = "source-over";
      g.drawImage(cloth, x, y);
      if (v < 0) {
        g.globalCompositeOperation = "multiply";
        g.fillStyle = `rgb(${255 + 190 * v} ${255 + 212 * v} ${255 + 200 * v})`;
        g.fillRect(x, y, p + lead * 2, cloth.height);
      } else {
        // Satin throws the light back along the middle of the band more than at its edges.
        g.save();
        g.translate(x, y);
        g.globalCompositeOperation = "screen";
        g.fillStyle = vertical(g, h, [[0, `rgb(255 120 110 / ${v * 0.16})`], [0.3, `rgb(255 150 140 / ${v * 0.44})`], [0.55, `rgb(255 168 156 / ${v * 0.5})`], [1, `rgb(255 120 110 / ${v * 0.14})`]]);
        g.fillRect(0, 0, p + lead * 2, cloth.height);
        g.restore();
      }
    }
  }
  return { canvas, levels, h, row, lead, side, scale };
}

/**
 * Lays one thin slice of ribbon from (x0, y0) to (x1, y1). (wx, wy) runs from the centre line to the lower edge, `length` is the
 * cloth used and `over` how far the slice reaches under its neighbours, which hides the gap on the outside of a bend.
 */
function slice(g: Pen, silk: Silk, dpr: number, x0: number, y0: number, x1: number, y1: number, wx: number, wy: number, at: number, length: number, before: number, after: number, light: number, back: boolean) {
  const k = silk.scale, repeat = silk.side - silk.lead * 2 - 4, level = Math.round((clamp(light, -1, 1) + 1) / 2 * (silk.levels - 1));
  let u = (at * k) % repeat;
  if (u < 0) u += repeat;
  const dx = (x1 - x0) / length, dy = (y1 - y0) / length, half = silk.h / k / 2;
  g.setTransform(dx * dpr, dy * dpr, (wx / half) * dpr, (wy / half) * dpr, x0 * dpr, y0 * dpr);
  g.drawImage(silk.canvas, (back ? silk.side : 0) + silk.lead + u - before * k, level * silk.row, (length + before + after) * k, silk.h, -before, -half, length + before + after, half * 2);
}

type Curve = (u: number) => { x: number; y: number; z: number; wx: number; wy: number; wz: number };

/** How far the bow is seen from above: what lies further back shows higher up. */
const TIP = 0.36;

/** Draws a strip of the same silk along a curve in space. Used once, to paint the bow; `face` is the side of the cloth that looks forward. */
function strip(g: Pen, silk: Silk, x: number, y: number, curve: Curve, face: number, start: number) {
  const n = 420, h = silk.h;
  let at = start * h, p = curve(0);
  for (let i = 1; i <= n; i++) {
    const q = curve(i / n), m = curve((i - 0.5) / n), tx = q.x - p.x, ty = q.y - p.y, tz = q.z - p.z;
    let nx = (ty * m.wz - tz * m.wy) * face, ny = (tz * m.wx - tx * m.wz) * face, nz = (tx * m.wy - ty * m.wx) * face;
    const size = Math.hypot(nx, ny, nz) || 1, back = nz + ny * TIP < 0;
    nx /= back ? -size : size; ny /= back ? -size : size; nz /= back ? -size : size;
    const glow = nx * -0.4 + ny * -0.52 + nz * 0.75, length = Math.hypot(tx, ty, tz) * h;
    const light = (glow - 0.68) * 2.5 + Math.max(0, glow) ** 16 * 0.55 - (back ? 0.55 : 0);
    slice(g, silk, 1, x + p.x * h, y + (p.y + p.z * TIP) * h, x + q.x * h, y + (q.y + q.z * TIP) * h, m.wx * h, (m.wy + m.wz * TIP) * h, at, length, i > 1 ? 1.5 : 0, i < n ? 1.5 : 0, light, back);
    at += length; p = q;
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
}

/** Gathers in the cloth that run out from the knot and fade. `places` lie across the strip, from -1 to 1. */
function pleats(g: Pen, h: number, x: number, y: number, curve: Curve, from: number, to: number, places: number[]) {
  for (const v of places) {
    for (const [shift, color, strength] of [[0, "#2a0209", 0.62], [0.05, "#ffb4a6", 0.3]] as const) {
      g.strokeStyle = color;
      for (let i = 0; i < 48; i++) {
        const a = curve(from + ((to - from) * i) / 48), b = curve(from + ((to - from) * (i + 1)) / 48), left = 1 - i / 48;
        g.globalAlpha = strength * left * left;
        g.lineWidth = h * (0.012 + 0.03 * left);
        g.beginPath();
        g.moveTo(x + (a.x + a.wx * (v + shift)) * h, y + (a.y + a.z * TIP + a.wy * (v + shift)) * h);
        g.lineTo(x + (b.x + b.wx * (v + shift)) * h, y + (b.y + b.z * TIP + b.wy * (v + shift)) * h);
        g.stroke();
      }
    }
  }
  g.globalAlpha = 1;
}

type Sprite = { canvas: HTMLCanvasElement; x: number; y: number };

const smooth = (u: number) => { const t = clamp(u, 0, 1); return t * t * (3 - 2 * t); };

/** One loop of the bow, from behind the knot out to the side and back in front of it. */
const loop = (side: number): Curve => (u) => {
  const s = Math.sin(Math.PI * u), x = 1.66 * s, z = -0.4 * Math.sin(TAU * u) * (0.6 + 0.4 * s), w = 0.5 * (0.3 + 0.8 * smooth(s * 1.05)), flare = 0.1 * s;
  const cos = Math.cos(0.27), sin = Math.sin(0.27), y = 0.16 * s * s;
  return { x: side * (x * cos + y * sin), y: y * cos - x * sin, z, wx: side * (w * sin - flare * cos), wy: w * cos + flare * sin, wz: 0 };
};

const tail = (side: number): Curve => (u) => {
  const lean = 0.3 + 0.22 * Math.cos(u * 4.2 + side), w = 0.5 * (0.34 + 0.5 * smooth(u * 2.6)), turn = 0.55 * Math.sin(u * 5.4 + side * 0.8);
  return {
    x: side * (0.04 + 0.66 * u + 0.09 * Math.sin(u * 5.2)), y: 0.08 + (side > 0 ? 1.72 : 1.5) * u, z: 0.14 * Math.sin(u * 6.5 + side),
    wx: w * Math.cos(lean) * Math.cos(turn), wy: -side * w * Math.sin(lean) * Math.cos(turn), wz: w * Math.sin(turn),
  };
};

const knot: Curve = (u) => {
  const a = (u - 0.5) * 2.6, w = 0.23 + 0.035 * Math.abs(Math.sin(a));
  return { x: 0, y: 0.31 * Math.sin(a) - 0.12, z: 0.3 * Math.cos(a) + 0.02, wx: w, wy: 0, wz: 0 };
};

/** The bow in two layers, so the tails can swing behind the loops. */
function tie(silk: Silk, height: number): { loops: Sprite; tails: Sprite } {
  const h = silk.h, own = { ...silk, scale: 1 };
  const layer = (x: number, y: number, width: number, tall: number, paint: (g: Pen) => void): Sprite => {
    const raw = sheet(width * h, tall * h), out = sheet(width * h, tall * h);
    paint(raw.pen);
    out.pen.shadowColor = "rgb(16 2 5 / .6)"; out.pen.shadowBlur = h * 0.13; out.pen.shadowOffsetY = h * 0.08;
    out.pen.drawImage(raw.canvas, 0, 0);
    return { canvas: out.canvas, x: -x * height, y: -y * height };
  };
  return {
    tails: layer(1.5, 0.3, 3, 2.6, (g) => {
      for (const side of [-1, 1]) {
        const curve = tail(side), end = curve(1), notch = curve(0.84), x = 1.5 * h, y = 0.3 * h;
        strip(g, own, x, y, curve, -1, side > 0 ? 0.3 : 1.4);
        pleats(g, h, x, y, curve, 0.02, 0.6, [-0.35, 0.3]);
        g.globalCompositeOperation = "destination-out";
        g.beginPath();
        g.moveTo(x + (end.x - end.wx * 1.02) * h, y + (end.y - end.wy * 1.02 + end.z * TIP) * h);
        g.lineTo(x + notch.x * h, y + (notch.y + notch.z * TIP) * h);
        g.lineTo(x + (end.x + end.wx * 1.06) * h, y + (end.y + end.wy * 1.06 + end.z * TIP) * h);
        g.lineTo(x + (end.x + 0.9) * h, y + (end.y + 0.6) * h);
        g.lineTo(x + (end.x - 0.9) * h, y + (end.y + 0.6) * h);
        g.fill();
        g.globalCompositeOperation = "source-over";
      }
    }),
    loops: layer(2.1, 1.4, 4.2, 2.7, (g) => {
      const x = 2.1 * h, y = 1.4 * h;
      for (const side of [-1, 1]) {
        strip(g, own, x, y, loop(side), -side, side > 0 ? 0.2 : 0.9);
        pleats(g, h, x, y, loop(side), 0.97, 0.6, [-0.62, -0.2, 0.22, 0.6]);
      }
      // The cloth sinks into shade where it runs under the knot.
      const deep = g.createRadialGradient(x, y, h * 0.1, x, y, h * 0.85);
      deep.addColorStop(0, "rgb(24 0 6 / .78)"); deep.addColorStop(0.45, "rgb(24 0 6 / .34)"); deep.addColorStop(1, "rgb(24 0 6 / 0)");
      g.globalCompositeOperation = "source-atop";
      g.fillStyle = deep;
      g.fillRect(0, 0, 4.2 * h, 2.7 * h);
      g.globalCompositeOperation = "source-over";
      g.shadowColor = "rgb(16 2 5 / .7)"; g.shadowBlur = h * 0.1;
      const cover = sheet(4.2 * h, 2.7 * h);
      strip(cover.pen, own, x, y, knot, -1, 0.4);
      pleats(cover.pen, h, x, y, knot, 0.1, 0.8, [-0.45, 0.35]);
      pleats(cover.pen, h, x, y, knot, 1, 0.3, [-0.1, 0.6]);
      g.drawImage(cover.canvas, 0, 0);
    }),
  };
}

/** Draws into a canvas that fills the viewport. `line` gives the ribbon's height on screen as a share of the viewport height (0 to 1). */
export function startRibbon(canvas: HTMLCanvasElement, line: number): Ribbon {
  const g = canvas.getContext("2d")!;
  /** The shadow is drawn small and stretched, which softens it for nothing. */
  const shade = sheet(1, 1), SMALL = 9;
  let w = 0, vh = 0, h = 0, dpr = 1, n = 0, middle = 0, gap = GAP, unit = 1;
  let silk!: Silk, bow!: { loops: Sprite; tails: Sprite };
  // Places, last places, turn of the cloth, last turn, looseness, cloth position, rest lengths; then what is drawn this frame.
  let X!: Float64Array, Y!: Float64Array, OX!: Float64Array, OY!: Float64Array, A!: Float64Array, OA!: Float64Array, free!: Float64Array, M!: Float64Array, L!: Float64Array;
  let PX!: Float64Array, PY!: Float64Array, PA!: Float64Array;
  /** First and last node of each piece. */
  let pieces: [number, number][] = [];
  let point: { x: number; y: number } | null = null, loose = false, gone = false;
  let frame = 0, last = 0, clock = 0, shine = 0, rest = 0, since = 0, swing = 0, swinging = 0, still = 0;

  const wave = (x: number, t: number) => {
    const u = x / w, c = Math.abs(u - 0.5) * 2, held = Math.sin(Math.PI * clamp(u, 0, 1)), sag = Math.min(w * 0.022, vh * 0.05);
    return vh * line + sag * (0.45 - c * c) + sag * 0.5 * Math.exp(-c * 7) + held * unit * (4.2 * Math.sin(x / (h * 2.9) - t * 0.95) + 2.6 * Math.sin(x / (h * 1.7) + t * 0.7 + 1));
  };
  const twist = (x: number, t: number) => 0.3 * Math.sin(x / (h * 1.25) - t * 0.8) + 0.16 * Math.sin(x / (h * 0.62) + t * 0.5 + 2);

  const layout = () => {
    const before = w, tall = canvas.clientHeight || innerHeight, ratio = Math.min(2, devicePixelRatio || 1);
    w = canvas.clientWidth || innerWidth;
    const height = Math.round(clamp(tall * 0.107, 72, 120));
    if (height !== h || ratio !== dpr || !silk) { silk = weave(height, ratio); bow = tie(silk, height); }
    vh = tall; h = height; dpr = ratio; unit = h / 96;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(vh * dpr);
    shade.canvas.width = Math.ceil(w / SMALL); shade.canvas.height = Math.ceil(vh / SMALL);
    if (point || loose) {
      // Once cut, only the right-hand side moves with the window.
      const [from, to] = pieces[pieces.length - 1];
      for (let i = from; i <= to; i++) { X[i] += w - before; OX[i] += w - before; }
    } else {
      n = Math.round((w + h) / GAP / 2) * 2 + 1; middle = (n - 1) / 2; gap = (w + h) / (n - 1);
      X = new Float64Array(n + 1); Y = X.slice(); OX = X.slice(); OY = X.slice(); A = X.slice(); OA = X.slice(); free = X.slice(); M = X.slice(); L = X.slice(); PX = X.slice(); PY = X.slice(); PA = X.slice();
      pieces = [[0, n - 1]];
      for (let i = 0; i < n; i++) M[i] = (i - middle) * gap;
    }
    run();
  };

  const run = () => {
    still = 0;
    if (!frame && !gone) { last = 0; frame = requestAnimationFrame(tick); }
  };

  /** Hands the waving ribbon over to the physics with the speed it had. */
  const wake = () => {
    for (let i = 0; i < n; i++) {
      X[i] = OX[i] = M[i] + w / 2;
      Y[i] = wave(X[i], clock); OY[i] = wave(X[i], clock - STEP);
      A[i] = twist(X[i], clock); OA[i] = twist(X[i], clock - STEP);
      free[i] = X[i] < h * -0.12 || X[i] > w + h * 0.12 ? 0 : i === middle ? 0.3 : 1;
    }
    for (let i = 0; i < n - 1; i++) L[i] = Math.hypot(X[i + 1] - X[i], Y[i + 1] - Y[i]);
  };

  /** Keeps nodes i and j at `length`, or only at least that far apart when `least` is set. */
  const hold = (i: number, j: number, length: number, least: boolean, strength: number) => {
    const dx = X[j] - X[i], dy = Y[j] - Y[i], now = Math.sqrt(dx * dx + dy * dy) || 1e-6, sum = free[i] + free[j];
    if (!sum || (least && now >= length)) return;
    const k = ((now - length) / now / sum) * strength;
    X[i] += dx * k * free[i]; Y[i] += dy * k * free[i];
    X[j] -= dx * k * free[j]; Y[j] -= dy * k * free[j];
  };

  // The band may not bend tighter than this, or its inner edge would fold over itself.
  const chord = (count: number) => { const r = h * 0.72; return 2 * r * Math.sin(Math.min(1.5, (count * gap) / 2 / r)); };

  const step = () => {
    const pull = 2300 * unit * STEP * STEP, slow = 1 - (loose ? 0.25 : 0.55 + Math.min(1.6, since * 0.9)) * STEP, c2 = chord(2), c4 = chord(4), c8 = chord(8);
    const speed = (620 * unit * STEP) / gap, carry = Math.min(0.9, speed * speed), inset = h * 0.62, below = vh * line + h * 0.6;
    since += STEP;
    for (const [from, to] of pieces) {
      // Each node takes over some of its neighbours' speed and place, as cloth does; without it the band crumples into a zigzag.
      let bx = X[from], by = Y[from], bu = bx - OX[from], bv = by - OY[from];
      for (let i = from; i <= to; i++) {
        const x = X[i], y = Y[i], u = x - OX[i], v = y - OY[i], j = i < to ? i + 1 : i, inner = i > from && i < to ? 0.12 : 0;
        const ax = X[j], ay = Y[j], au = ax - OX[j], av = ay - OY[j];
        OX[i] = x; OY[i] = y;
        if (free[i]) {
          X[i] = x + (u + (bu + au - 2 * u) * 0.24) * slow + (bx + ax - 2 * x) * inner;
          Y[i] = y + (v + (bv + av - 2 * v) * 0.24) * slow + (by + ay - 2 * y) * inner + pull;
        }
        bx = x; by = y; bu = u; bv = v;
      }
      for (let pass = 0; pass < PASSES; pass++) {
        if (pass % 2) for (let i = to - 1; i >= from; i--) hold(i, i + 1, L[i], false, 1);
        else for (let i = from; i < to; i++) hold(i, i + 1, L[i], false, 1);
        if (pass % 3) continue;
        for (let i = from; i <= to - 2; i++) hold(i, i + 2, c2, true, 0.7);
        for (let i = from; i <= to - 4; i++) hold(i, i + 4, c4, true, 0.6);
        for (let i = from; i <= to - 8; i++) hold(i, i + 8, c8, true, 0.4);
      }
      // Keeps the hanging halves in sight instead of swinging out past the edge.
      if (!loose) for (let i = from; i <= to; i++) {
        if (!free[i] || Y[i] < below) continue;
        const out = from ? w - inset - X[i] : inset - X[i];
        if (from ? out < 0 : out > 0) X[i] += out * 0.02;
      }
      // The cloth turns about its own length: a damped wave that runs in from the loose end and stops at the bow.
      let left = A[from];
      for (let i = from; i <= to; i++) {
        const here = A[i], right = i < to ? A[i + 1] : here, v = (here - OA[i]) * (1 - 1.5 * STEP);
        OA[i] = here;
        if (free[i] && Math.abs(M[i]) > h) A[i] = here + v + (left + right - 2 * here) * carry - Math.sin(here) * 9 * STEP * STEP;
        left = here;
      }
    }
  };

  const light = (a: number, slope: number, at: number) => {
    const q = at / h, s = Math.sin(1.9 * a + 1.5 * slope + 0.7 * Math.sin(q * 0.8 - shine * 0.55) - 0.25) * 0.62 + 0.3 * Math.sin(q * 1.9 + shine * 0.45 + a) + 0.16 * Math.sin(q * 4.3 - shine * 0.3);
    return s > 0 ? s * s * 1.15 : s * 0.72;
  };

  const band = (from: number, to: number) => {
    let sx = PX[from + 1] - PX[from], sy = PY[from + 1] - PY[from], size = Math.sqrt(sx * sx + sy * sy) || 1;
    sx /= size; sy /= size;
    let lit = light(PA[from], Math.atan2(sy, sx), M[from]);
    for (let i = from; i < to; i++) {
      const x0 = PX[i], y0 = PY[i], x1 = PX[i + 1], y1 = PY[i + 1], end = i + 2 <= to ? i + 2 : to;
      const length = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1;
      let ex = PX[end] - x0, ey = PY[end] - y0;
      size = Math.sqrt(ex * ex + ey * ey) || 1; ex /= size; ey /= size;
      const bend = Math.abs(sx * ey - sy * ex), a0 = PA[i], a1 = PA[i + 1], next = light(a1, Math.atan2(ey, ex), M[i + 1]);
      // As many slices as it takes to keep steps in the edge under a pixel and steps in the light out of sight.
      const parts = clamp(Math.ceil(Math.max(((bend + Math.abs(Math.cos(a1) - Math.cos(a0))) * h) / 1.6, (Math.abs(next - lit) * silk.levels) / 2.4)), 1, 10), over = (bend / parts) * h * 0.5 + 0.8, cloth = (M[i + 1] - M[i]) / parts;
      // What hangs below the screen costs nothing.
      const seen = Math.min(y0, y1) < vh + h;
      let qx = x0, qy = y0;
      for (let j = 1; seen && j <= parts; j++) {
        const u = j / parts, v = 1 - u, mid = u - 0.5 / parts;
        // Hermite curve through the nodes, so the edge stays round between them.
        const nx = j === parts ? x1 : x0 * (1 + 2 * u) * v * v + x1 * u * u * (3 - 2 * u) + length * (sx * u * v * v - ex * u * u * v);
        const ny = j === parts ? y1 : y0 * (1 + 2 * u) * v * v + y1 * u * u * (3 - 2 * u) + length * (sy * u * v * v - ey * u * u * v);
        let dx = sx + (ex - sx) * mid, dy = sy + (ey - sy) * mid;
        const d = Math.sqrt(dx * dx + dy * dy) || 1, a = a0 + (a1 - a0) * mid, c = Math.cos(a), at = M[i] + cloth * (j - 1);
        dx /= d; dy /= d;
        const wide = (c < 0 ? -1 : 1) * Math.max(0.05, Math.abs(c)) * h * 0.5;
        slice(g, silk, dpr, qx, qy, nx, ny, -dy * wide, dx * wide, at, cloth, i === from && j === 1 ? 0 : over, i === to - 1 && j === parts ? 0 : over, lit + (next - lit) * mid, c < 0);
        qx = nx; qy = ny;
      }
      sx = ex; sy = ey; lit = next;
    }
  };

  const shadow = () => {
    const s = shade.pen, k = 1 / SMALL;
    s.setTransform(1, 0, 0, 1, 0, 0);
    s.clearRect(0, 0, shade.canvas.width, shade.canvas.height);
    s.setTransform(k, 0, 0, k, 0, 0);
    // Short strokes that overlap, so the shadow narrows where the cloth stands on edge.
    let top = Infinity, low = -Infinity;
    for (const [from, to] of pieces) for (let i = from; i < to; i += 2) {
      top = Math.min(top, PY[i]); low = Math.max(low, PY[i]);
      s.lineWidth = h * (0.1 + 0.86 * Math.abs(Math.cos(PA[i])));
      s.beginPath();
      s.moveTo(PX[i], PY[i]);
      for (let j = i + 1; j <= Math.min(to, i + 3); j++) s.lineTo(PX[j], PY[j]);
      s.stroke();
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const first = Math.max(0, Math.floor((top - h) * k)), rows = Math.min(shade.canvas.height, Math.ceil((low + h) * k)) - first;
    if (rows <= 0) return;
    g.globalAlpha = 0.34;
    g.drawImage(shade.canvas, 0, first, shade.canvas.width, rows, h * 0.05, first * SMALL + h * 0.16, shade.canvas.width * SMALL, rows * SMALL);
    g.globalAlpha = 1;
  };

  const place = (sprite: Sprite, x: number, y: number, turn: number) => {
    const c = Math.cos(turn) * dpr, s = Math.sin(turn) * dpr;
    g.setTransform(c, s, -s, c, x * dpr, y * dpr);
    g.drawImage(sprite.canvas, sprite.x, sprite.y, sprite.canvas.width / dpr, sprite.canvas.height / dpr);
  };

  const draw = (dt: number) => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    shadow();
    for (const [from, to] of pieces) band(from, to);
    // The node with the bow has moved up by one when the cut is to its left.
    const at = pieces.length > 1 && pieces[0][1] < middle ? middle + 1 : middle, turn = Math.atan2(PY[at + 1] - PY[at - 1], PX[at + 1] - PX[at - 1]);
    // The tails lag behind the moving bow like a pendulum.
    const want = point ? clamp((X[at] - OX[at]) * 0.06, -0.7, 0.7) : Math.sin(clock * 0.9) * 0.025;
    swinging += ((want - swing) * 42 - swinging * 5) * dt; swing += swinging * dt;
    if (PY[at] < vh + h * 3) { place(bow.tails, PX[at], PY[at], swing + turn * 0.35); place(bow.loops, PX[at], PY[at], turn); }
  };

  function tick(now: number) {
    const dt = last ? clamp((now - last) / 1000, 0, 0.05) : 1 / 60;
    last = now; clock += dt;
    shine += dt * (point ? Math.exp(-since * 0.5) : 1);
    if (!point && !loose) {
      for (let i = 0; i < n; i++) { const x = (PX[i] = M[i] + w / 2); PY[i] = wave(x, clock); PA[i] = twist(x, clock); }
    } else {
      for (rest += dt; rest >= STEP; rest -= STEP) step();
      const k = rest / STEP;
      let fastest = 0, top = Infinity;
      for (const [from, to] of pieces) for (let i = from; i <= to; i++) {
        const dx = X[i] - OX[i], dy = Y[i] - OY[i], da = A[i] - OA[i];
        PX[i] = OX[i] + dx * k; PY[i] = OY[i] + dy * k; PA[i] = OA[i] + da * k;
        fastest = Math.max(fastest, Math.abs(dx), Math.abs(dy), Math.abs(da) * h);
        top = Math.min(top, Y[i]);
      }
      gone = loose && top > vh + h * 2;
      still = fastest < 0.02 ? still + 1 : 0;
    }
    draw(dt);
    if (gone) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); }
    frame = gone || still > 30 ? 0 : requestAnimationFrame(tick);
  }

  /** The node for a cut at x: beside the bow, and not so close to the screen's edge that nothing would be left to fall. */
  const nearest = (x: number) => {
    const from = x - w / 2, side = from < 0 ? -1 : 1;
    return clamp(Math.round((side * clamp(Math.abs(from), h * BOW, w / 2 - h * 1.2)) / gap) + middle, 1, n - 2);
  };
  const aim = (x: number) => { const at = M[nearest(x)] + w / 2; return point ?? { x: at, y: wave(at, clock) }; };

  layout();
  addEventListener("resize", layout);

  return {
    aim,
    cut(x) {
      if (point || loose) return point ?? aim(x);
      const k = nearest(x);
      wake();
      point = { x: X[k], y: Y[k] };
      for (const list of [X, Y, OX, OY, A, OA, free, M, L]) list.copyWithin(k + 1, k, n);
      pieces = [[0, k], [k + 1, n]];
      // The tension that was in the silk throws both ends back and up, and turns them over.
      for (const [from, to] of pieces) for (let i = from; i <= to; i++) {
        const side = from ? 1 : -1, f = Math.exp(-Math.abs(M[i] - M[k]) / (h * 1.5));
        if (!free[i]) continue;
        OX[i] -= side * 620 * unit * f * STEP; OY[i] += 520 * unit * f * STEP;
        if (M[i] * M[k] > 0 && Math.abs(M[i]) > h) OA[i] -= side * 17 * Math.sqrt(f) * STEP;
      }
      return point;
    },
    release() {
      if (loose) return;
      if (!point) wake();
      loose = true;
      free.fill(1);
      run();
    },
    distance(x, y) {
      let best = Infinity;
      for (const [from, to] of pieces) for (let i = from; i <= to; i++) best = Math.min(best, (PX[i] - x) ** 2 + (PY[i] - y) ** 2);
      return Math.sqrt(best);
    },
    destroy() {
      cancelAnimationFrame(frame);
      removeEventListener("resize", layout);
      gone = true; frame = 0;
    },
  };
}
