"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, BookOpen, GraduationCap, HeartHandshake, Lightbulb, Phone, X } from "lucide-react";
import gsap from "gsap";
import Navigation, { SiteFooter } from "./navigation";
import { NumberTicker, Reveal, SectionIntro, ShimmerAction } from "./ui-collection";
import { demoImages, trust } from "@/lib/site-content";

function ParallaxPhoto({ src, alt, className = "", speed = 70 }: { src: string; alt: string; className?: string; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * -.5, speed * .5]);
  return (
    <div ref={ref} className={"parallax-photo " + className}>
      <motion.img src={src} alt={alt} style={{ y }} loading="lazy" />
    </div>
  );
}

function IntroExperience({ onEnter }: { onEnter: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!root.current || reduced) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline.fromTo(".intro-emblem-wrap", { opacity: 0, y: 18, scale: .94 }, { opacity: 1, y: 0, scale: 1, duration: 1 });
      timeline.fromTo(".intro-kicker", { opacity: 0, y: 12, letterSpacing: ".34em" }, { opacity: 1, y: 0, letterSpacing: ".19em", duration: .8 }, "-=.45");
      timeline.fromTo(".intro-wordmark", { opacity: 0, y: 34, filter: "blur(12px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1 }, "-=.3");
      timeline.fromTo(".intro-sanskrit, .intro-translation", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .7, stagger: .12 }, "-=.5");
      timeline.fromTo(".intro-bottom", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .8 }, "-=.25");
      gsap.to(".intro-halo", { rotate: 360, duration: 90, repeat: -1, ease: "none" });
      gsap.to(".intro-ambient-glow", { opacity: .72, scale: 1.08, duration: 7, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".intro-emblem", { y: -5, duration: 3.8, yoyo: true, repeat: -1, ease: "sine.inOut" });
    }, root);
    return () => context.revert();
  }, [reduced]);

  return (
    <motion.div ref={root} className="intro intro-cinematic intro-heritage" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.015, filter: "blur(8px)" }} transition={{ duration: .9, ease: [0.76, 0, .24, 1] }}>
      <div className="intro-cinematic-bg">
        <div className="intro-ambient-glow" />
        <div className="intro-halo"><span /><span /><span /><i /></div>
        <div className="intro-grain" />
      </div>
      <div className="intro-topline">
        <span>ANUSHRI CHARITABLE TRUST</span>
        <span>SHAHUWADI · EST. 2025</span>
      </div>
      <div className="intro-center">
        <div className="intro-emblem-wrap">
          <span className="intro-emblem-line" />
          <img className="intro-emblem" src="/brand/anushri-emblem.svg" alt="Anushri Trust emblem: traditional arch, lamp and open book" />
          <span className="intro-emblem-line" />
        </div>
        <span className="intro-kicker">EDUCATION · SERVICE · COMMUNITY</span>
        <h1 className="intro-wordmark"><span>ANUSHRI</span><small>CHARITABLE TRUST</small></h1>
        <p className="intro-sanskrit">मानवसेवा माधवसेवा</p>
        <p className="intro-translation">SERVICE TO HUMANITY IS SERVICE TO GOD</p>
        <div className="intro-bottom">
          <p>Growing brighter futures through education, care and opportunity for our communities.</p>
          <button className="intro-enter" onClick={onEnter}>
            <span>EXPLORE THE TRUST</span><ArrowUpRight size={16} />
          </button>
        </div>
      </div>
      <div className="intro-footerline">
        <span>ROOTED IN SHAHUWADI, MAHARASHTRA</span>
        <span>A PURPOSE THAT GROWS</span>
      </div>
    </motion.div>
  );
}

function GalleryPreview({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <div className="gallery-grid">
      {demoImages.slice(0, 5).map((image, index) => (
        <button className="gallery-tile" key={image.src} type="button" onClick={() => onOpen(index)} aria-label={"Open image: " + image.label}>
          <img src={image.src} alt={image.alt} loading="lazy" />
          <span>{image.label}</span>
        </button>
      ))}
    </div>
  );
}

