import { Emblem } from "@/components/brand";
import LearningPath from "@/components/live/learning-path";
import { PhotoSlot } from "@/components/picture";
import StructuredData from "@/components/structured-data";
import { Pill } from "@/components/window/pill";
import { AppCard, PageTop, ScrubHeading, Vista } from "@/components/window/vista";
import { admissions, school, trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/school", "Anushri Bal Sanskar & Brain Development School, Shahuwadi", `Play Group, Nursery, Junior KG and Senior KG in Shahuwadi for children aged 2 to 6, with activity-based and play-led learning. Admissions open ${admissions.year}.`);

export default function SchoolPage() {
  return (
    <>
      <StructuredData page="school" />
      <PageTop title={"Anushri Bal Sanskar &\nBrain Development School"} sub="A gentle first school in Shahuwadi for children aged 2 to 6, where learning begins with play."
        actions={<><Pill label="Ask about admission" talk={1} /><Pill label={"Call " + trust.phone} href={trust.phoneHref} tone="ghost" /></>}>
        <Vista picture="canopy" className="cnl-hero-vista" position="40% 50%" priority><div className="mark-note"><Emblem /></div></Vista>
      </PageTop>
      <section className="cnl-stats">
        <h2 className="cnl-h2" data-reveal="">Four stages, from first steps to primary school</h2>
        <LearningPath here="school" />
        <p className="source">Admissions open {admissions.year}. Call us to find the right stage for your child.</p>
        <p className="path-note">Standards 1 to 12 and guidance for examinations are at our Academy in Malkapur. A place there is not automatic, so please ask about admission.</p>
      </section>
      <section className="cnl-way"><ScrubHeading text={"Learning that feels like play,\nand values that stay for life"} /></section>
      <section className="split" aria-labelledby="day-title">
        <div className="split-copy">
          <h2 className="cnl-h2" id="day-title" data-reveal="">What a child’s day is built from</h2>
          <p data-reveal="">Bal Sanskar means the values a child is raised with. At this age those values are learned by living them, so they are part of play, of activities and of time spent with other children.</p>
        </div>
        <Vista picture="noon" className="split-vista" position="30% 50%"><AppCard title="Our approach"><ul className="card-rows">{school.approach.map((item) => <li key={item}>{item}</li>)}</ul></AppCard></Vista>
      </section>
      <section className="split is-flipped"><div className="split-copy"><h2 className="cnl-h2" data-reveal="">A place to feel at home</h2><p data-reveal="">We want learning here to feel welcoming and full of discovery. Photographs of the school will appear here once the Trust has approved them.</p></div><PhotoSlot label="Reserved for a photograph of the school" /></section>
    </>
  );
}
