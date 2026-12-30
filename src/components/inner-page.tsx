"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CreditCard, Phone, Smartphone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Navigation, { SiteFooter } from "./navigation";
import ContactForm from "./contact-form";
import { academy, demoImages, pageContent, school, trust } from "@/lib/site-content";
import { supabase } from "@/lib/supabase";
import { SectionIntro } from "./ui-collection";

type GalleryMedia = {
  src: string;
  alt: string;
  category: string;
  label: string;
  media_type: "image" | "video";
};

function GalleryBrowser() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<GalleryMedia | null>(null);
  const [liveItems, setLiveItems] = useState<GalleryMedia[]>([]);
  useEffect(() => {
    let mounted = true;
    async function loadApprovedMedia() {
      const client = supabase;
      if (!client) return;
      const { data, error } = await client
        .from("gallery_assets")
        .select("id, storage_path, alt_text, caption, institution, media_type")
        .eq("approved_for_publication", true)
        .order("sort_order", { ascending: true });
      if (error || !data || !mounted) return;
      const assets: GalleryMedia[] = data.map((asset) => ({
        src: client.storage.from("trust-gallery-public").getPublicUrl(asset.storage_path).data.publicUrl,
        alt: asset.alt_text,
        category: asset.institution,
        label: asset.caption || asset.institution,
        media_type: asset.media_type === "video" ? "video" : "image"
      }));
      if (mounted && assets.length) setLiveItems(assets);
    }
    void loadApprovedMedia();
    return () => { mounted = false; };
  }, []);
  const demoItems: GalleryMedia[] = demoImages.map((item) => ({ ...item, media_type: "image" }));
  const items = liveItems.length ? liveItems : demoItems;
  const filters = ["All", ...Array.from(new Set(items.map((item) => item.category)))];
  const visible = filter === "All" ? items : items.filter((item) => item.category === filter);
  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filter gallery">
        {filters.map((name) => <button className={filter === name ? "filter-chip active" : "filter-chip"} key={name} onClick={() => setFilter(name)}>{name}</button>)}
      </div>
      <div className="gallery-full">
        {visible.map((item) => (
          <button className="gallery-tile" key={item.src} onClick={() => setActive(item)} aria-label={"View " + item.label}>
            {item.media_type === "video"
              ? <video src={item.src} muted playsInline preload="metadata" />
              : <img src={item.src} alt={item.alt} loading="lazy" />}
            <span>{item.media_type === "video" ? "▶ " : ""}{item.label}</span>
          </button>
        ))}
      </div>
      <p className="gallery-footnote">{liveItems.length ? "Approved Anushri gallery photographs and videos." : "Illustrative Unsplash stock photography. These are not actual Anushri students, staff or Trust activities."}</p>
      <AnimatePresence>
        {active ? <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={active.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close"><X /></button>
          {active.media_type === "video"
            ? <video src={active.src} controls autoPlay playsInline onClick={(event) => event.stopPropagation()} />
            : <img src={active.src} alt={active.alt} onClick={(event) => event.stopPropagation()} />}
        </motion.div> : null}
      </AnimatePresence>
    </>
  );
}
function ExtraInstitutionContent({ slug }: { slug: string }) {
  if (slug === "academy") {
    return (
      <>
        <div className="inner-list">
          {academy.mediums.map((item) => <div className="inner-list-item" key={item}>{item}</div>)}
          {academy.preparation.map((item) => <div className="inner-list-item" key={item}>{item} guidance</div>)}
        </div>
        <div className="academy-experience-stats">
          <div><strong>10+</strong><span>Years of teaching experience</span></div>
          <div><strong>1,000+</strong><span>Students guided</span></div>
        </div>
        <div className="page-callout">
          <span className="eyebrow">SSC 2025 · Results supplied by the Trust</span>
          <h2>100% result</h2>
          <p>22 students achieved Distinction, 41 achieved First Class and 25 achieved Second Class in the supplied SSC 2025 breakdown.</p>
          <div className="results-strip" style={{ color: "rgba(242,238,231,.7)" }}>
            <span><b style={{ color: "white" }}>22</b> Distinction</span><span><b style={{ color: "white" }}>41</b> First Class</span><span><b style={{ color: "white" }}>25</b> Second Class</span>
          </div>
        </div>
        <div style={{ marginTop: 46 }}>
          <SectionIntro eyebrow="The learning environment" title="Structure, attention and guidance." copy="The Academy&apos;s stated approach includes experienced teaching staff, smart classrooms, regular tests, study materials and personal attention." />
          <div className="work-grid">
            {academy.features.map((item, i) => <div className="work-card compact-card" key={item}><small>0{i + 1}</small><h3>{item}</h3></div>)}
          </div>
        </div>
      </>
    );
  }
  if (slug === "school") {
    return (
      <>
        <div className="inner-list">
          {school.stages.map((item) => <div className="inner-list-item" key={item}>{item}</div>)}
        </div>
        <div className="page-callout">
          <span className="eyebrow">Early years · Ages 2–6</span>
          <h2>A thoughtful start to learning.</h2>
          <p>The School focuses on activity-based learning, brain-development activities, learning through play, values and personality development.</p>
        </div>
      </>
    );
  }
  return null;
}

