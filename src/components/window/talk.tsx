"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { trust } from "@/lib/site-content";

const TalkContext = createContext<(subjectIndex?: number) => void>(() => {});
export const useTalk = () => useContext(TalkContext);

/** "Talk to us", available from any page. A native dialog supplies the focus trap, Esc and focus return. */
export function TalkProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [subject, setSubject] = useState<number | undefined>();
  const [round, setRound] = useState(0);
  const open = useCallback((subjectIndex?: number) => {
    setSubject(subjectIndex);
    setRound((n) => n + 1);
    dialog.current?.showModal();
  }, []);
  return (
    <TalkContext.Provider value={open}>
      {children}
      <dialog ref={dialog} className="talk" aria-labelledby="talk-title" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="cnl-dialog-box">
          <button type="button" className="cnl-dialog-close" aria-label="Close" onClick={() => dialog.current?.close()}><X size={18} aria-hidden="true" /></button>
          <h2 id="talk-title">Talk to us</h2>
          <p>For a quick answer, call <a href={trust.phoneHref}>{trust.phone}</a>. Or write to us here.</p>
          {round ? <ContactForm key={round} id="talk" subjectIndex={subject} /> : null}
        </div>
      </dialog>
    </TalkContext.Provider>
  );
}
