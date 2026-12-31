"use client";

import { useRef } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { pictures } from "@/lib/site-content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Homepage opening scene. The full-width picture closes into the emblem's arch while
 * the headline hands over to the introduction. The scene uses CSS sticky, not pinning,
 * so native scrolling is untouched. Phones, short windows and reduced motion get the
 * same content as two ordinary stacked sections.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { props: wide } = getImageProps({ src: pictures.wide.src, width: pictures.wide.width, height: pictures.wide.height, alt: pictures.wide.alt, sizes: "100vw", loading: "eager", fetchPriority: "high" });
  const { props: { srcSet: tallSet } } = getImageProps({ src: pictures.tall.src, width: pictures.tall.width, height: pictures.tall.height, alt: "", sizes: "100vw" });

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1000px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const el = root.current;
      if (!el) return;
      el.classList.add("is-staged");
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true } })
        .to(".hero-copy", { yPercent: -14, autoAlpha: 0, duration: 0.24 }, 0)
        .to(".hero-shade", { opacity: 0, duration: 0.4 }, 0.12)
        .fromTo(".hero-frame", { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)" }, { clipPath: "inset(17% 6% 0% 55% round 19.5vw 19.5vw 0vw 0vw)", duration: 0.62, ease: "power2.inOut" }, 0.08)
        .fromTo(".hero-picture", { scale: 1 }, { scale: 1.07, duration: 0.8 }, 0)
        .fromTo(".hero-intro-text", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: "power2.out" }, 0.5)
        .to({}, { duration: 0.2 }, 0.8);
      return () => el.classList.remove("is-staged");
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} className="hero">
      <div className="hero-stage">
        <div className="hero-top">
          <div className="hero-frame">
            <picture className="hero-picture">
              <source media="(max-width: 760px)" srcSet={tallSet} sizes="100vw" />
              <img {...wide} alt={wide.alt} />
            </picture>
            <div className="hero-shade" />
          </div>
          <div className="hero-copy wrap">
            <h1>Building brighter futures through education, care and humanity.</h1>
            <p>Creating opportunities, nurturing young minds and strengthening communities through meaningful service.</p>
            <div className="actions">
              <Link className="btn btn-gold" href="/our-work">See our work</Link>
              <Link className="btn btn-outline" href="/about">About the Trust</Link>
            </div>
          </div>
        </div>
        <div className="hero-intro">
          <div className="wrap">
            <div className="hero-intro-text">
              <h2>A Trust rooted in Shahuwadi, working for rural children.</h2>
              <p>Anushri Charitable Trust was established in 2025 at Ganesh Nagar, Shahuwadi, in Kolhapur district. We work for quality education, health awareness, social service and rural development, with a special focus on children and students from rural areas.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
