import { academy } from "@/lib/site-content";

const students = academy.results.flatMap((row, group) => Array.from({ length: row.students }, () => group));

/** SSC 2025 as supplied: one small arch for each of the 88 students, so the result is counted, not claimed. */
export default function Results({ compact = false }: { compact?: boolean }) {
  return (
    <div className={"results" + (compact ? " results-compact" : "")}>
      <div className="results-head">
        <h2>Every SSC student passed in 2025.</h2>
        <p>Each arch is one of {students.length} students.</p>
      </div>
      <div className="results-field" aria-hidden="true">
        {students.map((group, index) => <i key={index} data-group={group} />)}
      </div>
      <dl className="results-key">
        {academy.results.map((row, group) => (
          <div key={row.label} data-group={group}><dt>{row.label}</dt><dd>{row.students}</dd></div>
        ))}
      </dl>
      <p className="source">A 100% result. Figures as supplied by the Academy.</p>
    </div>
  );
}
