import { Pill } from "@/components/window/pill";
import { AppCard, PageTop, Vista } from "@/components/window/vista";
import { trust } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/donate", "Support Anushri Charitable Trust, Shahuwadi", `How to support Anushri Charitable Trust, Shahuwadi. Online donations are not open yet; please call ${trust.phone} to talk about helping.`);

export default function DonatePage() {
  return (
    <>
      <PageTop title={"Help a child learn\nclose to home."} sub="Your support would go towards the Trust’s aims: education, health awareness, social service and rural development."
        actions={<><Pill label={"Call " + trust.phone} href={trust.phoneHref} /><Pill label="Write to us" talk={3} tone="ghost" /></>}>
        <Vista picture="wide" className="cnl-hero-vista" position="62% 45%" priority>
          <AppCard title="Online donations are not open yet">
            <p className="card-text">We are not accepting UPI, card or bank payments through this website. We will open them only when the Trust’s account and payment service have been verified.</p>
            <p className="card-text">Until then, please do not send money to any UPI ID, QR code or account that claims to be ours unless you have confirmed it with us by phone.</p>
          </AppCard>
        </Vista>
      </PageTop>
      <section className="cnl-stats">
        <h2 className="cnl-h2" data-reveal="">What support makes room for</h2>
        <dl className="cnl-stat-grid is-words is-three">
          <div className="cnl-stat" data-reveal=""><dt>Learning</dt><dd>School support and examination guidance for students at the Academy.</dd></div>
          <div className="cnl-stat" data-reveal=""><dt>Early years</dt><dd>Activity-based, play-led learning for children aged 2 to 6.</dd></div>
          <div className="cnl-stat" data-reveal=""><dt>Community</dt><dd>Health awareness, social service and rural development.</dd></div>
        </dl>
      </section>
      <section className="split" aria-labelledby="promise-title">
        <div className="split-copy"><h2 className="cnl-h2" id="promise-title" data-reveal="">Before we accept a donation here</h2><p data-reveal="">This page will show each of these, clearly and in full.</p></div>
        <Vista picture="dusk" className="split-vista" position="60% 50%"><AppCard title="What you will see"><ul className="card-rows"><li>The account name, exactly as registered</li><li>The payment service that handles your details</li><li>How and when you receive a receipt</li><li>Any tax benefit, only if officially approved</li></ul></AppCard></Vista>
      </section>
    </>
  );
}
