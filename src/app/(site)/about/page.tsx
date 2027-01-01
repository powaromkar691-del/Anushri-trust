import Beliefs from "@/components/window/beliefs";
import { AppCard, PageTop, ScrubHeading, Vista } from "@/components/window/vista";
import { Emblem } from "@/components/brand";
import { trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/about", "About Anushri Charitable Trust, Shahuwadi, Kolhapur", "Anushri Charitable Trust was established in Shahuwadi, District Kolhapur, in 2025 to work for education, health awareness, social service and rural development.");

const values = [
  { title: "Education", text: "Making quality learning easier to reach for children and students in rural areas." },
  { title: "Health awareness", text: "Helping communities know more about their own health and wellbeing." },
  { title: "Social service", text: "Treating service as a duty we share, not as a favour we grant." },
  { title: "Rural development", text: "Supporting the wider growth of the places our students call home." }
];

export default function AboutPage() {
  return (
    <>
      <PageTop title={"Service is how we\nshow devotion."} sub="Anushri Charitable Trust was established in Shahuwadi in 2025, with a commitment to education, health awareness, social service and rural development.">
        <Vista picture="dusk" className="cnl-hero-vista" position="60% 45%" priority>
          <div className="mark-note">
            <Emblem />
            <p lang="sa">{trust.sanskritMotto}</p>
            <p>{trust.mottoMeaning}</p>
          </div>
        </Vista>
      </PageTop>

      <section className="cnl-way"><ScrubHeading text={"A Trust rooted in Shahuwadi,\nworking for rural children"} /></section>
      <section className="prose-pair">
        <p data-reveal="">The Trust works with a special focus on children and students from rural areas. Its purpose is to help make quality learning, and the opportunities that follow from it, more accessible to the communities it serves.</p>
        <p data-reveal="">For the youngest children, learning begins with play, activity and good values. For older students, it needs structure: experienced teachers, regular tests, clear study material and personal attention.</p>
      </section>

      <section className="cnl-stats">
        <h2 className="cnl-h2" data-reveal="">What we hold to</h2>
        <dl className="cnl-stat-grid is-words">{values.map((value) => <div key={value.title} className="cnl-stat" data-reveal=""><dt>{value.title}</dt><dd>{value.text}</dd></div>)}</dl>
      </section>

      <Beliefs />

      <section className="split" aria-labelledby="leaders-title">
        <div className="split-copy">
          <h2 className="cnl-h2" id="leaders-title" data-reveal="">Who leads the Trust</h2>
          <p data-reveal="">Other members of the governing body will be listed once their details are confirmed.</p>
        </div>
        <Vista picture="noon" className="split-vista" position="70% 50%">
          <AppCard title="Governing body">
            <dl className="card-list"><div><dt>President</dt><dd>{trust.president}</dd></div><div><dt>Secretary</dt><dd>{trust.secretary}</dd></div></dl>
          </AppCard>
        </Vista>
      </section>
    </>
  );
}
