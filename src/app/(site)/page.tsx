import type { Metadata } from "next";
import Link from "next/link";
import { Emblem } from "@/components/brand";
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

      <section className="section wrap" aria-labelledby="institutions-title">
        <div className="heading-row">
          <h2 id="institutions-title" data-reveal="lead">Two places to learn, side by side.</h2>
          <p data-reveal>One supports students through school. The other welcomes children before it begins.</p>
        </div>
        <div className="pair">
          <Link href="/academy" className="pair-half pair-academy">
            <Picture name="canopy" shape="left" sizes="(max-width: 760px) 100vw, 50vw" position="35% 50%" parallax={3} decorative />
            <div className="pair-text">
              <h3>Anushri Educational Academy</h3>
              <p>Malkapur. Standards 1 to 12, SSC and CBSE.</p>
              <span className="link">Visit the Academy page</span>
            </div>
          </Link>
          <Link href="/school" className="pair-half pair-school">
            <div className="frame frame-right pair-emblem"><Emblem /></div>
            <div className="pair-text">
              <h3>{school.displayName}</h3>
              <p>Shahuwadi. Ages 2 to 6, Play Group to Senior KG.</p>
              <span className="link">Visit the school page</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="section band-sand">
        <div className="wrap">
          <Results />
          <div className="experience" data-reveal>
            <p>The Academy brings more than 10 years of teaching experience and has guided over 1,000 students.</p>
            <Link className="link" href="/academy">See what the Academy teaches</Link>
          </div>
        </div>
      </section>

      <section className="section wrap gallery-preview" aria-labelledby="gallery-title">
        <Picture name="veranda" shape="plain" className="gp-a" sizes="(max-width: 760px) 100vw, 58vw" />
        <Picture name="roots" shape="arch" className="gp-b" sizes="(max-width: 760px) 60vw, 30vw" />
        <div className="gp-text" data-reveal>
          <h2 id="gallery-title">A courtyard, a banyan, a morning.</h2>
          <p>The pictures here are illustrative for now. Photographs of our own classrooms and activities will take their place in the gallery.</p>
          <Link className="btn btn-solid" href="/gallery">Open the gallery</Link>
        </div>
      </section>
    </>
  );
}
