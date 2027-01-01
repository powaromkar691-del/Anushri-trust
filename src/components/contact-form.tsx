"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { canSendOnline, checkEnquiry, enquirySubjects, submitEnquiry, type EnquiryResult } from "@/lib/enquiry";

type Field = "name" | "phone" | "email" | "message";

/** The one enquiry form, used on the Contact page and in the "Talk to us" dialog. */
export default function ContactForm({ id = "form", subjectIndex }: { id?: string; subjectIndex?: number }) {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<EnquiryResult | null>(null);
  const [busy, setBusy] = useState(false);
  const subject = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const about = new URLSearchParams(window.location.search).get("about");
    const index = subjectIndex ?? (about === "academy" ? 0 : about === "school" ? 1 : about === "support" ? 3 : -1);
    if (index >= 0 && subject.current) subject.current.value = enquirySubjects[index];
  }, [subjectIndex]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const read = (name: string) => String(new FormData(form).get(name) || "").trim();
    if (read("company")) return;
    const values = { name: read("name"), phone: read("phone"), email: read("email"), subject: read("subject"), message: read("message") };
    const found = checkEnquiry(values);
    setErrors(found);
    setStatus(null);
    const first = (["name", "phone", "email", "message"] as const).find((key) => found[key]);
    if (first) { form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setBusy(true);
    const result = await submitEnquiry(values);
    setBusy(false);
    if (result.kind === "sent") form.reset();
    setStatus(result);
  }

  /* The error sits inside the label, so the field is named by the label text alone. Otherwise the error is read twice. */
  const invalid = (name: Field) => ({ "aria-labelledby": `${id}-${name}-label`, "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined });
  const error = (name: Field) => (errors[name] ? <em id={`${id}-${name}-error`}>{errors[name]}</em> : null);
  const field = (name: Field, wide = false) => "cnl-field" + (wide ? " is-wide" : "") + (errors[name] ? " is-bad" : "");

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      {canSendOnline ? null : <p className="form-notice">Online enquiries are not switched on yet. This form fills in a text message for you to send from your phone. For a quick answer, please call.</p>}
      <div className="cnl-fields">
        <label className={field("name", true)}><span id={`${id}-name-label`}>Your name</span><input name="name" autoComplete="name" required maxLength={120} {...invalid("name")} />{error("name")}</label>
        <label className={field("phone")}><span id={`${id}-phone-label`}>Phone</span><input name="phone" type="tel" autoComplete="tel" maxLength={24} {...invalid("phone")} />{error("phone")}</label>
        <label className={field("email")}><span id={`${id}-email-label`}>Email</span><input name="email" type="email" autoComplete="email" maxLength={180} {...invalid("email")} />{error("email")}</label>
        <label className="cnl-field is-wide">What is it about?<select name="subject" ref={subject} defaultValue={enquirySubjects[4]}>{enquirySubjects.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className={field("message", true)}><span id={`${id}-message-label`}>Your message</span><textarea name="message" required maxLength={5000} rows={4} {...invalid("message")} />{error("message")}</label>
      </div>
      <label className="honeypot" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      <button className="cnl-run" type="submit" disabled={busy}>{busy ? "Sending…" : canSendOnline ? "Send message" : "Open as text message"}</button>
      <div role="status" className="form-result">{status ? <p data-kind={status.kind}>{status.text}</p> : null}</div>
      <p className="source">We use your details only to answer this enquiry.</p>
    </form>
  );
}
