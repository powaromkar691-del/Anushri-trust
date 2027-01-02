export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Quick at first, then a long soft stop. Same curve as --cnl-ease. */
export const settle = "cubic-bezier(.22, 1, .36, 1)";
