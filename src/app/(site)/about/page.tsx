import Link from "next/link";
import { Picture } from "@/components/picture";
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
      <section className="about-open">
        <div className="wrap about-title">
          <h1>Service is how we show devotion.</h1>
          <p className="lead">Anushri Charitable Trust was established in Shahuwadi in 2025, with a commitment to education, health awareness, social service and rural development.</p>
        </div>
        <Picture name="wide" className="about-band" sizes="100vw" position="60% 62%" parallax={5} priority />
      </section>

      <section className="section wrap about-why">
        <h2>Why the Trust began</h2>
        <div className="about-columns">
          <p>The Trust works with a special focus on children and students from rural areas. Its purpose is to help make quality learning, and the opportunities that follow from it, more accessible to the communities it serves.</p>
          <p>Its guiding belief is an old one: <span lang="sa">{trust.sanskritMotto}</span>. To serve people is to serve God.</p>
        </div>
      </section>

      <section className="halves" aria-label="Vision and mission">
        <div className="half half-forest">
          <div>
            <h2>Our vision</h2>
            <p>A society that develops as a whole, because its children have learning, care and opportunity within reach.</p>
          </div>
        </div>
        <div className="half half-tan">
          <div>
            <h2>Our mission</h2>
            <p>To advance quality education, health awareness, social service and rural development, starting with children and students in rural areas.</p>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="values-title">
        <h2 id="values-title">What we hold to</h2>
        <dl className="rise">
          {values.map((value) => <div key={value.title}><dt>{value.title}</dt><dd>{value.text}</dd></div>)}
        </dl>
      </section>

      <section className="section band-sand" aria-labelledby="learning-title">
        <div className="wrap between">
          <h2 id="learning-title">How we think about learning</h2>
          <div className="between-a">
            <h3>For the youngest</h3>
            <p>Learning should feel welcoming and full of discovery, so it begins with play, activity and good values.</p>
            <Link className="link" href="/school">Bal Sanskar school</Link>
          </div>
          <Picture name="roots" shape="arch" className="between-picture" sizes="(max-width: 900px) 80vw, 34vw" />
          <div className="between-b">
            <h3>For older students</h3>
            <p>Learning needs structure: experienced teachers, regular tests, clear study material and personal attention.</p>
            <Link className="link" href="/academy">Educational Academy</Link>
          </div>
        </div>
      </section>

      <section className="section wrap leaders" aria-labelledby="leaders-title">
        <h2 id="leaders-title">Who leads the Trust</h2>
        <dl>
          <div><dt>President</dt><dd>{trust.president}</dd></div>
          <div><dt>Secretary</dt><dd>{trust.secretary}</dd></div>
        </dl>
        <p className="source">Other members of the governing body will be listed once their details are confirmed.</p>
      </section>
    </>
  );
}
