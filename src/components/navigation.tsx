"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Facebook, Instagram, Linkedin, Menu, X, Youtube } from "lucide-react";
import { navigation, trust } from "@/lib/site-content";

export function BrandLockup({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Anushri Charitable Trust home" className={"brand-lockup" + (light ? " brand-lockup-light" : "")}>
      <img src="/brand/anushri-lockup.svg" alt="Anushri Charitable Trust, Shahuwadi — Manava Seva, Madhava Seva" />
    </Link>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [institutionsOpen, setInstitutionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header className={"site-nav" + (scrolled ? " is-scrolled" : "")}>
        <div className="container site-nav-inner">
          <BrandLockup />
          <nav className="nav-links" aria-label="Main navigation">
            {navigation.map((item) => item.children ? (
              <div className="nav-dropdown" key={item.label}>
                <button className="nav-trigger" type="button" aria-expanded={institutionsOpen} onClick={() => setInstitutionsOpen((v) => !v)}>
                  {item.label} <ChevronDown size={13} />
                </button>
                <AnimatePresence>
                  {institutionsOpen ? (
                    <motion.div className="nav-dropdown-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: .2 }}>
                      {item.children.map((child) => (
                        <Link href={child.href} key={child.href} onClick={() => setInstitutionsOpen(false)}>
                          <strong>{child.label}</strong><small>{child.description}</small>
                        </Link>
                      ))}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </nav>
          <Link className="btn nav-cta nav-cta-desktop" href="/donate">Donate <ArrowUpRight size={14} /></Link>
          <button className="nav-mobile-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav className="mobile-menu" aria-label="Mobile navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .22 }}>
            <div className="mobile-menu-mark"><BrandLockup /></div>
            {navigation.flatMap((item) => item.children
              ? [
                  <Link href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>{item.label}</Link>,
                  ...item.children.map((child) => <Link className="mobile-menu-sub-link" href={child.href} key={child.href} onClick={() => setMenuOpen(false)}>{child.label}</Link>)
                ]
              : [<Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>])}
            <Link className="btn btn-copper" href="/donate" onClick={() => setMenuOpen(false)}>Donate to the Trust <ArrowUpRight size={15} /></Link>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandLockup light />
            <p>Service is not a gesture. It is a way of seeing the world.</p>
            <div className="social-row" aria-label="Official social media links will be added when supplied by the Trust">
              <span className="social-icon pending" title="Official Instagram profile to be added"><Instagram size={16} /></span>
              <span className="social-icon pending" title="Official Facebook profile to be added"><Facebook size={16} /></span>
              <span className="social-icon pending" title="Official YouTube channel to be added"><Youtube size={16} /></span>
              <span className="social-icon pending" title="Official LinkedIn profile to be added"><Linkedin size={16} /></span>
            </div>
          </div>
          <div className="footer-col">
            <small>Explore</small>
            <Link href="/about">The Trust</Link>
            <Link href="/our-work">Our work</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <small>Institutions</small>
            <Link href="/academy">Educational Academy</Link>
            <Link href="/school">Bal Sanskar School</Link>
            <Link href="/donate">Support the Trust</Link>
          </div>
          <div className="footer-col">
            <small>Find us</small>
            <p>{trust.address}</p>
            <a href={trust.phoneHref}>{trust.phone}</a>
            <p>Official email and social profiles will be added when provided.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {trust.name}. All rights reserved.</span>
          <span>{trust.sanskritMotto} · {trust.motto}</span>
        </div>
      </div>
    </footer>
  );
}