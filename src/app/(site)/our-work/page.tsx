import Link from "next/link";
import { AppCard, PageTop, Vista } from "@/components/window/vista";
import { academy, pictures, school } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/our-work", "Our work in Shahuwadi and Malkapur | Anushri Charitable Trust", "Educational support, child development, community initiatives and social welfare: how Anushri Charitable Trust works in Shahuwadi and Malkapur.");

const areas: { id: string; title: string; text: string; picture: keyof typeof pictures; position: string; card: string; rows: readonly string[]; link?: { label: string; href: string } }[] = [
  { id: "education", title: "Educational support", text: "At Anushri Educational Academy in Malkapur, students from Standard 1 to 12 get help with school subjects and guidance for the examinations ahead.", picture: "noon", position: "50% 40%", card: "At the Academy", rows: academy.features, link: { label: "Visit the Academy page", href: "/academy" } },
  { id: "children", title: "Child development", text: "Our Bal Sanskar school in Shahuwadi cares for children aged 2 to 6. The aim is for every child to begin primary school curious and confident.", picture: "canopy", position: "40% 50%", card: "At Bal Sanskar", rows: school.approach, link: { label: "Visit the school page", href: "/school" } },
  { id: "community", title: "Community initiatives", text: "Health awareness and rural development are part of the Trust’s founding purpose. They look past the classroom, to the families and villages our students come from.", picture: "hills", position: "50% 50%", card: "Our commitments", rows: ["Health awareness", "Rural development"] },
  { id: "welfare", title: "Social welfare", text: "We hold that serving people is a form of worship. Social service is named in the Trust’s aims alongside education, not after it.", picture: "dusk", position: "40% 50%", card: "What comes next", rows: ["Programmes and events will be published here as they are held, with dates, places and photographs."] }
];

export default function OurWorkPage() {
  return (
    <>
      <PageTop title={"It starts with a child and\nreaches the whole community."} sub="Education is where most of our work happens today. Health awareness, social service and rural development are the commitments around it.">
        <Vista picture="hills" className="cnl-hero-vista" position="50% 60%" priority>
          <nav className="index-card" aria-label="Areas of work"><AppCard title="Four areas of work"><ul className="card-links">{areas.map((area) => <li key={area.id}><a href={"#" + area.id}>{area.title}</a></li>)}</ul></AppCard></nav>
        </Vista>
      </PageTop>
      {areas.map((area, index) => (
        <section key={area.id} id={area.id} className={"split" + (index % 2 ? " is-flipped" : "")} aria-labelledby={area.id + "-title"}>
          <div className="split-copy">
            <h2 className="cnl-h2" id={area.id + "-title"} data-reveal="">{area.title}</h2>
            <p data-reveal="">{area.text}</p>
            {area.link ? <p data-reveal=""><Link className="cnl-pill" href={area.link.href}>{area.link.label}</Link></p> : null}
          </div>
          <Vista picture={area.picture} className="split-vista" position={area.position}>
            <AppCard title={area.card}><ul className="card-rows">{area.rows.map((row) => <li key={row}>{row}</li>)}</ul></AppCard>
          </Vista>
        </section>
      ))}
    </>
  );
}
