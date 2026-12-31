import { academy } from "@/lib/site-content";

const looks = ["heavy", "round", "mono", "badge", "serif", "script"];

/** The examinations the Academy gives guidance for, set as wordmarks. These are names, not official logos. */
export default function ExamMarquee() {
  const row = (copy: boolean) => academy.exams.map((exam, index) => <li key={(copy ? "b" : "a") + exam.short} className="cnl-logo" aria-hidden={copy || undefined}><span className={"cnl-wm cnl-wm-" + looks[index % looks.length]}>{exam.short}</span></li>);
  return (
    <section className="cnl-logos" aria-label="Examination guidance">
      <p className="cnl-logos-label" data-reveal="">Guidance at the Academy for competitive and scholarship examinations</p>
      <div className="cnl-marquee" data-reveal=""><ul className="cnl-track">{row(false)}{row(true)}{row(true)}{row(true)}</ul></div>
    </section>
  );
}
