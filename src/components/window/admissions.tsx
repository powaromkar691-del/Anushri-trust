import { academy, admissions } from "@/lib/site-content";
import { Pill } from "./pill";

/** Courses and the current admission year, as supplied by the Academy. Edit both in site-content.ts. */
export default function Admissions() {
  return (
    <section className="cnl-stats" aria-labelledby="admissions-title">
      <h2 className="cnl-h2" id="admissions-title" data-reveal="">Admissions open {admissions.year}</h2>
      <p className="cnl-sec-text" data-reveal="">{admissions.welcome} {admissions.promise}</p>
      <dl className="cnl-stat-grid is-words is-three">
        {academy.courses.map((course) => (
          <div key={course.title} className="cnl-stat" data-reveal=""><dt lang={"lang" in course ? course.lang : undefined}>{course.title}</dt><dd>{course.text}</dd></div>
        ))}
        <div className="cnl-stat" data-reveal="">
          <dt lang="mr">अधिक माहितीसाठी</dt>
          <dd><a className="text-link" href={academy.links.information} target="_blank" rel="noopener noreferrer">More information about the Academy</a></dd>
        </div>
      </dl>
      <p className="admissions-action" data-reveal=""><Pill label="Ask about admission" talk /></p>
    </section>
  );
}
