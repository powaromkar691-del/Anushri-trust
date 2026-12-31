import { emblem, mottoOutline, wordmark } from "@/lib/brand-paths";

type EmblemProps = { className?: string; draw?: boolean };

/** The supplied emblem, split into its three parts so each can be animated on its own. */
export function Emblem({ className = "", draw = false }: EmblemProps) {
  const length = draw ? { pathLength: 1 } : {};
  return (
    <svg className={"emblem " + (draw ? "emblem-draw " : "") + className} viewBox="30 36 837 920" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth={emblem.w} strokeMiterlimit={8}>
        <path className="emblem-line" d={emblem.line} {...length} />
        <g className="emblem-child">
          <path d={emblem.cradle} {...length} />
          <circle cx={emblem.ax} cy={emblem.ringY} r={emblem.ringR} {...length} />
        </g>
      </g>
      <circle className="emblem-sun" cx={emblem.ax} cy={emblem.sunY} r={emblem.sunR} />
    </svg>
  );
}

/** Outlines used by every lockup, written into the page once. */
export function BrandSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <symbol id="brand-wordmark" viewBox={wordmark.viewBox}><path d={wordmark.d} fill="currentColor" fillRule="evenodd" /></symbol>
      <symbol id="brand-motto" viewBox={mottoOutline.viewBox}><path d={mottoOutline.d} fill="currentColor" /></symbol>
    </svg>
  );
}

/** The symbol already maps its own origin, so the outer box starts at 0 0. */
const box = (viewBox: string) => "0 0 " + viewBox.split(" ").slice(2).join(" ");

/** Decorative on its own: links that contain it carry the accessible name. */
export function Lockup() {
  return (
    <span className="lockup">
      <Emblem />
      <span className="lockup-text" aria-hidden="true">
        <svg className="wordmark" viewBox={box(wordmark.viewBox)} focusable="false"><use href="#brand-wordmark" /></svg>
        <svg className="lockup-motto" viewBox={box(mottoOutline.viewBox)} focusable="false"><use href="#brand-motto" /></svg>
      </span>
    </span>
  );
}

/** The stacked version from the logo sheet, used in the hanging header mark. */
export function StackedLockup() {
  return (
    <span className="stacked">
      <Emblem />
      <svg className="wordmark" viewBox={box(wordmark.viewBox)} aria-hidden="true" focusable="false"><use href="#brand-wordmark" /></svg>
    </span>
  );
}
