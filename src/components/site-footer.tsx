import Link from "next/link";
import { academy, school, trust } from "@/lib/site-content";
import { Emblem } from "./brand";

/** Every page ends under one wide arch. It overlaps the last section, whose colour shows at the shoulders. */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-crown">
        <Emblem className="footer-emblem" />
        <p className="closing-motto" lang="sa">{trust.sanskritMotto}</p>
        <p className="closing-meaning">{trust.mottoMeaning}</p>
        <div className="actions">
          <a className="btn btn-light" href={trust.phoneHref}>Call {trust.phone}</a>
          <Link className="btn btn-outline" href="/contact">Write to us</Link>
        </div>
      </div>
      <div className="wrap footer-grid">
        <address>
          <strong>{trust.displayName}</strong>
          {trust.address}
        </address>
        <nav aria-label="Footer">
          <ul>
            <li><Link href="/academy">{academy.displayName}, {academy.place}</Link></li>
            <li><Link href="/school">{school.displayName}, {school.place}</Link></li>
          </ul>
          <ul>
            <li><Link href="/about">About the Trust</Link></li>
            <li><Link href="/our-work">Our work</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/donate">Support our work</Link></li>
          </ul>
        </nav>
      </div>
      <p className="wrap footer-base">© {new Date().getFullYear()} {trust.displayName}, Shahuwadi. The courtyard pictures on this site are illustrative.</p>
    </footer>
  );
}
