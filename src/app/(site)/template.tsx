import type { ReactNode } from "react";

/** Remounts on every navigation, which replays the short page fade in base.css. */
export default function PageTemplate({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}
