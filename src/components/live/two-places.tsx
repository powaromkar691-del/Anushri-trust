import { academy, school } from "@/lib/site-content";
import TiltCard from "./tilt-card";

const list = (items: readonly string[]) => items.join(", ").replace(/, ([^,]*)$/, " and $1");

/** The school and the Academy side by side, so a family can tell at once which one is theirs. */
export default function TwoPlaces() {
  return (
    <section className="live-sec" aria-labelledby="places-title">
      <div className="live-head">
        <h2 className="cnl-h2" id="places-title" data-reveal="">Two places to learn</h2>
        <p data-reveal="">A first school for small children, and an academy for the years after.</p>
      </div>
      <div className="places">
        <TiltCard picture="veranda" position="35% 50%" title="Bal Sanskar school" line={`Ages 2 to 6, in ${school.place}`} link={{ label: "Visit the school", href: "/school" }}
          facts={[{ name: "Stages", value: list(school.stages) }, { name: "Learning", value: "Through play and activities" }]} />
        <TiltCard picture="roots" position="50% 55%" tone="dark" title="The Academy" line={`Standards 1 to 12, in ${academy.place}`} link={{ label: "Visit the Academy", href: "/academy" }}
          facts={[{ name: "Boards", value: list(academy.boards) }, { name: "Medium", value: list(academy.mediums) }]} />
      </div>
    </section>
  );
}
