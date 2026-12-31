import type { ReactNode } from "react";
import Image from "next/image";
import { pictures } from "@/lib/site-content";

type VistaProps = { picture: keyof typeof pictures; className?: string; position?: string; priority?: boolean; label?: boolean; children?: ReactNode };

/** A window onto the courtyard at some hour of the day. Cards float inside it. */
export function Vista({ picture, className = "", position, priority = false, label = false, children }: VistaProps) {
  const image = pictures[picture];
  return (
    <div className={"cnl-vista " + className}>
      <div className="cnl-vista-media" data-vista-media="">
        <div className="cnl-vista-drift" data-vista-drift="">
          <Image className="cnl-img" src={image.src} alt={label ? image.alt : ""} fill sizes="(max-width: 1023px) 100vw, 1440px" preload={priority} style={{ objectPosition: position }} />
        </div>
      </div>
      <div className="cnl-vista-shade" aria-hidden="true" />
      {children}
    </div>
  );
}

/** White card inside a window. */
export function AppCard({ title, corner, children }: { title: string; corner?: string; children: ReactNode }) {
  return (
    <div className="cnl-app">
      <div className="cnl-app-head">
        <span className="cnl-orb is-sm" aria-hidden="true" />
        <span className="cnl-app-title">{title}</span>
        {corner ? <span className="cnl-app-step">{corner}</span> : null}
      </div>
      <div className="cnl-app-body">{children}</div>
    </div>
  );
}

export function Lines({ text }: { text: string }) {
  return text.split("\n").map((line) => <span key={line}>{line} </span>);
}

/** Heading whose words brighten as they scroll in. */
export function ScrubHeading({ text, id }: { text: string; id?: string }) {
  return (
    <h2 className="cnl-h2" data-scrub="" id={id}>
      {text.split("\n").map((line) => <span key={line}>{line.split(" ").map((word, index) => <span key={index}><span data-word="">{word}</span> </span>)}</span>)}
    </h2>
  );
}

/** Opening of every page: headline lines rise from a mask, then the window lifts into place. */
export function PageTop({ title, sub, badge, actions, children }: { title: string; sub: string; badge?: ReactNode; actions?: ReactNode; children?: ReactNode }) {
  return (
    <section className="cnl-hero">
      <div className="cnl-hero-copy">
        {badge}
        <h1 className="cnl-title">{title.split("\n").map((line) => <span key={line} className="cnl-line"><span className="cnl-line-in">{line} </span></span>)}</h1>
        <p className="cnl-sub">{sub}</p>
        {actions ? <div className="cnl-hero-cta">{actions}</div> : null}
      </div>
      {children ? <div className="cnl-hero-stage">{children}</div> : null}
    </section>
  );
}
