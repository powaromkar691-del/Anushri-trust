/** GSAP is fetched after the page is on screen, and not at all with reduced motion. */
type Motion = { gsap: typeof import("gsap").gsap; ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger };

let loaded: Motion | null = null;
let loading: Promise<Motion> | null = null;

const load = () => loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
  gsap.registerPlugin(ScrollTrigger);
  return loaded = { gsap, ScrollTrigger };
}).catch((error) => { loading = null; throw error; });

/** The library if it has already arrived, for motion that is not worth waiting for. */
export const motionNow = () => loaded;

/**
 * Runs `setup` as soon as GSAP is ready and returns the clean-up, so an effect can return it directly.
 * Without GSAP the page stays as the server sent it, which is complete.
 */
export function withMotion(setup: (motion: Motion) => (() => void) | void): () => void {
  let live = true;
  let undo: (() => void) | void;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (calm.matches) {
    /* Nothing is fetched unless the visitor turns motion back on while the page is open. */
    const start = () => { undo = withMotion(setup); };
    calm.addEventListener("change", start, { once: true });
    return () => { calm.removeEventListener("change", start); undo?.(); };
  }
  if (loaded) undo = setup(loaded);
  else load().then((motion) => { if (live) undo = setup(motion); }, () => {});
  return () => { live = false; undo?.(); };
}
