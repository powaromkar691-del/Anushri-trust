import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPage from "@/components/inner-page";
import { pageContent, trust } from "@/lib/site-content";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(pageContent).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = pageContent[slug];
  if (!page) return { title: "Page not found" };
  return {
    title: page.eyebrow + " — " + trust.shortName,
    description: page.description,
    alternates: { canonical: "/" + slug },
    openGraph: { title: page.title, description: page.description, images: [page.image] }
  };
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  if (!pageContent[slug]) notFound();
  return <InnerPage slug={slug} />;
}