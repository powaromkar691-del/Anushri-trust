import type { ReactNode } from "react";
import Cta from "@/components/window/cta";
import Footer from "@/components/window/footer";
import Header from "@/components/window/header";
import WindowMotion from "@/components/window/motion";
import { TalkProvider } from "@/components/window/talk";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="cnl-root">
      <TalkProvider>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
          <Cta />
        </main>
        <Footer />
        <WindowMotion />
      </TalkProvider>
    </div>
  );
}
