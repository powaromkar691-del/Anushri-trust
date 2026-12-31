import Link from "next/link";
import { Picture } from "@/components/picture";
import { trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/donate", "Support our work", "How to support Anushri Charitable Trust. Online donations are not open yet; please call to talk about helping.");

export default function DonatePage() {
  return (
    <>
      <section className="door-open">
        <Picture name="wide" className="door-picture" sizes="100vw" position="70% 40%" parallax={4} priority />
        <div className="door">
          <h1>Help a child learn close to home.</h1>
          <p className="lead">Your support would go towards the Trust’s aims: education, health awareness, social service and rural development.</p>
          <div className="actions">
            <a className="btn btn-solid" href={trust.phoneHref}>Call {trust.phone}</a>
            <Link className="btn btn-outline-ink" href="/contact?about=support">Write to us</Link>
          </div>
        </div>
      </section>

      <section className="section wrap ways" aria-labelledby="ways-title">
        <h2 id="ways-title">What support makes room for</h2>
        <dl className="rise rise-three">
          <div><dt>Learning</dt><dd>School support and examination guidance for students at the Academy.</dd></div>
          <div><dt>Early years</dt><dd>Activity-based, play-led learning for children aged 2 to 6.</dd></div>
          <div><dt>Community</dt><dd>Health awareness, social service and rural development.</dd></div>
        </dl>
      </section>

      <section className="halves" aria-label="Donating online">
        <div className="half half-forest">
          <div>
            <h2>Online donations are not open yet.</h2>
            <p>We are not accepting UPI, card or bank payments through this website. We will open them only when the Trust’s account and payment service have been verified.</p>
            <p>Until then, please do not send money to any UPI ID, QR code or account that claims to be ours unless you have confirmed it with us by phone.</p>
          </div>
        </div>
        <div className="half half-sand">
          <div>
            <h2>Before we accept a donation here, this page will show</h2>
            <ul>
              <li>The account name, exactly as registered</li>
              <li>The payment service that handles your details</li>
              <li>How and when you receive a receipt</li>
              <li>Any tax benefit, only if it has been officially approved</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
