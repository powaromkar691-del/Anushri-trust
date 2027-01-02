import type { Metadata } from "next";
import Ceremony from "@/components/ceremony/ceremony";
import SiteLayout from "../(site)/layout";
import HomePage, { metadata as home } from "../(site)/page";

/* Opened once, on the day. Nothing links here, and visitors at "/" never meet the curtain. */
export const metadata: Metadata = { ...home, robots: { index: false, follow: false } };

export default function InaugurationPage() {
  return <Ceremony><SiteLayout><HomePage /></SiteLayout></Ceremony>;
}
