import Link from "next/link";
import { Emblem } from "@/components/brand";
import { Picture } from "@/components/picture";
import { academy, school } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/our-work", "Our work", "Educational support, child development, community initiatives and social welfare: how Anushri Charitable Trust works in Shahuwadi and Malkapur.");

const index = [
  { id: "education", label: "Educational support" },
  { id: "children", label: "Child development" },
  { id: "community", label: "Community initiatives" },
  { id: "welfare", label: "Social welfare" }
];

export default function OurWorkPage() {
  return (
    <>
      <section className="work-open">
        <div className="wrap">
          <h1>It starts with a child and reaches the whole community.</h1>
          <nav aria-label="Areas of work">
            <ul>{index.map((item) => <li key={item.id}><a href={"#" + item.id}>{item.label}</a></li>)}</ul>
          </nav>
          <p className="lead">Education is where most of our work happens today. Health awareness, social service and rural development are the commitments around it.</p>
        </div>
      </section>

      <section id="education" className="section wrap work-education" aria-labelledby="w-education">
        <div>
          <h2 id="w-education">Educational support</h2>
          <p className="lead">At {academy.displayName} in Malkapur, students from Standard 1 to 12 get help with school subjects and guidance for the examinations ahead.</p>
          <Link className="btn btn-solid" href="/academy">Visit the Academy page</Link>
        </div>
        <ul className="exam-run" aria-label="Examinations we give guidance for">
          {academy.exams.map((exam) => <li key={exam.short}>{exam.short}</li>)}
        </ul>
      </section>

      <section id="children" className="work-child" aria-labelledby="w-child">
        <Emblem />
        <div className="wrap">
          <div className="work-child-text">
            <h2 id="w-child">Child development</h2>
            <p className="lead">{school.displayName} in Shahuwadi cares for children aged 2 to 6.</p>
            <p>The day is built on activity, play and good values. The aim is for every child to begin primary school curious and confident.</p>
            <Link className="btn btn-solid" href="/school">Visit the school page</Link>
          </div>
        </div>
      </section>

      <section className="work-hills">
        <Picture name="hills" className="work-hills-picture" sizes="100vw" parallax={6} />
        <div className="work-hills-panel">
          <article id="community">
            <h2>Community initiatives</h2>
            <p>Health awareness and rural development are part of the Trust’s founding purpose. They look past the classroom, to the families and villages our students come from.</p>
          </article>
          <article id="welfare">
            <h2>Social welfare</h2>
            <p>We hold that serving people is a form of worship. Social service is named in the Trust’s aims alongside education, not after it.</p>
          </article>
        </div>
      </section>

      <section className="section wrap work-note">
        <p>The Trust was established in 2025. We will publish programmes and events here as they are held and recorded, with dates, places and photographs.</p>
      </section>
    </>
  );
}
