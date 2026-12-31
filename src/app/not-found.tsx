import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="wrap not-found">
        <h1>We can’t find that page.</h1>
        <p>The address may be wrong, or the page may have moved.</p>
        <Link className="btn btn-solid" href="/">Go to the homepage</Link>
      </main>
      <SiteFooter />
    </>
  );
}
