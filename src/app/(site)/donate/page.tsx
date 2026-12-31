import Link from "next/link";
import { Picture } from "@/components/picture";
import PageIntro from "@/components/page-intro";
import { trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/donate", "Support our work", "How to support Anushri Charitable Trust. Online donations are not open yet; please call to talk about helping.");

export default function DonatePage() {
  return (
    <>
      <PageIntro title="Help a child learn close to home." lead="Your support would go towards the Trust’s aims: education, health awareness, social service and rural development."
        media={<Picture name="veranda" shape="arch" sizes="(max-width: 900px) 80vw, 38vw" position="60% 50%" priority />}>
        <div className="actions">
          <a className="btn btn-solid" href={trust.phoneHref}>Call {trust.phone}</a>
          <Link className="btn btn-outline-ink" href="/contact?about=support">Write to us</Link>
        </div>
      </PageIntro>

      <section className="section band-forest" aria-labelledby="online-title">
        <div className="wrap donate-status">
          <h2 id="online-title" data-reveal="lead">Online donations are not open yet.</h2>
          <div className="prose" data-reveal>
            <p>We are not accepting UPI, card or bank payments through this website. We will open them only when the Trust’s account and payment service have been verified.</p>
            <p>Until then, please do not send money to any UPI ID, QR code or account that claims to be ours unless you have confirmed it with us by phone.</p>
          </div>
        </div>
      </section>

      <section className="section wrap ways" aria-labelledby="ways-title">
        <h2 id="ways-title" data-reveal="lead">What support makes room for</h2>
        <dl>
          <div data-reveal><dt>Learning</dt><dd>School support and examination guidance for students at the Academy.</dd></div>
          <div data-reveal><dt>Early years</dt><dd>Activity-based, play-led learning for children aged 2 to 6.</dd></div>
          <div data-reveal><dt>Community</dt><dd>Health awareness, social service and rural development.</dd></div>
        </dl>
      </section>

      <section className="section band-sand" aria-labelledby="promise-title">
        <div className="wrap promise">
          <h2 id="promise-title" data-reveal="lead">Before we accept a donation here, this page will show</h2>
          <ul className="plain-list" data-reveal>
            <li>The account name, exactly as registered</li>
            <li>The payment service that handles your details</li>
            <li>How and when you receive a receipt</li>
            <li>Any tax benefit, only if it has been officially approved</li>
          </ul>
        </div>
      </section>
    </>
  );
}
