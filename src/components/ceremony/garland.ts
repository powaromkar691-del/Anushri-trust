/* The velvet and the flowers, each painted once into its own canvas. Nothing here runs again while things move. */

const TAU = Math.PI * 2;

/** The same numbers every time, so a repainted garland does not change its flowers. */
function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sheet(width: number, height = width) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(width);
  canvas.height = Math.ceil(height);
  return { canvas, c: canvas.getContext("2d")! };
}

/* Shadow, cloth, lit cloth and the pale sheen velvet has where it turns away. */
const VELVET = [[3, 15, 11], [10, 38, 29], [23, 66, 51], [42, 98, 76], [104, 160, 128]];

/**
 * One half of the curtain, outer edge on the left. Painted at a low size and enlarged by the browser:
 * cloth has no sharp lines, and it keeps the picture light to move.
 */
export function paintVelvet(canvas: HTMLCanvasElement, seed: number) {
  const width = canvas.width = 620, height = canvas.height = 300;
  const c = canvas.getContext("2d")!;
  const image = c.createImageData(width, height);
  const random = dice(seed);
  const a = random() * TAU, b = random() * TAU, d = random() * TAU;
  for (let y = 0; y < height; y++) {
    const v = y / height;
    /* Darker under the garland and at the floor. */
    const fall = 1 - 0.5 * (1 - Math.min(1, v / 0.3)) ** 1.6 - 0.42 * Math.max(0, (v - 0.68) / 0.32) ** 1.5;
    for (let x = 0; x < width; x++) {
      const u = x / width + 0.0035 * Math.sin(v * 5 + x * 0.021 + a) * v;
      const phase = TAU * (13 * u + 0.42 * Math.sin(TAU * 1.3 * u + a) + 0.27 * Math.sin(TAU * 3.1 * u + b) + 0.06 * Math.sin(TAU * 0.5 * v + 9 * u));
      const depth = 0.72 + 0.28 * Math.sin(TAU * 2.2 * u + d);
      const high = Math.sin(phase) + 0.2 * Math.sin(phase * 2 + b + v);
      const slope = Math.cos(phase) * depth;
      const gap = Math.max(0, -high - 0.35) * depth;
      const sheen = Math.max(0, slope - 0.5) ** 2 * 1.15 * Math.max(0, high + 0.55);
      const light = Math.min(1, Math.max(0, (0.43 + 0.17 * high * depth + 0.15 * slope - 0.42 * gap + sheen) * fall + (random() - 0.5) * 0.022)) * 4;
      const i = Math.min(3, Math.floor(light)), part = light - i, at = (y * width + x) * 4;
      for (let k = 0; k < 3; k++) image.data[at + k] = VELVET[i][k] + (VELVET[i + 1][k] - VELVET[i][k]) * part;
      image.data[at + 3] = 255;
    }
  }
  c.putImageData(image, 0, 0);
}

type Tint = [deep: string, petal: string, tip: string];
const ORANGE: Tint[] = [["#a83306", "#ee7a12", "#ffa63a"], ["#b23f05", "#f08a1c", "#ffb650"]];
const YELLOW: Tint[] = [["#c67a04", "#fbb524", "#ffe07a"], ["#cf8606", "#ffc23d", "#ffe994"]];

/** A marigold from above: eight rings of small ruffled petals, each ring smaller and a little darker in the folds. */
function marigold(size: number, [deep, petal, tip]: Tint, random: () => number) {
  const { canvas, c } = sheet(size * 1.3);
  const middle = canvas.width / 2, radius = size / 2;
  c.translate(middle, middle);
  const rings = 8;
  for (let ring = 0; ring < rings; ring++) {
    const out = radius * (1 - ring / (rings + 0.6));
    const count = Math.max(5, Math.round(22 - ring * 2.1));
    const turn = random() * TAU;
    for (let i = 0; i < count; i++) {
      const reach = out * (0.9 + random() * 0.14), wide = (out * TAU / count) * 0.78 + radius * 0.045, long = radius * 0.42;
      c.save();
      c.rotate(turn + (i + (random() - 0.5) * 0.5) * TAU / count);
      const fill = c.createLinearGradient(reach - long, 0, reach, 0);
      fill.addColorStop(0, deep);
      fill.addColorStop(0.55, petal);
      fill.addColorStop(1, random() > 0.35 ? tip : petal);
      c.fillStyle = fill;
      c.beginPath();
      c.moveTo(reach - long, 0);
      c.quadraticCurveTo(reach - long * 0.5, -wide * 0.62, reach - long * 0.1, -wide * 0.5);
      /* Three little waves make the ruffled end. */
      c.quadraticCurveTo(reach + long * 0.1, -wide * 0.36, reach - long * 0.02, -wide * 0.16);
      c.quadraticCurveTo(reach + long * 0.14, 0, reach - long * 0.02, wide * 0.16);
      c.quadraticCurveTo(reach + long * 0.1, wide * 0.36, reach - long * 0.1, wide * 0.5);
      c.quadraticCurveTo(reach - long * 0.5, wide * 0.62, reach - long, 0);
      c.fill();
      c.strokeStyle = deep;
      c.globalAlpha = 0.34;
      c.lineWidth = Math.max(0.5, size * 0.008);
      c.stroke();
      c.restore();
    }
  }
  /* Round it: light from above, shade below. */
  c.globalCompositeOperation = "source-atop";
  const lit = c.createRadialGradient(-radius * 0.25, -radius * 0.4, radius * 0.1, 0, 0, radius * 1.1);
  lit.addColorStop(0, "rgb(255 250 220 / .3)");
  lit.addColorStop(0.5, "rgb(255 220 150 / 0)");
  lit.addColorStop(1, "rgb(90 20 0 / .42)");
  c.fillStyle = lit;
  c.fillRect(-middle, -middle, canvas.width, canvas.width);
  return canvas;
}

