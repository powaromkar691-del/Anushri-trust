import Link from "next/link";
import { Emblem } from "@/components/brand";
import { PhotoSlot } from "@/components/picture";
import { school, trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/school", "Bal Sanskar & Brain Development School, Shahuwadi", "Play Group, Nursery, Junior KG and Senior KG in Shahuwadi for children aged 2 to 6, with activity-based and play-led learning.");

export default function SchoolPage() {
  return (
    <>
      <section className="cradle-open">
        <div className="wrap cradle-text">
          <h1>Anushri Bal Sanskar & Brain Development School</h1>
          <p className="lead">A gentle first school in Shahuwadi for children aged 2 to 6, where learning begins with play.</p>
          <div className="actions">
            <Link className="btn btn-solid" href="/contact?about=school">Ask about admission</Link>
            <a className="btn btn-outline-ink" href={trust.phoneHref}>Call {trust.phone}</a>
          </div>
        </div>
        <div className="cradle-arch" aria-hidden="true"><Emblem draw /></div>
      </section>

      <section className="section wrap growth" aria-labelledby="stages-title">
        <div className="growth-text">
          <h2 id="stages-title">Four stages, each one growing around the last</h2>
          <p className="lead">From Play Group to Senior KG. Call us to find the right stage for your child.</p>
        </div>
        <ol className="growth-rings" reversed>
          {[...school.stages].reverse().map((stage) => <li key={stage}><span>{stage}</span></li>)}
        </ol>
      </section>

      <section className="section band-forest" aria-labelledby="approach-title">
        <div className="wrap chant">
          <h2 id="approach-title">What a child’s day is built from</h2>
          <ul>{school.approach.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="bleed bleed-flip" aria-labelledby="sanskar-title">
        <PhotoSlot label="Reserved for a photograph of the school" shape="right" />
        <div className="bleed-text">
          <h2 id="sanskar-title">Good sanskar, from the start</h2>
          <p>Bal Sanskar means the values a child is raised with. At this age those values are learned by living them, so they are part of play, of activities and of time spent with other children.</p>
          <p>We want learning here to feel welcoming and full of discovery.</p>
        </div>
      </section>
    </>
  );
}
