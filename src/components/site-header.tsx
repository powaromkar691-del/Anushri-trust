"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, Phone, X } from "lucide-react";
import { academy, navigation, school, trust } from "@/lib/site-content";
import { Emblem, Lockup, StackedLockup } from "./brand";

const left = navigation.slice(0, 4);
const right = navigation.slice(4);
const institutions = ["/academy", "/school"];

/**
 * Wide screens: links split either side of a hanging emblem.
 * Tablets: lockup and a menu button. Phones: a thumb-reach bar for calling, writing and the menu.
 */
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
    const onChange = () => { if (wide.matches) menu.current?.close(); };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const current = (href: string) => (pathname === href ? "page" as const : undefined);
  const open = () => menu.current?.showModal();
  const close = () => menu.current?.close();
  const links = (items: readonly { label: string; href: string }[]) => items.map((item) => <Link key={item.href} href={item.href} aria-current={current(item.href)}>{item.label}</Link>);

  return (
    <>
      <span ref={sentinel} className="header-sentinel" aria-hidden="true" />
      <header className="site-header" data-scrolled={scrolled || undefined}>
        <div className="wrap header-row">
          <Link href="/" className="header-logo" aria-label="Anushri Charitable Trust, home"><Lockup /></Link>
          <nav className="header-nav" aria-label="Main">
            <div>{links(left)}</div>
            <Link href="/" className="pendant" aria-label="Anushri Charitable Trust, home"><StackedLockup /></Link>
            <div>
              {links(right)}
              <Link className="btn btn-light header-cta" href="/donate" aria-current={current("/donate")}>Support our work</Link>
            </div>
          </nav>
          <button type="button" className="menu-button" aria-haspopup="dialog" onClick={open}><Menu size={22} strokeWidth={1.6} aria-hidden="true" /> Menu</button>
        </div>
      </header>

      <nav className="thumb-bar" aria-label="Quick actions">
        <a href={trust.phoneHref}><Phone size={20} strokeWidth={1.7} aria-hidden="true" /> Call</a>
        <Link href="/contact" aria-current={current("/contact")}><Mail size={20} strokeWidth={1.7} aria-hidden="true" /> Write</Link>
        <button type="button" aria-haspopup="dialog" onClick={open}><Menu size={20} strokeWidth={1.7} aria-hidden="true" /> Menu</button>
      </nav>

      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="menu-inner">
          <div className="menu-top">
            <Link href="/" className="header-logo" aria-label="Anushri Charitable Trust, home" onClick={close}><Lockup /></Link>
            <button type="button" className="menu-button menu-close" onClick={close}><X size={22} strokeWidth={1.6} aria-hidden="true" /> Close</button>
          </div>
          <nav aria-label="Main">
            <div className="menu-pair">
              <Link href="/academy" aria-current={current("/academy")} onClick={close}><span>Academy</span><small>{academy.place}, Standards 1 to 12</small></Link>
              <Link href="/school" aria-current={current("/school")} onClick={close}><Emblem /><span>Bal Sanskar</span><small>{school.place}, ages 2 to 6</small></Link>
            </div>
            <div className="menu-list">
              {navigation.filter((item) => !institutions.includes(item.href)).map((item) => <Link key={item.href} href={item.href} aria-current={current(item.href)} onClick={close}>{item.label}</Link>)}
            </div>
          </nav>
          <div className="menu-actions">
            <Link className="btn btn-light" href="/donate" onClick={close}>Support our work</Link>
            <a className="btn btn-outline" href={trust.phoneHref}>Call {trust.phone}</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
