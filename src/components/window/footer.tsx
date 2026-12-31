import Link from "next/link";
import { Lockup } from "@/components/brand";
import { trust } from "@/lib/site-content";

const columns = [
  { title: "The Trust", links: [{ label: "About", href: "/about" }, { label: "Our work", href: "/our-work" }, { label: "Gallery", href: "/gallery" }, { label: "Support us", href: "/donate" }] },
  { title: "Learn", links: [{ label: "Educational Academy, Malkapur", href: "/academy" }, { label: "Bal Sanskar school, Shahuwadi", href: "/school" }] },
  { title: "Contact", links: [{ label: trust.phone, href: trust.phoneHref }, { label: "Write to us", href: "/contact" }] }
];

export default function Footer() {
  return (
    <footer className="cnl-foot">
      <div className="cnl-foot-top">
        <div className="cnl-foot-brand">
          <span className="cnl-brand" role="img" aria-label={trust.displayName}><Lockup /></span>
          <p>{trust.mottoMeaning}</p>
          <address>{trust.address}</address>
        </div>
        {columns.map((column) => (
          <div key={column.title} className="cnl-foot-col">
            <h2>{column.title}</h2>
            <ul>{column.links.map((link) => <li key={link.href}>{link.href.startsWith("/") ? <Link href={link.href}>{link.label}</Link> : <a href={link.href}>{link.label}</a>}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="cnl-foot-word" aria-hidden="true"><span data-foot-word="">Anushri</span></div>
      <div className="cnl-foot-bottom">
        <span>© {new Date().getFullYear()} {trust.displayName}, Shahuwadi</span>
        <span>The courtyard pictures on this site are illustrative.</span>
      </div>
    </footer>
  );
}
