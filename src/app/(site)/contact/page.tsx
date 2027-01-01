import ContactForm from "@/components/contact-form";
import { AppCard, PageTop, Vista } from "@/components/window/vista";
import { academy, trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/contact", "Contact Anushri Charitable Trust, Shahuwadi, Kolhapur", `Call ${trust.phone}, or visit Ganesh Nagar, Shahuwadi, District Kolhapur, Maharashtra. Ask about admission to the Academy or the Bal Sanskar school.`);

export default function ContactPage() {
  return (
    <PageTop title="Talk to us" sub="Ask about admission, the Trust’s work, or how you can help.">
      <Vista picture="night" className="cnl-hero-vista is-form" position="60% 50%" priority>
        <div className="contact-in">
          <div className="contact-side">
            <p><span lang="mr">नमस्कार! संपर्क केल्याबद्दल धन्यवाद.</span><br />Team {academy.displayName}</p>
            <a className="contact-phone" href={trust.phoneHref}>{trust.phone}</a>
            <address>Ganesh Nagar, Shahuwadi<br />District Kolhapur, Maharashtra</address>
            <a className="cnl-pill is-light" href="https://www.google.com/maps/search/?api=1&query=Ganesh+Nagar+Shahuwadi+Kolhapur+Maharashtra" target="_blank" rel="noopener noreferrer">Find Ganesh Nagar on Google Maps</a>
            <ul className="contact-links">
              <li><a href={academy.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={academy.links.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
              <li><a href={academy.links.information} target="_blank" rel="noopener noreferrer">Academy information</a></li>
            </ul>
          </div>
          <AppCard title="Write to us"><ContactForm /></AppCard>
        </div>
      </Vista>
    </PageTop>
  );
}
