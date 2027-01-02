// Adapted from "Confetti", GooseUI by Dmitry (https://21st.dev/@goosen-x/components/gooseui-confetti). MIT License, Copyright (c) 2024 GooseUI.
// Particle physics follow canvas-confetti by Kiril Vatev (catdad/canvas-confetti, MIT). See THIRD_PARTY.md.
// Steps are scaled by real frame time, so the speed is the same on 60 and 120 Hz screens.

export type ConfettiShape = "square" | "circle" | "strip" | "petal";

export type ConfettiOptions = {
  /** Where the burst starts, in CSS pixels on the screen. */
  origin: { x: number; y: number };
  particleCount?: number;
  /** Launch direction in degrees, 90 is straight up. */
  angle?: number;
  /** Cone width in degrees. */
  spread?: number;
  /** Pixels per frame at 60 fps; each piece gets 50 to 150% of it. */
  startVelocity?: number;
  gravity?: number;
  decay?: number;
  drift?: number;
  /** Lifetime in frames, 60 a second. */
  ticks?: number;
  scalar?: number;
  colors: string[];
  shapes?: ConfettiShape[];
  zIndex?: number;
  respectReducedMotion?: boolean;
};

type Particle = {
  x: number; y: number; wobble: number; wobbleSpeed: number; velocity: number; angle2D: number; tiltAngle: number;
  color: string; shape: ConfettiShape; tick: number; totalTicks: number; decay: number; drift: number; gravity: number; scalar: number;
};

const MOST = 700;

/* One canvas for every burst on the page. It hangs on the body, so it outlives the curtain. */
let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let particles: Particle[] = [];
let frame = 0;
let lastTime = 0;

function resize() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function mount(zIndex: number) {
  if (canvas) return;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: String(zIndex) });
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  resize();
  window.addEventListener("resize", resize);
}

export function clearConfetti() {
  cancelAnimationFrame(frame);
  frame = 0;
  window.removeEventListener("resize", resize);
  canvas?.remove();
  canvas = null;
  ctx = null;
  particles = [];
}

/** Moves one piece on by dt frames and draws it. Returns false when it is finished. */
function step(c: CanvasRenderingContext2D, p: Particle, dt: number, h: number) {
  p.x += (Math.cos(p.angle2D) * p.velocity + p.drift) * dt;
  p.y += (Math.sin(p.angle2D) * p.velocity + p.gravity) * dt;
  p.velocity *= p.decay ** dt;
  p.wobble += p.wobbleSpeed * dt;
  p.tiltAngle += 0.1 * dt;
  const progress = p.tick / p.totalTicks;
  p.tick += dt;
  /* Full colour for most of the flight; the original fades from the start. */
  c.globalAlpha = Math.min(1, Math.max(0, 3.2 * (1 - progress)));
  c.fillStyle = p.color;
  c.beginPath();

  if (p.shape === "petal") {
    /* A petal swings from side to side and shows its thin edge as it turns over. */
    p.x += Math.sin(p.wobble * 0.55) * 1.3 * dt;
    const turn = p.wobble * 0.55 + Math.sin(p.wobble * 0.4) * 0.9;
    const flip = 0.3 + 0.7 * Math.abs(Math.cos(p.tiltAngle * 0.42));
    const long = 9 * p.scalar;
    const wide = 5.6 * p.scalar * flip;
    const ax = Math.cos(turn) * long, ay = Math.sin(turn) * long;
    const bx = -Math.sin(turn) * wide, by = Math.cos(turn) * wide;
    c.moveTo(p.x - ax, p.y - ay);
    c.bezierCurveTo(p.x - ax * 0.3 + bx * 1.1, p.y - ay * 0.3 + by * 1.1, p.x + ax * 0.8 + bx * 1.5, p.y + ay * 0.8 + by * 1.5, p.x + ax * 0.86, p.y + ay * 0.86);
    c.bezierCurveTo(p.x + ax * 0.8 - bx * 1.5, p.y + ay * 0.8 - by * 1.5, p.x - ax * 0.3 - bx * 1.1, p.y - ay * 0.3 - by * 1.1, p.x - ax, p.y - ay);
    c.fill();
    return p.tick < p.totalTicks && p.y < h + 30;
  }

  const tiltSin = Math.sin(p.tiltAngle), tiltCos = Math.cos(p.tiltAngle);
  const random = Math.random() + 2;
  const reach = 10 * p.scalar;
  const wobbleX = p.x + reach * Math.cos(p.wobble) * (p.shape === "strip" ? 0.35 : 1);
  const wobbleY = p.y + reach * Math.sin(p.wobble);
  const x1 = p.x + random * tiltCos, y1 = p.y + random * tiltSin;
  const x2 = wobbleX + random * tiltCos, y2 = wobbleY + random * tiltSin;
  if (p.shape === "circle") c.ellipse(p.x, p.y, Math.abs(x2 - x1) * 0.6, Math.abs(y2 - y1) * 0.6, (Math.PI / 10) * p.wobble, 0, 2 * Math.PI);
  else {
    c.moveTo(p.x, p.y);
    c.lineTo(wobbleX, y1);
    c.lineTo(x2, y2);
    c.lineTo(x1, wobbleY);
  }
  c.closePath();
  c.fill();
  return p.tick < p.totalTicks && p.y < h + 100;
}

function loop(time: number) {
  if (!ctx || !canvas) return clearConfetti();
  const c = ctx;
  const dt = lastTime ? Math.min((time - lastTime) / 16.667, 3) : 1;
  lastTime = time;
  c.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((p) => step(c, p, dt, window.innerHeight));
  c.globalAlpha = 1;
  if (!particles.length) return clearConfetti();
  frame = requestAnimationFrame(loop);
}

/** Fires one burst. Safe to call many times. */
export function fireConfetti({ origin, particleCount = 50, angle = 90, spread = 45, startVelocity = 45, gravity = 1, decay = 0.9, drift = 0, ticks = 200, scalar = 1, colors, shapes = ["square", "strip", "circle"], zIndex = 300, respectReducedMotion = true }: ConfettiOptions) {
  if (respectReducedMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const count = Math.min(Math.round(particleCount), MOST - particles.length);
  if (count <= 0) return;
  mount(zIndex);
  const radAngle = (angle * Math.PI) / 180;
  const radSpread = (spread * Math.PI) / 180;
  for (let i = 0; i < count; i++) {
    particles.push({
      ...origin,
      wobble: Math.random() * 10,
      wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
      velocity: startVelocity * 0.5 + Math.random() * startVelocity,
      angle2D: -radAngle + (0.5 * radSpread - Math.random() * radSpread),
      tiltAngle: (Math.random() * 0.5 + 0.25) * Math.PI,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      tick: 0, totalTicks: ticks * (0.85 + Math.random() * 0.3), decay, drift, gravity: gravity * 3, scalar: scalar * (0.8 + Math.random() * 0.4)
    });
  }
  if (!frame) {
    lastTime = 0;
    frame = requestAnimationFrame(loop);
  }
}
