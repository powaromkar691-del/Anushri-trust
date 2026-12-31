import Link from "next/link";
import { PhotoSlot, Picture } from "@/components/picture";
import PageIntro from "@/components/page-intro";
import Results from "@/components/results";
import { academy, trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/academy", "Anushri Educational Academy, Malkapur", "Standards 1 to 12 in Malkapur: SSC and CBSE, English and Semi-English, with guidance for JEE, NEET, CET, NDA, NMMS and scholarship examinations.");

export default function AcademyPage() {
  return (
    <>
      <PageIntro tone="forest" title="Anushri Educational Academy, Malkapur" lead="Steady support from Standard 1 to Standard 12, and guidance for the examinations that open the next door."
        media={<Picture name="canopy" shape="left" sizes="(max-width: 900px) 100vw, 48vw" position="32% 50%" priority />}>
        <div className="actions">
          <Link className="btn btn-gold" href="/contact?about=academy">Ask about admission</Link>
          <a className="btn btn-outline" href={trust.phoneHref}>Call {trust.phone}</a>
        </div>
      </PageIntro>

      <section className="section wrap standards" aria-labelledby="standards-title">
        <h2 id="standards-title" data-reveal="lead">One Academy for all of school</h2>
        <ol className="ladder" aria-label="Standards taught" data-reveal>
          {Array.from({ length: 12 }, (_, index) => <li key={index}>{index + 1}</li>)}
        </ol>
        <dl className="facts" data-reveal>
          <div><dt>Boards</dt><dd>{academy.boards.join(" and ")}</dd></div>
          <div><dt>Medium</dt><dd>{academy.mediums.join(" and ")}</dd></div>
          <div><dt>Teaching experience</dt><dd>10+ years</dd></div>
          <div><dt>Students guided</dt><dd>1,000+</dd></div>
        </dl>
      </section>

      <section className="section band-forest" aria-labelledby="exams-title">
        <div className="wrap exams">
          <h2 id="exams-title" data-reveal="lead">Guidance for competitive examinations</h2>
          <dl>
            {academy.exams.map((exam) => <div key={exam.short} data-reveal><dt>{exam.short}</dt><dd>{exam.full}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section wrap teaching">
        <PhotoSlot label="Reserved for a photograph of an Academy classroom" shape="left" />
        <div data-reveal>
          <h2>How students are taught</h2>
          <ul className="plain-list">
            {academy.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
      </section>

      <section className="section band-sand"><div className="wrap"><Results /></div></section>
    </>
  );
}
