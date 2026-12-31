import { academy } from "@/lib/site-content";

const total = academy.results.reduce((sum, row) => sum + row.students, 0);

/** The supplied SSC 2025 breakdown, drawn to scale: one bar, split by students. */
export default function Results({ heading = "h2" }: { heading?: "h2" | "h3" }) {
  const Heading = heading;
  return (
    <div className="results">
      <div className="results-head">
        <Heading>Every SSC student passed in 2025.</Heading>
        <p>A 100% result, with {academy.results[0].students} of {total} students earning Distinction.</p>
      </div>
      <div className="results-bar" data-grow aria-hidden="true">
        {academy.results.map((row) => <span key={row.label} style={{ flexGrow: row.students }} />)}
      </div>
      <dl className="results-key">
        {academy.results.map((row) => (
          <div key={row.label} style={{ flexGrow: row.students }}>
            <dt>{row.label}</dt>
            <dd>{row.students} students</dd>
          </div>
        ))}
      </dl>
      <p className="source">Results as supplied by the Academy.</p>
    </div>
  );
}
