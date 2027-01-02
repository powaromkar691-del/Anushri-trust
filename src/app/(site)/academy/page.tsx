import LearningPath from "@/components/live/learning-path";
import Admissions from "@/components/window/admissions";
import { Pill } from "@/components/window/pill";
import ExamMarquee from "@/components/window/marquee";
import Stats from "@/components/window/stats";
import { AppCard, PageTop, Vista } from "@/components/window/vista";
import { PhotoSlot } from "@/components/picture";
import Results from "@/components/results";
import StructuredData from "@/components/structured-data";
import { academy, admissions, trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/academy", "Anushri Educational Academy, Malkapur | Standards 1 to 12", `Standards 1 to 12 in Malkapur: SSC and CBSE, in Marathi, English and Semi-English, with guidance for NEET, JEE, CET, NDA and NMMS. Admissions open ${admissions.year}.`);

export default function AcademyPage() {
  return (
    <>
      <StructuredData page="academy" />
      <PageTop title={"Anushri Educational\nAcademy, Malkapur"} sub="Steady support from Standard 1 to Standard 12, and guidance for the examinations that open the next door."
        actions={<><Pill label="Ask about admission" talk={0} /><Pill label={"Call " + trust.phone} href={trust.phoneHref} tone="ghost" /></>}>
        <Vista picture="noon" className="cnl-hero-vista" position="50% 45%" priority>
          <AppCard title="At a glance">
            <dl className="card-list">
              <div><dt>Standards</dt><dd>1 to 12</dd></div>
              <div><dt>Boards</dt><dd>{academy.boards.join(" and ")}</dd></div>
              <div><dt>Medium</dt><dd>{academy.mediums.join(", ").replace(/, ([^,]*)$/, " and $1")}</dd></div>
            </dl>
          </AppCard>
        </Vista>
      </PageTop>
      <ExamMarquee />
      <Admissions />
      <section className="cnl-stats" aria-labelledby="path-title">
        <h2 className="cnl-h2" id="path-title" data-reveal="">From Play Group to the entrance examinations</h2>
        <LearningPath here="academy" />
        <p className="path-note">The four early stages are at our Bal Sanskar school in Shahuwadi. Moving from one place to the other is not automatic, so please ask about admission.</p>
      </section>
      <section className="cnl-stats">
        <h2 className="cnl-h2" data-reveal="">What each examination is</h2>
        <dl className="cnl-stat-grid is-words is-three">{academy.exams.map((exam) => <div key={exam.short} className="cnl-stat" data-reveal=""><dt>{exam.short}</dt><dd>{exam.full}</dd></div>)}</dl>
      </section>
      <section className="split" aria-labelledby="taught-title">
        <div className="split-copy">
          <h2 className="cnl-h2" id="taught-title" data-reveal="">How students are taught</h2>
          <ul className="big-rows" data-reveal="">{academy.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </div>
        <PhotoSlot label="Reserved for a photograph of an Academy classroom" />
      </section>
      <section className="results-section"><Results /></section>
      <Stats title="Experience behind every class." items={[{ value: 10, suffix: "+", label: "Years of teaching experience" }, { value: 1000, suffix: "+", label: "Students guided" }]} source="Figures as supplied by the Academy." />
    </>
  );
}
