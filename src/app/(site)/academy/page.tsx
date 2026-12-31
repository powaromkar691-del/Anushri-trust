import type { CSSProperties } from "react";
import Link from "next/link";
import { PhotoSlot } from "@/components/picture";
import Results from "@/components/results";
import { academy, trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/academy", "Anushri Educational Academy, Malkapur", "Standards 1 to 12 in Malkapur: SSC and CBSE, English and Semi-English, with guidance for JEE, NEET, CET, NDA, NMMS and scholarship examinations.");

export default function AcademyPage() {
  return (
    <>
      <section className="steps-open">
        <div className="wrap steps-text">
          <h1>Anushri Educational Academy, Malkapur</h1>
          <p className="lead">Steady support from Standard 1 to Standard 12, and guidance for the examinations that open the next door.</p>
          <div className="actions">
            <Link className="btn btn-light" href="/contact?about=academy">Ask about admission</Link>
            <a className="btn btn-outline" href={trust.phoneHref}>Call {trust.phone}</a>
          </div>
        </div>
        <ol className="steps" aria-label="Standards taught">
          {Array.from({ length: 12 }, (_, index) => <li key={index} style={{ "--i": index } as CSSProperties}><span>{index + 1}</span></li>)}
        </ol>
      </section>

      <section className="wrap strip" aria-label="At a glance">
        <dl>
          <div><dt>Boards</dt><dd>{academy.boards.join(" and ")}</dd></div>
          <div><dt>Medium</dt><dd>{academy.mediums.join(" and ")}</dd></div>
          <div><dt>Teaching experience</dt><dd>10+ years</dd></div>
          <div><dt>Students guided</dt><dd>1,000+</dd></div>
        </dl>
      </section>

      <section className="section wrap" aria-labelledby="exams-title">
        <h2 id="exams-title" className="measure">Guidance for competitive examinations</h2>
        <dl className="exam-wall">
          {academy.exams.map((exam) => <div key={exam.short}><dt>{exam.short}</dt><dd>{exam.full}</dd></div>)}
        </dl>
      </section>

      <section className="bleed bleed-forest" aria-labelledby="taught-title">
        <div className="bleed-text">
          <h2 id="taught-title">How students are taught</h2>
          <ul className="big-list">{academy.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </div>
        <PhotoSlot label="Reserved for a photograph of an Academy classroom" shape="left" />
      </section>

      <section className="section wrap"><Results compact /></section>
    </>
  );
}
