import { trust } from "@/lib/site-content";
import { isSupabaseConfigured } from "@/lib/supabase-config";

export const enquirySubjects = ["Academy admission, Malkapur", "Bal Sanskar school admission, Shahuwadi", "The Trust’s work", "Supporting the Trust", "Something else"] as const;

export type Enquiry = { name: string; phone: string; email: string; subject: string; message: string };
export type EnquiryResult = { kind: "sent" | "failed" | "prepared"; text: string };

export const canSendOnline = isSupabaseConfigured;

/** Opens the visitor's own messaging app. Nothing is sent until they press send there. */
export function openTextMessage(text: string): EnquiryResult {
  window.location.href = `sms:${trust.smsNumber}?body=${encodeURIComponent(text)}`;
  return { kind: "prepared", text: "Nothing has been sent yet. If your messaging app opened, press send there. If it did not, please call us instead." };
}

/** Stores the enquiry when Supabase is configured; otherwise prepares a text message and says so. */
export async function submitEnquiry(values: Enquiry): Promise<EnquiryResult> {
  if (!isSupabaseConfigured) {
    const contact = [values.name, values.phone, values.email].filter(Boolean).join(", ");
    return openTextMessage(`${values.subject}\n${values.message}\n${contact}`);
  }
  try {
    const { supabase } = await import("@/lib/supabase");
    const { error } = await supabase!.from("enquiries").insert(values);
    if (!error) return { kind: "sent", text: "Thank you. We have received your message." };
  } catch { /* handled below */ }
  return { kind: "failed", text: `Your message was not sent. It is still here, so you can try again, or call ${trust.phone}.` };
}

export function checkEnquiry(values: Enquiry) {
  const found: Partial<Record<"name" | "phone" | "email" | "message", string>> = {};
  if (values.name.length < 2) found.name = "Enter your name.";
  if (values.phone && values.phone.replace(/\D/g, "").length < 10) found.phone = "Enter a phone number with at least 10 digits.";
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) found.email = "Enter an email address like name@example.com.";
  if (canSendOnline && !values.phone && !values.email) found.phone = "Enter a phone number or an email address so we can reply.";
  if (values.message.length < 10) found.message = "Write a little more, at least 10 characters.";
  return found;
}
