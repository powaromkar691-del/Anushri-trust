"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { openTextMessage } from "@/lib/enquiry";
import { trust } from "@/lib/site-content";
import { Lines, Vista } from "./vista";

/** Night window that closes every page except Contact, which already is the invitation. */
export default function Cta() {
  const pathname = usePathname();
  const [state, setState] = useState<{ error?: boolean; text: string } | null>(null);
  if (pathname === "/contact") return null;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = String(new FormData(event.currentTarget).get("question") || "").trim();
    if (question.length < 5) { setState({ error: true, text: "Type your question first." }); return; }
    setState({ text: openTextMessage(question).text });
  };

  return (
    <section className="cnl-cta" aria-labelledby="cta-title">
      <Vista picture="night" className="cnl-cta-vista" position="60% 50%">
        <div className="cnl-cta-in">
          <h2 className="cnl-h2" id="cta-title" data-reveal=""><Lines text={"Ask us anything.\nWe are close by."} /></h2>
          <p className="cnl-sec-text" data-reveal="">Admission, the Trust’s work, or how to help. Type a question and we will open it as a text message on your phone.</p>
          <form className={"cnl-form" + (state?.error ? " is-error" : "")} onSubmit={submit} noValidate data-reveal="">
            <label className="cnl-sr" htmlFor="cta-question">Your question</label>
            <input id="cta-question" name="question" autoComplete="off" maxLength={300} placeholder="Your question" aria-invalid={state?.error || undefined} aria-describedby="cta-message" onChange={() => setState(null)} />
            <button type="submit" className="cnl-pill is-light">Open as text</button>
          </form>
          <p className="cnl-form-msg" id="cta-message" role="status">{state ? state.text : <>Rather talk? <a href={trust.phoneHref}>Call {trust.phone}</a></>}</p>
        </div>
      </Vista>
    </section>
  );
}
