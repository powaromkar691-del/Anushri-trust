import Link from "next/link";
import { Picture } from "@/components/picture";
import PageIntro from "@/components/page-intro";
import { trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/about", "About the Trust", "Anushri Charitable Trust was established in Shahuwadi in 2025 to work for education, health awareness, social service and rural development.");

const values = [
  { title: "Education", text: "Making quality learning easier to reach for children and students in rural areas." },
  { title: "Health awareness", text: "Helping communities know more about their own health and wellbeing." },
  { title: "Social service", text: "Treating service as a duty we share, not as a favour we grant." },
  { title: "Rural development", text: "Supporting the wider growth of the places our students call home." }
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title="Service is how we show devotion." lead="Anushri Charitable Trust was established in Shahuwadi in 2025, with a commitment to education, health awareness, social service and rural development."
        media={<Picture name="roots" shape="arch" sizes="(max-width: 900px) 80vw, 38vw" priority />} />

      <section className="section wrap story">
        <h2 data-reveal="lead">Why the Trust began</h2>
        <div className="prose" data-reveal>
          <p>The Trust works with a special focus on children and students from rural areas. Its purpose is to help make quality learning, and the opportunities that follow from it, more accessible to the communities it serves.</p>
          <p>Its guiding belief is an old one: <span lang="sa">{trust.sanskritMotto}</span>. To serve people is to serve God.</p>
        </div>
      </section>

      <section className="band-forest section" aria-label="Vision and mission">
        <div className="wrap vision">
          <div data-reveal="lead">
            <h2>Our vision</h2>
            <p>A society that develops as a whole, because its children have learning, care and opportunity within reach.</p>
          </div>
          <div data-reveal="lead">
            <h2>Our mission</h2>
            <p>To advance quality education, health awareness, social service and rural development, starting with children and students in rural areas.</p>
          </div>
        </div>
      </section>

      <section className="section wrap values" aria-labelledby="values-title">
        <h2 id="values-title" data-reveal="lead">What we hold to</h2>
        <dl>
          {values.map((value) => <div key={value.title} data-reveal><dt>{value.title}</dt><dd>{value.text}</dd></div>)}
        </dl>
      </section>

      <section className="section wrap philosophy">
        <Picture name="canopy" shape="left" className="philosophy-picture" sizes="(max-width: 900px) 100vw, 58vw" position="30% 50%" />
        <div className="prose" data-reveal>
          <h2>How we think about learning</h2>
          <p>For the youngest children, learning should feel welcoming and full of discovery, so it begins with play, activity and good values.</p>
          <p>For older students, it needs structure: experienced teachers, regular tests, clear study material and personal attention.</p>
          <p><Link className="link" href="/school">Bal Sanskar school</Link> <Link className="link" href="/academy">Educational Academy</Link></p>
        </div>
      </section>

      <section className="section band-sand" aria-labelledby="leaders-title">
        <div className="wrap leaders">
          <h2 id="leaders-title" data-reveal="lead">Who leads the Trust</h2>
          <dl>
            <div data-reveal><dt>President</dt><dd>{trust.president}</dd></div>
            <div data-reveal><dt>Secretary</dt><dd>{trust.secretary}</dd></div>
          </dl>
          <p className="source">Other members of the governing body will be listed once their details are confirmed.</p>
        </div>
      </section>
    </>
  );
}
