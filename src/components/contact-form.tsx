"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company") || "").trim()) return;
    const values = {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim()
    };
    if (!values.name || !values.subject || values.message.length < 10) {
      setStatus("Please complete your name, subject and a message of at least 10 characters.");
      return;
    }
    if (!supabase) {
      setStatus("The enquiry form is ready, but message delivery will activate after the Trust's Supabase project is connected. Please call +91 9405262503 for now.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("enquiries").insert(values);
    setBusy(false);
    if (error) {
      setStatus("We could not send your message right now. Please call the Trust directly.");
    } else {
      setStatus("Thank you. Your enquiry has been submitted.");
      form.reset();
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>Your name<input name="name" autoComplete="name" required maxLength={120} placeholder="Full name" /></label>
        <label>Phone number<input name="phone" autoComplete="tel" maxLength={24} placeholder="+91 ..." /></label>
      </div>
      <div className="form-row">
        <label>Email address<input name="email" type="email" autoComplete="email" maxLength={180} placeholder="you@example.com" /></label>
        <label>What is this about?<input name="subject" required maxLength={160} placeholder="Academy, school, Trust..." /></label>
      </div>
      <label>Your message<textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder="Tell us how we can help." /></label>
      <label className="honeypot" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      <button className="btn btn-copper" type="submit" disabled={busy}>{busy ? "Sending..." : "Send enquiry"} <ArrowUpRight size={15} /></button>
      {status ? <p className="form-status" role="status"><CheckCircle2 size={16} />{status}</p> : null}
      <p className="form-privacy">Your details are used only to respond to this enquiry.</p>
    </form>
  );
}