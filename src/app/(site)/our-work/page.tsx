import Link from "next/link";
import { Emblem } from "@/components/brand";
import { Picture } from "@/components/picture";
import PageIntro from "@/components/page-intro";
import { academy, school } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/our-work", "Our work", "Educational support, child development, community initiatives and social welfare: how Anushri Charitable Trust works in Shahuwadi and Malkapur.");

export default function OurWorkPage() {
  return (
    <>
      <PageIntro title="It starts with a child and reaches the whole community." lead="Education is where most of our work happens today. Health awareness, social service and rural development are the commitments around it."
        media={<Picture name="hills" shape="right" sizes="(max-width: 900px) 100vw, 46vw" priority />} />

      <section className="section wrap work-education" aria-labelledby="w-education">
        <div data-reveal="lead">
          <h2 id="w-education">Educational support</h2>
          <p className="lead">At {academy.displayName} in Malkapur, students from Standard 1 to 12 get help with school subjects and guidance for the examinations ahead.</p>
          <Link className="btn btn-solid" href="/academy">Visit the Academy page</Link>
        </div>
        <ul className="exam-line" data-reveal>
          {academy.exams.map((exam) => <li key={exam.short}>{exam.short}</li>)}
        </ul>
      </section>

      <section className="band-sand section" aria-labelledby="w-child">
        <div className="wrap work-child">
          <div className="work-child-mark"><Emblem /></div>
          <div data-reveal="lead">
            <h2 id="w-child">Child development</h2>
            <p className="lead">{school.displayName} in Shahuwadi cares for children aged 2 to 6.</p>
            <p>The day is built on activity, play and good values. The aim is for every child to begin primary school curious and confident.</p>
            <Link className="link" href="/school">Visit the school page</Link>
          </div>
        </div>
      </section>

      <section className="section wrap work-pair">
        <div data-reveal="lead">
          <h2>Community initiatives</h2>
          <p>Health awareness and rural development are part of the Trust’s founding purpose. They look past the classroom, to the families and villages our students come from.</p>
        </div>
        <div data-reveal="lead">
          <h2>Social welfare</h2>
          <p>We hold that serving people is a form of worship. Social service is named in the Trust’s aims alongside education, not after it.</p>
        </div>
      </section>

      <section className="section wrap note">
        <p data-reveal>The Trust was established in 2025. We will publish programmes and events here as they are held and recorded, with dates, places and photographs.</p>
      </section>
    </>
  );
}
