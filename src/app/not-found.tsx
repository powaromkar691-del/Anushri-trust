import Link from "next/link";
import Footer from "@/components/window/footer";
import Header from "@/components/window/header";
import { TalkProvider } from "@/components/window/talk";
import { PageTop } from "@/components/window/vista";

export default function NotFound() {
  return (
    <div className="cnl-root">
      <TalkProvider>
        <Header />
        <main id="main-content" className="not-found">
          <PageTop title="We can’t find that page." sub="The address may be wrong, or the page may have moved." actions={<Link className="cnl-pill" href="/">Go to the homepage</Link>} />
        </main>
        <Footer />
      </TalkProvider>
    </div>
  );
}