function leaf(c: CanvasRenderingContext2D, x: number, y: number, long: number, turn: number, tone: number) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  const wide = long * 0.15;
  const shape = () => {
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(wide * 1.5, long * 0.22, wide * 1.25, long * 0.66, 0, long);
    c.bezierCurveTo(-wide * 1.25, long * 0.66, -wide * 1.5, long * 0.22, 0, 0);
  };
  const fill = c.createLinearGradient(-wide, 0, wide, 0);
  fill.addColorStop(0, `hsl(${98 + tone * 14} 48% ${35 + tone * 7}%)`);
  fill.addColorStop(0.49, `hsl(${100 + tone * 14} 52% ${26 + tone * 5}%)`);
  fill.addColorStop(0.51, `hsl(${92 + tone * 14} 50% ${43 + tone * 7}%)`);
  fill.addColorStop(1, `hsl(${104 + tone * 14} 50% ${27 + tone * 5}%)`);
  shape();
  c.fillStyle = fill;
  c.fill();
  c.clip();
  c.strokeStyle = "rgb(226 236 170 / .5)";
  c.lineWidth = Math.max(0.6, long * 0.012);
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(0, long);
  c.stroke();
  c.globalAlpha = 0.45;
  c.lineWidth *= 0.6;
  c.beginPath();
  for (let i = 1; i < 9; i++) for (const side of [-1, 1]) {
    c.moveTo(0, long * i * 0.1);
    c.lineTo(side * wide * 1.2, long * (i * 0.1 + 0.1));
  }
  c.stroke();
  c.restore();
}

/** A toran: mango leaves and a row of marigolds along the top, scallops below it, and short strands between them. */
export function paintGarland(canvas: HTMLCanvasElement) {
  const width = canvas.clientWidth, height = canvas.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const size = Math.min(54, Math.max(24, window.innerHeight * 0.046));
  const random = dice(7);
  const flowers = [ORANGE, YELLOW].map((tints) => [0, 1, 2, 3].map((i) => marigold(size * scale, tints[i % 2], random)));
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const c = canvas.getContext("2d")!;
  c.scale(scale, scale);

  const put = (x: number, y: number, yellow: boolean, big = 1) => {
    const side = size * big, flower = flowers[yellow ? 1 : 0][Math.floor(random() * 4)], full = side * 1.3;
    const shade = c.createRadialGradient(x, y + side * 0.14, side * 0.3, x, y + side * 0.14, side * 0.66);
    shade.addColorStop(0, "rgb(30 8 0 / .55)");
    shade.addColorStop(1, "rgb(10 10 0 / 0)");
    c.fillStyle = shade;
    c.fillRect(x - side, y - side, side * 2, side * 2);
    c.save();
    c.translate(x, y);
    c.rotate(random() * TAU);
    c.drawImage(flower, -full / 2, -full / 2, full, full);
    c.restore();
  };
  const hang = (draw: () => void, blur: number, drop: number) => {
    c.save();
    c.shadowColor = "rgb(0 10 6 / .6)";
    c.shadowBlur = blur * scale;
    c.shadowOffsetY = drop * scale;
    draw();
    c.restore();
  };

  /* An odd number keeps the middle of the screen, where the lockup is, under the belly of a scallop. */
  const count = Math.max(3, Math.round(width / (size * 18) - 0.5) * 2 + 1), span = width / count;
  const top = size * 0.42, dip = size * 1.95;

  for (let x = -size * 0.2, i = 0; x < width + size; x += size * 0.56, i++)
    hang(() => leaf(c, x, top * 0.6, size * (1.75 + random() * 0.35), (random() - 0.5) * 0.34, random()), 5, 3);

  for (let n = 0; n < count; n++) {
    const steps = Math.ceil(span / (size * 0.56));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, block = Math.min(t, 1 - t);
      put((n + t) * span, top + size * 0.5 + dip * (1 - (2 * t - 1) ** 2), block > 0.3 || (block > 0.1 && block < 0.19), 0.98);
    }
  }
  for (let x = 0, i = 0; x < width + size; x += size * 0.66, i++) put(x, top * 0.72, i % 4 === 3, 0.9);

  for (let n = 0; n <= count; n++) {
    const x = n * span, edge = n === 0 || n === count, length = edge ? 9 : 4;
    for (const turn of [-0.32, 0.32, 0]) hang(() => leaf(c, x, top + size * (0.55 + length * 0.66), size * 1.35, turn, random()), 5, 3);
    for (let i = length; i >= 0; i--) put(x + Math.sin(i * 1.7 + n) * size * 0.03, top + size * (0.5 + i * 0.66), i % 3 === 2, 1 - i * (edge ? 0.03 : 0.055));
  }
}
