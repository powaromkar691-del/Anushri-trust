export type Ribbon = {
  /** Cuts at viewport x. Returns the point of the cut in viewport px, for the confetti. Later calls do nothing and return the same point. */
  cut(x: number): { x: number; y: number };
  /** Lets go of both outer ends, so the halves drop off the screen. */
  release(): void;
  /** Distance in px from a viewport point to the ribbon's centre line, for opening the scissors as they come near. */
  distance(x: number, y: number): number;
  destroy(): void;
};

/** Draws into a canvas that fills the viewport. `line` gives the ribbon's height on screen as a share of the viewport height (0 to 1). */
export function startRibbon(canvas: HTMLCanvasElement, line: number): Ribbon {
  const g = canvas.getContext("2d")!;
  let point: { x: number; y: number } | null = null, fall = 0, frame = 0, speed = 0;
  const draw = () => {
    const w = (canvas.width = innerWidth), h = (canvas.height = innerHeight), y = h * line - 48, gap = point ? 40 : 0;
    g.fillStyle = "#a81f36";
    if (point) { g.fillRect(0, y + fall, point.x - gap, 96); g.fillRect(point.x + gap, y + fall, w, 96); } else g.fillRect(0, y, w, 96);
    if (speed) fall += speed += 1;
    if (fall < h) frame = requestAnimationFrame(draw);
  };
  draw();
  return {
    cut: (x) => (point ??= { x, y: innerHeight * line }),
    release: () => { speed = 1; },
    distance: (_x, y) => Math.abs(y - innerHeight * line),
    destroy: () => cancelAnimationFrame(frame),
  };
}
