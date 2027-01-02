import Link from "next/link";
import { ChevronRight } from "lucide-react";
import PhotoAccordion from "@/components/live/photo-accordion";
import TwoPlaces from "@/components/live/two-places";
import StructuredData from "@/components/structured-data";
import Admissions from "@/components/window/admissions";
import Beliefs from "@/components/window/beliefs";
import Finder from "@/components/window/finder";
import HeroChat from "@/components/window/hero-chat";
import ExamMarquee from "@/components/window/marquee";
import { Pill } from "@/components/window/pill";
import Stats from "@/components/window/stats";
import Story from "@/components/window/story";
import { PageTop, Vista } from "@/components/window/vista";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/", "Anushri Charitable Trust, Shahuwadi | School and Academy", "Anushri Charitable Trust, Shahuwadi, District Kolhapur: Bal Sanskar school for ages 2 to 6, Academy in Malkapur for Standards 1 to 12, and social service.");

export default function HomePage() {
  return (
    <>
      <StructuredData page="home" />
      <PageTop title={"Building brighter futures through\neducation, care and humanity."} sub="Creating opportunities, nurturing young minds and strengthening communities through meaningful service."
        badge={<Link className="cnl-badge" href="/about"><span className="cnl-badge-dot" aria-hidden="true" />Rooted in Shahuwadi since 2025 <ChevronRight className="cnl-svg" size={14} aria-hidden="true" /></Link>}
        actions={<Pill label="Talk to us" talk />}>
        <Vista picture="wide" className="cnl-hero-vista is-tall" position="62% 45%" priority><HeroChat /></Vista>
      </PageTop>
      <ExamMarquee />
      <TwoPlaces />
      <Admissions />
      <Finder />
      <Story />
      <Stats title="Every SSC student passed." source="Figures as supplied by the Academy." items={[
        { value: 100, suffix: "%", label: "SSC result in 2025" },
        { value: 22, label: "Earned Distinction", note: "Of 88 students" },
        { value: 1000, suffix: "+", label: "Students guided by the Academy" },
        { value: 10, suffix: "+", label: "Years of teaching experience" }
      ]} />
      <PhotoAccordion />
      <Beliefs />
    </>
  );
}
