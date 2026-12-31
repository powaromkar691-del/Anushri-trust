import type { Metadata } from "next";
import Link from "next/link";
import { Emblem } from "@/components/brand";
import Colonnade from "@/components/colonnade";
import FocusScene from "@/components/focus-scene";
import Hero from "@/components/hero";
import Opening from "@/components/opening";
import { Picture } from "@/components/picture";
import Results from "@/components/results";
import { school } from "@/lib/site-content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Opening />
      <Hero />
      <FocusScene />

      <section className="roof" aria-labelledby="roof-title">
        <h2 id="roof-title" className="wrap">Two places to learn, under one roof.</h2>
        <div className="roof-pair">
          <Link href="/academy" className="roof-half roof-academy">
            <Picture name="canopy" sizes="(max-width: 760px) 100vw, 50vw" position="38% 50%" parallax={4} decorative />
            <div className="roof-text">
              <h3>Anushri Educational Academy</h3>
              <p>Malkapur. Standards 1 to 12, SSC and CBSE.</p>
              <span className="link">Visit the Academy page</span>
            </div>
          </Link>
          <Link href="/school" className="roof-half roof-school">
            <Emblem />
            <div className="roof-text">
              <h3>{school.displayName}</h3>
              <p>Shahuwadi. Ages 2 to 6, Play Group to Senior KG.</p>
              <span className="link">Visit the school page</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Results />
          <p className="experience">The Academy brings more than 10 years of teaching experience and has guided over 1,000 students. <Link className="link" href="/academy">See what it teaches</Link></p>
        </div>
      </section>

      <section className="view" aria-labelledby="view-title">
        <Colonnade />
        <div className="wrap view-text">
          <h2 id="view-title">A courtyard, a banyan, a morning.</h2>
          <div>
            <p>The pictures here are illustrative for now. Photographs of our own classrooms and activities will take their place in the gallery.</p>
            <Link className="btn btn-light" href="/gallery">Open the gallery</Link>
          </div>
        </div>
      </section>
    </>
  );
}
