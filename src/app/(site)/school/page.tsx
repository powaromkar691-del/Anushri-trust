import Link from "next/link";
import { Emblem } from "@/components/brand";
import { PhotoSlot } from "@/components/picture";
import PageIntro from "@/components/page-intro";
import { school, trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/school", "Bal Sanskar & Brain Development School, Shahuwadi", "Play Group, Nursery, Junior KG and Senior KG in Shahuwadi for children aged 2 to 6, with activity-based and play-led learning.");

export default function SchoolPage() {
  return (
    <>
      <PageIntro tone="sand" title="Anushri Bal Sanskar & Brain Development School" lead="A gentle first school in Shahuwadi for children aged 2 to 6, where learning begins with play."
        media={<div className="frame frame-right school-mark"><Emblem draw /></div>}>
        <div className="actions">
          <Link className="btn btn-solid" href="/contact?about=school">Ask about admission</Link>
          <a className="btn btn-outline-ink" href={trust.phoneHref}>Call {trust.phone}</a>
        </div>
      </PageIntro>

      <section className="section wrap" aria-labelledby="stages-title">
        <div className="heading-row">
          <h2 id="stages-title" data-reveal="lead">Four stages, from first steps to primary school</h2>
          <p data-reveal>Each year builds on the one before. Call us to find the right stage for your child.</p>
        </div>
        <ol className="stages">
          {school.stages.map((stage) => <li key={stage} data-reveal><span>{stage}</span></li>)}
        </ol>
      </section>

      <section className="section band-forest" aria-labelledby="approach-title">
        <div className="wrap approach">
          <h2 id="approach-title" data-reveal="lead">What a child’s day is built from</h2>
          <ul>{school.approach.map((item) => <li key={item} data-reveal>{item}</li>)}</ul>
        </div>
      </section>

      <section className="section wrap teaching teaching-flip">
        <div className="prose" data-reveal>
          <h2>Good sanskar, from the start</h2>
          <p>Bal Sanskar means the values a child is raised with. At this age those values are learned by living them, so they are part of play, of activities and of time spent with other children.</p>
          <p>We want learning here to feel welcoming and full of discovery.</p>
        </div>
        <PhotoSlot label="Reserved for a photograph of the school" shape="right" />
      </section>
    </>
  );
}