function ImageLightbox({ image, onClose }: { image: (typeof demoImages)[number] | null; onClose: () => void }) {
  useEffect(() => {
    if (!image) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [image, onClose]);
  return (
    <AnimatePresence>
      {image ? (
        <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={image.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close image"><X /></button>
          <motion.img src={image.src} alt={image.alt} initial={{ scale: .96 }} animate={{ scale: 1 }} onClick={(event) => event.stopPropagation()} />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function HomeExperience() {
  const [entered, setEntered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const currentImage = lightboxIndex === null ? null : demoImages[lightboxIndex];

  useEffect(() => {
    if (!entered) document.body.classList.add("intro-open");
    else document.body.classList.remove("intro-open");
    return () => document.body.classList.remove("intro-open");
  }, [entered]);

  return (
    <div className="site-wrap">
      <motion.div className="page-progress" style={{ scaleX: progress }} />
      <Navigation />
      <main id="main-content">
        <section className="home-hero">
          <div className="home-hero-media">
            <ParallaxPhoto src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=2400&q=90" alt="Students learning together in a bright classroom" speed={90} />
          </div>
          <div className="home-hero-shade" />
          <div className="home-hero-content">
            <span className="photo-note">Illustrative educational photography</span>
            <span className="eyebrow" style={{ color: "#e3b497", marginTop: 26 }}>Anushri Charitable Trust · Shahuwadi</span>
            <h1>Education.<br />Opportunity.<br /><em>A life of purpose.</em></h1>
            <p>Rooted in service. Focused on children. Working towards a future in which learning and opportunity reach further into our communities.</p>
            <div className="home-hero-actions">
              <ShimmerAction href="/about">Discover the Trust <ArrowUpRight size={15} /></ShimmerAction>
              <Link className="btn btn-outline" href="/academy">Explore our institutions <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div className="hero-aside">Service to humanity is service to God</div>
          <div className="hero-index">01 / A commitment to possibility</div>
        </section>

        <section className="section trust-intro">
          <div className="container trust-intro-grid">
            <Reveal>
              <span className="eyebrow">Why we exist</span>
              <h2 className="display">A future is built<br />one act of <em>care</em><br />at a time.</h2>
              <p className="trust-intro-copy">Established in 2025, {trust.name} works to promote quality education, health awareness, social service and rural development, with a special focus on children and students from rural areas.</p>
              <p className="trust-intro-copy">Our guiding belief is simple: service to humanity is service to God. We carry that belief into the way we think about learning, opportunity and the wellbeing of our communities.</p>
              <Link className="text-link" href="/about">The story of the Trust <ArrowUpRight size={15} /></Link>
            </Reveal>
            <Reveal delay={.12}>
              <ParallaxPhoto className="trust-intro-image" src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1500&q=85" alt="A student focused on learning and reading" speed={55} />
              <div className="image-caption">A learning journey begins with the right support · Illustrative image</div>
            </Reveal>
          </div>
          <div className="container" style={{ marginTop: 70 }}>
            <div className="values-band">
              {["Quality education", "Health awareness", "Social service", "Rural development"].map((item, i) => (
                <div className="value-item" key={item}><small>0{i + 1}</small><strong>{item}</strong></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section governance">
          <div className="container">
            <SectionIntro eyebrow="Leadership & stewardship" title="Guided by commitment." copy="The Trust is led by its governing body. Additional member profiles will be included when the remaining official details and approved portraits are provided." />
            <div className="leaders-grid">
              <Reveal>
                <article className="leader-card">
                  <div className="leader-photo" aria-label="Portrait to be provided">SD</div>
                  <div className="leader-info"><small>President</small><h3>{trust.president}</h3></div>
                </article>
              </Reveal>
              <Reveal delay={.1}>
                <article className="leader-card">
                  <div className="leader-photo" aria-label="Portrait to be provided">RD</div>
                  <div className="leader-info"><small>Secretary</small><h3>{trust.secretary}</h3></div>
                </article>
              </Reveal>
            </div>
            <p className="leader-note">Portraits and other governing-body members will be added after the Trust supplies approved photographs and verified designations.</p>
          </div>
        </section>

        <section className="section institutions">
          <div className="container">
            <SectionIntro eyebrow="Two institutions · One purpose" title="Where learning takes shape." copy="From academic preparation through the school years to joyful discovery in early childhood, Anushri brings together two distinct learning environments." />
            <div className="institution-grid">
              <Reveal>
                <Link className="institution-card" href="/academy">
                  <img src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1500&q=85" alt="Students studying together in a classroom" loading="lazy" />
                  <span className="demo-photo-tag">Illustrative photograph</span>
                  <div className="institution-card-content">
                    <small>Malkapur · Standards 1–12</small>
                    <h3>Anushri Educational Academy</h3>
                    <p>School learning, structured preparation and guidance for competitive examinations.</p>
                    <span className="text-link">Explore the Academy <ArrowUpRight size={14} /></span>
                  </div>
                </Link>
              </Reveal>
              <Reveal delay={.12}>
                <Link className="institution-card" href="/school">
                  <img src="https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=1500&q=85" alt="Young children learning through a classroom activity" loading="lazy" />
                  <div className="institution-card-content">
                    <small>Shahuwadi · Ages 2–6</small>
                    <h3>Bal Sanskar & Brain Development School</h3>
                    <p>Play Group to Senior KG, with activity-based learning, discovery and values.</p>
                    <span className="text-link">Explore the School <ArrowUpRight size={14} /></span>
                  </div>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section impact">
          <div className="container impact-grid">
            <Reveal className="impact-intro">
              <span className="eyebrow">Academy · Learning outcomes</span>
              <h2>Progress made possible through guidance.</h2>
              <p>These figures relate to the Academy&apos;s stated teaching experience and the SSC 2025 result information supplied by the Trust.</p>
            </Reveal>
            <div>
              <div className="impact-stats">
                <div className="impact-stat"><NumberTicker value={10} suffix="+" label="years teaching experience" /><small>Years of teaching experience</small></div>
                <div className="impact-stat"><NumberTicker value={1000} suffix="+" label="students guided" /><small>Students guided</small></div>
                <div className="impact-stat"><NumberTicker value={100} suffix="%" label="SSC 2025 result" /><small>SSC 2025 result</small></div>
                <div className="impact-stat"><NumberTicker value={22} label="distinction students" /><small>Distinction · SSC 2025</small></div>
              </div>
              <div className="results-strip"><span><b>41</b> First Class</span><span><b>25</b> Second Class</span><span><b>88</b> Total students in supplied breakdown</span><Link className="text-link" href="/academy">Academy details <ArrowUpRight size={13} /></Link></div>
            </div>
          </div>
        </section>

        <section className="section work">
          <div className="container">
            <SectionIntro eyebrow="Our work & focus" title="Education is the beginning, not the boundary." copy="The Trust&apos;s stated mission reaches beyond classrooms into awareness, service and the development of rural communities." />
            <div className="work-grid">
              <Reveal><article className="work-card"><small>01 / Learning</small><div><h3>Learning that opens doors.</h3><p>Academic support, school education and guidance that helps children and students build the confidence to take their next step.</p></div><BookOpen size={24} strokeWidth={1.3} /></article></Reveal>
              <Reveal delay={.08}><article className="work-card"><small>02 / Early years</small><div><h3>Curiosity with care.</h3><p>Play-led activities, brain-development experiences and values for the formative years of childhood.</p></div><Lightbulb size={24} strokeWidth={1.3} /></article></Reveal>
              <Reveal delay={.16}><article className="work-card"><small>03 / Community</small><div><h3>Wellbeing beyond the classroom.</h3><p>Health awareness and social service are among the Trust&apos;s stated areas of focus.</p></div><HeartHandshake size={24} strokeWidth={1.3} /></article></Reveal>
              <Reveal delay={.24}><article className="work-card"><small>04 / Rural development</small><div><h3>Opportunity closer to home.</h3><p>A special focus on rural children and students, and on contributing to the overall development of society.</p></div><GraduationCap size={24} strokeWidth={1.3} /></article></Reveal>
            </div>
            <div style={{ marginTop: 35 }}><Link className="text-link" href="/our-work">Explore our areas of work <ArrowUpRight size={14} /></Link></div>
          </div>
        </section>

        <section className="section gallery-section">
          <div className="container">
            <SectionIntro eyebrow="Moments of learning" title="A gallery waiting for its stories." copy="This initial visual preview uses illustrative stock photographs. The Trust&apos;s approved photographs and videos will replace these images in the published gallery." />
            <GalleryPreview onOpen={(index) => setLightboxIndex(index)} />
            <p className="gallery-footnote">Illustrative photography from Unsplash · Not actual photographs of Anushri students, staff or activities.</p>
            <div style={{ marginTop: 32 }}><Link className="text-link" href="/gallery">Explore the gallery <ArrowUpRight size={14} /></Link></div>
          </div>
        </section>

        <section className="contact-band">
          <div className="container">
            <span className="eyebrow">Begin a conversation</span>
            <h2>Every meaningful journey starts with a conversation.</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <ShimmerAction href="/contact" light>Contact the Trust <ArrowUpRight size={15} /></ShimmerAction>
              <a className="btn btn-outline" href={trust.phoneHref}><Phone size={14} /> {trust.phone}</a>
            </div>
          </div>
        </section>
        <SiteFooter />
      </main>
      <ImageLightbox image={currentImage} onClose={() => setLightboxIndex(null)} />
      <AnimatePresence>{!entered ? <IntroExperience onEnter={() => setEntered(true)} /> : null}</AnimatePresence>
    </div>
  );
}