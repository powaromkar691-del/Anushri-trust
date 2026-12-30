import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <span className="eyebrow">404 · Page not found</span>
      <h1 className="display">This page is not here.</h1>
      <p>The page may have moved. Return to the Anushri Charitable Trust homepage.</p>
      <Link className="btn btn-dark" href="/">Back to home</Link>
    </main>
  );
}