"use client";

import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Lockup } from "@/components/brand";
import { navigation, trust } from "@/lib/site-content";
import { Pill } from "./pill";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const links = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > 640 && y - last > 6) setHidden(true);
      else if (last - y > 6 || y < 640) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const glide = (event: PointerEvent<HTMLElement> | FocusEvent<HTMLElement>) => {
    const el = event.currentTarget;
    links.current?.style.setProperty("--cnl-lx", el.offsetLeft + "px");
    links.current?.style.setProperty("--cnl-lw", el.offsetWidth + "px");
    links.current?.style.setProperty("--cnl-lo", "1");
  };
  const settle = () => links.current?.style.setProperty("--cnl-lo", "0");
  const current = (href: string) => (pathname === href ? "page" as const : undefined);
  const close = () => sheet.current?.close();

  return (
    <header className={"cnl-nav" + (scrolled ? " is-scrolled" : "") + (hidden ? " is-hidden" : "")} onFocus={() => setHidden(false)}>
      <Link className="cnl-brand" href="/" aria-label="Anushri Charitable Trust, home"><Lockup /></Link>
      <nav className="cnl-links" ref={links} aria-label="Main" onPointerLeave={settle}>
        {navigation.map((item) => <Link key={item.href} className="cnl-link" href={item.href} aria-current={current(item.href)} onPointerEnter={glide} onFocus={glide} onBlur={settle}>{item.label}</Link>)}
      </nav>
      <div className="cnl-nav-end">
        <Link className="cnl-signin" href="/donate" aria-current={current("/donate")}>Support us</Link>
        <Pill label="Talk to us" talk />
        <button type="button" className="cnl-burger" aria-label="Open menu" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()}><Menu size={20} aria-hidden="true" /></button>
      </div>
      <dialog ref={sheet} className="sheet" aria-label="Menu">
        <div className="sheet-top">
          <Link className="cnl-brand" href="/" aria-label="Anushri Charitable Trust, home" onClick={close}><Lockup /></Link>
          <button type="button" className="cnl-burger" aria-label="Close menu" onClick={close}><X size={20} aria-hidden="true" /></button>
        </div>
        <nav aria-label="Main">
          {[...navigation, { label: "Support us", href: "/donate" }].map((item, index) => <Link key={item.href} href={item.href} aria-current={current(item.href)} style={{ animationDelay: 40 + index * 35 + "ms" }} onClick={close}>{item.label}</Link>)}
        </nav>
        <a className="cnl-run" href={trust.phoneHref}>Call {trust.phone}</a>
      </dialog>
    </header>
  );
}
