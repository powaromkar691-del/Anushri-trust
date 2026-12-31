import ContactForm from "@/components/contact-form";
import { AppCard, PageTop, Vista } from "@/components/window/vista";
import { trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/contact", "Contact", "Call Anushri Charitable Trust on +91 9405262503, or visit Ganesh Nagar, Shahuwadi, District Kolhapur, Maharashtra.");

export default function ContactPage() {
  return (
    <PageTop title="Talk to us" sub="Ask about admission, the Trust’s work, or how you can help.">
      <Vista picture="night" className="cnl-hero-vista is-form" position="60% 50%" priority>
        <div className="contact-in">
          <div className="contact-side">
            <a className="contact-phone" href={trust.phoneHref}>{trust.phone}</a>
            <address>Ganesh Nagar, Shahuwadi<br />District Kolhapur, Maharashtra</address>
            <a className="cnl-pill is-light" href="https://www.google.com/maps/search/?api=1&query=Ganesh+Nagar+Shahuwadi+Kolhapur+Maharashtra" target="_blank" rel="noopener noreferrer">Find Ganesh Nagar on Google Maps</a>
          </div>
          <AppCard title="Write to us"><ContactForm /></AppCard>
        </div>
      </Vista>
    </PageTop>
  );
}
