import type { ReactNode } from "react";
import ScrollMotion from "@/components/scroll-motion";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <SiteFooter />
      <ScrollMotion />
    </>
  );
}
