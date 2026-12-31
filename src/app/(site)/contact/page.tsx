import ContactForm from "@/components/contact-form";
import { trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/contact", "Contact", "Call Anushri Charitable Trust on +91 9405262503, or visit Ganesh Nagar, Shahuwadi, District Kolhapur, Maharashtra.");

export default function ContactPage() {
  return (
    <section className="contact-page">
      <div className="contact-side">
        <div>
          <h1>Talk to us</h1>
          <p className="lead">Ask about admission, the Trust’s work, or how you can help.</p>
        </div>
        <a className="contact-phone" href={trust.phoneHref}>{trust.phone}</a>
        <address>
          Ganesh Nagar, Shahuwadi<br />District Kolhapur, Maharashtra
          <a className="link" href="https://www.google.com/maps/search/?api=1&query=Ganesh+Nagar+Shahuwadi+Kolhapur+Maharashtra" target="_blank" rel="noopener noreferrer">Find Ganesh Nagar on Google Maps</a>
        </address>
      </div>
      <ContactForm />
    </section>
  );
}
