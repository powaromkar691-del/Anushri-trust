import Link from "next/link";
import { academy, school, trust } from "@/lib/site-content";
import { Lockup } from "./brand";

/** Closing band and footer are one composition, shared by every public page. */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="closing">
          <p className="closing-motto" lang="sa" data-reveal="lead">{trust.sanskritMotto}</p>
          <div className="closing-row" data-reveal>
            <p>{trust.mottoMeaning} If you would like to know more, or to help, please speak to us.</p>
            <div className="actions">
              <a className="btn btn-gold" href={trust.phoneHref}>Call {trust.phone}</a>
              <Link className="btn btn-outline" href="/contact">Write to us</Link>
            </div>
          </div>
        </div>
        <div className="footer-grid">
          <div className="footer-brand" role="img" aria-label={trust.displayName}><Lockup /></div>
          <nav aria-label="Footer">
            <ul>
              <li><Link href="/about">About the Trust</Link></li>
              <li><Link href="/our-work">Our work</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/donate">Support our work</Link></li>
            </ul>
            <ul>
              <li><Link href="/academy">{academy.displayName}, {academy.place}</Link></li>
              <li><Link href="/school">{school.displayName}, {school.place}</Link></li>
            </ul>
          </nav>
          <address>
            {trust.address}<br />
            <a href={trust.phoneHref}>{trust.phone}</a>
          </address>
        </div>
        <p className="footer-base">© {new Date().getFullYear()} {trust.displayName}, Shahuwadi. The courtyard pictures on this site are illustrative.</p>
      </div>
    </footer>
  );
}
