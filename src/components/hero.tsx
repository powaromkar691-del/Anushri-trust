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
 * Homepage gateway. The page opens on an arch; scrolling widens it until the visitor has
 * walked through into the courtyard, where the introduction is waiting.
 * The resting layout is pure CSS. JavaScript only adds the scroll distance and the
 * movement, so nothing shifts on load and nothing is lost without it.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { props: wide } = getImageProps({ src: pictures.wide.src, width: pictures.wide.width, height: pictures.wide.height, alt: pictures.wide.alt, sizes: "100vw", loading: "eager", fetchPriority: "high" });
  const { props: { srcSet: tallSet } } = getImageProps({ src: pictures.tall.src, width: pictures.tall.width, height: pictures.tall.height, alt: "", sizes: "92vw" });

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1000px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
      const el = root.current;
      if (!el) return;
      el.classList.add("is-staged");
      // Where the arch begins: the same line the stylesheet uses.
      const opening = () => parseFloat(getComputedStyle(el.querySelector(".gate-frame")!, "::before").height);
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true } })
        .to(".gate-title", { yPercent: -40, autoAlpha: 0, duration: 0.2 }, 0)
        .to(".gate-side", { autoAlpha: 0, duration: 0.14 }, 0)
        .fromTo(".gate-frame", { clipPath: () => `inset(${opening()}px 27% 0% 27% round ${Math.round(window.innerWidth * 0.23)}px ${Math.round(window.innerWidth * 0.23)}px 0px 0px)` }, { clipPath: "inset(0px 0% 0% 0% round 0px 0px 0px 0px)", duration: 0.6, ease: "power2.inOut" }, 0.04)
        .fromTo(".gate-picture", { x: 0, y: 0, xPercent: -15.5, yPercent: 12, scale: 1.32 }, { xPercent: 0, yPercent: 0, scale: 1, duration: 0.6, ease: "power2.inOut" }, 0.04)
        .fromTo(".gate-shade", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.45)
        .fromTo(".gate-intro-text", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: "power2.out" }, 0.56)
        .to({}, { duration: 0.2 }, 0.8);
      return () => el.classList.remove("is-staged");
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} className="gate">
      <div className="gate-stage">
        <h1 className="gate-title">Building brighter futures through education, care and humanity.</h1>
        <p className="gate-side gate-lead">Creating opportunities, nurturing young minds and strengthening communities through meaningful service.</p>
        <div className="gate-side gate-actions actions">
          <Link className="btn btn-light" href="/our-work">See our work</Link>
          <Link className="btn btn-outline" href="/about">About the Trust</Link>
        </div>
        <div className="gate-frame">
          <picture className="gate-picture">
            <source media="(max-width: 760px)" srcSet={tallSet} sizes="92vw" />
            {/* The optimised sources come from getImageProps. */}
            <img {...wide} alt={wide.alt} />
          </picture>
          <div className="gate-shade" />
        </div>
        <div className="gate-intro">
          <div className="gate-intro-text">
            <h2>A Trust rooted in Shahuwadi, working for rural children.</h2>
            <p>Anushri Charitable Trust was established in 2025 at Ganesh Nagar, Shahuwadi, in Kolhapur district. We work for quality education, health awareness, social service and rural development, with a special focus on children and students from rural areas.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
