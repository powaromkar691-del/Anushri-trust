"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { navigation, trust } from "@/lib/site-content";
import { Lockup } from "./brand";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const sentinel = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!sentinel.current) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1180px)");
    const close = () => { if (wide.matches) menu.current?.close(); };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const overPicture = pathname === "/" && !scrolled;
  const current = (href: string) => (pathname === href ? "page" as const : undefined);
  const close = () => menu.current?.close();

  return (
    <>
      <span ref={sentinel} className="header-sentinel" aria-hidden="true" />
      <header className="site-header" data-over={overPicture || undefined} data-scrolled={scrolled || undefined}>
        <div className="wrap header-row">
          <Link href="/" className="header-logo" aria-label="Anushri Charitable Trust, home"><Lockup /></Link>
          <nav className="header-nav" aria-label="Main">
            {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={current(item.href)}>{item.label}</Link>)}
          </nav>
          <Link className="btn btn-gold header-cta" href="/donate" aria-current={current("/donate")}>Support our work</Link>
          <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
            <Menu size={22} strokeWidth={1.6} aria-hidden="true" /> Menu
          </button>
        </div>
      </header>
      <dialog ref={menu} className="menu" aria-label="Menu" onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className="menu-inner">
          <div className="menu-top">
            <Link href="/" className="header-logo" aria-label="Anushri Charitable Trust, home" onClick={close}><Lockup /></Link>
            <button type="button" className="menu-button" onClick={close}><X size={22} strokeWidth={1.6} aria-hidden="true" /> Close</button>
          </div>
          <nav aria-label="Main">
            {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={current(item.href)} onClick={close}>{item.label}</Link>)}
          </nav>
          <div className="menu-actions">
            <Link className="btn btn-gold" href="/donate" onClick={close}>Support our work</Link>
            <a className="btn btn-outline" href={trust.phoneHref}><Phone size={17} strokeWidth={1.7} aria-hidden="true" /> {trust.phone}</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
