"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { trust } from "@/lib/site-content";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const subjects = ["Academy admission, Malkapur", "Bal Sanskar school admission, Shahuwadi", "The Trust’s work", "Supporting the Trust", "Something else"];
type Field = "name" | "phone" | "email" | "message";
type Status = { kind: "sent" | "failed" | "prepared"; text: string } | null;

/**
 * With Supabase configured, this stores an enquiry. Without it, the form says so and
 * prepares a text message on the visitor's own phone; it never claims to have sent anything.
 */
export default function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const subject = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const about = new URLSearchParams(window.location.search).get("about");
    const index = about === "academy" ? 0 : about === "school" ? 1 : about === "support" ? 3 : -1;
    if (index >= 0 && subject.current) subject.current.value = subjects[index];
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const read = (name: string) => String(new FormData(form).get(name) || "").trim();
    if (read("company")) return;
    const values = { name: read("name"), phone: read("phone"), email: read("email"), subject: read("subject"), message: read("message") };

    const found: Partial<Record<Field, string>> = {};
    if (values.name.length < 2) found.name = "Enter your name.";
    if (values.phone && values.phone.replace(/\D/g, "").length < 10) found.phone = "Enter a phone number with at least 10 digits.";
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) found.email = "Enter an email address like name@example.com.";
    if (isSupabaseConfigured && !values.phone && !values.email) found.phone = "Enter a phone number or an email address so we can reply.";
    if (values.message.length < 10) found.message = "Write a little more, at least 10 characters.";
    setErrors(found);
    setStatus(null);
    const first = (["name", "phone", "email", "message"] as const).find((key) => found[key]);
    if (first) { form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }

    if (!supabase) {
      const text = `${values.subject}\n${values.message}\n${values.name}${values.phone ? ", " + values.phone : ""}${values.email ? ", " + values.email : ""}`;
      window.location.href = `sms:${trust.smsNumber}?body=${encodeURIComponent(text)}`;
      setStatus({ kind: "prepared", text: "Nothing has been sent yet. If your messaging app opened, press send there. If it did not, please call us instead." });
      return;
    }

    setBusy(true);
    let failed = false;
    try { failed = Boolean((await supabase.from("enquiries").insert(values)).error); } catch { failed = true; }
    setBusy(false);
    if (failed) setStatus({ kind: "failed", text: `Your message was not sent. It is still here, so you can try again, or call ${trust.phone}.` });
    else { form.reset(); setStatus({ kind: "sent", text: "Thank you. We have received your message." }); }
  }

  const invalid = (name: Field) => ({ "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? name + "-error" : undefined });
  const error = (name: Field) => (errors[name] ? <span className="field-error" id={name + "-error"}>{errors[name]}</span> : null);

  return (
    <form className="contact-form" onSubmit={submit} noValidate aria-labelledby="form-title">
      <h2 id="form-title">{isSupabaseConfigured ? "Send a message" : "Prepare a message"}</h2>
      {isSupabaseConfigured ? null : <p className="form-notice">Online enquiries are not switched on yet. This form fills in a text message for you to send from your phone. For a quick answer, please call.</p>}
      <label>Your name<input name="name" autoComplete="name" required maxLength={120} {...invalid("name")} />{error("name")}</label>
      <div className="form-row">
        <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={24} {...invalid("phone")} />{error("phone")}</label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={180} {...invalid("email")} />{error("email")}</label>
      </div>
      <label>What is it about?<select name="subject" ref={subject} defaultValue={subjects[4]}>{subjects.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label>Your message<textarea name="message" required maxLength={5000} rows={5} {...invalid("message")} />{error("message")}</label>
      <label className="honeypot" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      <button className="btn btn-solid" type="submit" disabled={busy}>{busy ? "Sending…" : isSupabaseConfigured ? "Send message" : "Open as text message"}</button>
      <div role="status" className="form-result">{status ? <p data-kind={status.kind}>{status.text}</p> : null}</div>
      <p className="source">We use your details only to answer this enquiry.</p>
    </form>
  );
}
