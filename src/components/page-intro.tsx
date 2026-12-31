import type { ReactNode } from "react";

/** Heading block for inner pages; `media` sits beside it on wide screens. */
export default function PageIntro({ title, lead, media, tone = "ivory", children }: { title: string; lead: string; media: ReactNode; tone?: "ivory" | "forest" | "sand"; children?: ReactNode }) {
  return (
    <section className={"intro intro-" + tone}>
      <div className="wrap intro-grid">
        <div className="intro-text">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {children}
        </div>
        <div className="intro-media">{media}</div>
      </div>
    </section>
  );
}