export default function InnerPage({ slug }: { slug: string }) {
  const content = pageContent[slug];
  if (!content) return null;
  return (
    <div className="site-wrap">
      <Navigation />
      <main id="main-content">
        <section className="inner-hero">
          <img src={content.image} alt="" fetchPriority="high" />
          <div className="inner-hero-content">
            <span className="photo-note">Illustrative photography · {content.eyebrow}</span>
            <span className="eyebrow" style={{ color: "#e3b497", marginTop: 24 }}>{content.eyebrow}</span>
            <h1>{content.title}</h1>
            <p>{content.description}</p>
          </div>
        </section>
        <section className="inner-content">
          <div className="container-narrow">
            <div className="inner-copy">
              {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {content.bullets ? <div className="inner-list">{content.bullets.map((item) => <div key={item} className="inner-list-item">{item}</div>)}</div> : null}
            </div>

            {slug === "about" ? (
              <div className="page-callout">
                <span className="eyebrow">Governing body</span>
                <h2>Leadership and stewardship</h2>
                <p><strong>President:</strong> {trust.president}</p>
                <p><strong>Secretary:</strong> {trust.secretary}</p>
                <p>Other governing body members will be added when the Trust provides their names, designations and approved portraits.</p>
              </div>
            ) : null}

            {slug === "academy" || slug === "school" ? <ExtraInstitutionContent slug={slug} /> : null}

            {slug === "our-work" ? (
              <div className="work-grid" style={{ marginTop: 42 }}>
                <article className="work-card"><small>01 / Education</small><h3>Quality learning</h3><p>Promoting access to educational support for children and students, particularly in rural areas.</p></article>
                <article className="work-card"><small>02 / Awareness</small><h3>Health awareness</h3><p>Health awareness is one of the Trust&apos;s stated areas of work. Specific programmes will be added when documented.</p></article>
                <article className="work-card"><small>03 / Service</small><h3>Social service</h3><p>A commitment to service and the wellbeing of the communities the Trust seeks to support.</p></article>
                <article className="work-card"><small>04 / Development</small><h3>Rural development</h3><p>Supporting the wider development of society, with a particular focus on rural communities.</p></article>
              </div>
            ) : null}

            {slug === "gallery" ? <GalleryBrowser /> : null}

            {slug === "contact" ? (
              <>
                <div className="contact-details">
                  <div className="contact-detail"><small>Call the Trust</small><a href={trust.phoneHref}>{trust.phone}</a></div>
                  <div className="contact-detail"><small>Visit</small><p>{trust.address}</p></div>
                </div>
                <div className="page-callout">
                  <span className="eyebrow">Write to us</span>
                  <h2>Tell us what you would like to know.</h2>
                  <p>The enquiry form will send messages once the Trust&apos;s Supabase project is connected. Until then, please use the phone number above.</p>
                  <ContactForm />
                </div>
              </>
            ) : null}

            {slug === "donate" ? (
              <div className="donation-options">
                <div className="donation-option"><Smartphone size={25} /><h3>UPI</h3><p>Google Pay, PhonePe, BHIM and supported UPI apps will be available after payment-gateway onboarding.</p><span className="status-pill">Setup pending</span></div>
                <div className="donation-option"><CreditCard size={25} /><h3>Debit & credit cards</h3><p>Secure card checkout will be enabled after the Trust&apos;s merchant account and verification details are approved.</p><span className="status-pill">Setup pending</span></div>
                <div className="page-callout" style={{ gridColumn: "1 / -1", marginTop: 8 }}>
                  <h2>Donate responsibly.</h2>
                  <p>Bank details, payment-gateway credentials and donation-related legal documents have not yet been provided. No payment is currently accepted through this preview. We will not display an unverified UPI ID or claim tax-deductibility without the Trust&apos;s verified approvals.</p>
                  <Link className="text-link" href="/contact">Contact the Trust <ArrowUpRight size={14} /></Link>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <section className="contact-band">
          <div className="container">
            <span className="eyebrow">Anushri Charitable Trust · Shahuwadi</span>
            <h2>Service to humanity is service to God.</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link className="btn btn-light" href="/contact">Contact the Trust <ArrowUpRight size={15} /></Link>
              <a className="btn btn-outline" href={trust.phoneHref}><Phone size={14} /> {trust.phone}</a>
            </div>
          </div>
        </section>
        <SiteFooter />
      </main>
    </div>
  );
}