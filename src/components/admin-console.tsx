"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowLeft, ImagePlus, LogOut, ShieldCheck, UploadCloud } from "lucide-react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

type AdminProfile = { role: "super_admin" | "content_editor" | "finance_admin" };

export default function AdminConsole() {
  const [sessionEmail, setSessionEmail] = useState("");
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState("");
  const [institution, setInstitution] = useState("trust");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadProfile() {
    if (!supabase) return;
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;
    const { data: admin, error } = await supabase.from("admin_profiles").select("role").eq("user_id", data.user.id).maybeSingle();
    if (!error && admin) {
      setSessionEmail(data.user.email || "");
      setProfile(admin as AdminProfile);
    } else {
      await supabase.auth.signOut();
      setStatus("This account does not have an authorised Anushri administrator profile.");
    }
  }

  useEffect(() => { void loadProfile(); }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setStatus("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setStatus("Sign-in failed. Check your credentials or ask the Trust administrator to verify your account.");
    else await loadProfile();
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || !file || !alt.trim()) return;
    if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
      setStatus("Choose an image or video file.");
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setStatus("Files must be under 50 MB for this upload screen.");
      return;
    }
    setBusy(true);
    setStatus("Uploading to the private review bucket…");
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
    const storagePath = institution + "/" + Date.now() + "-" + safeName;
    const { error: uploadError } = await supabase.storage.from("trust-gallery-pending").upload(storagePath, file, { upsert: false, contentType: file.type });
    if (uploadError) {
      setBusy(false);
      setStatus("Upload failed. Confirm that the private bucket and its administrator policies have been created.");
      return;
    }
    const { error: rowError } = await supabase.from("gallery_assets").insert({
      storage_path: storagePath,
      alt_text: alt.trim(),
      institution,
      media_type: file.type.startsWith("video/") ? "video" : "image",
      approved_for_publication: false
    });
    setBusy(false);
    setStatus(rowError ? "The file was uploaded, but its gallery record could not be saved. Contact the developer before retrying." : "Uploaded successfully to the private review queue. It is not public until reviewed and approved.");
    if (!rowError) { setFile(null); setAlt(""); }
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setProfile(null);
    setSessionEmail("");
  }

  return (
    <main className="admin-page">
      <div className="admin-top"><a href="/" className="admin-back"><ArrowLeft size={15} /> Back to website</a><span><ShieldCheck size={15} /> Secure content area</span></div>
      <section className="admin-panel">
        <img className="admin-logo" src="/brand/anushri-lockup.svg" alt="Anushri Charitable Trust" />
        {!isSupabaseConfigured ? (
          <div className="admin-notice"><h1>Administration is prepared.</h1><p>Connect the Trust's Supabase project by adding the environment variables in .env.local. Then run the SQL schema and create the private and public Storage buckets before enabling staff access.</p></div>
        ) : !profile ? (
          <form className="admin-form" onSubmit={signIn}>
            <span className="eyebrow">Authorised access only</span><h1>Trust administration</h1>
            <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
            <button className="btn btn-dark" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
          </form>
        ) : (
          <div className="admin-dashboard">
            <div className="admin-welcome"><div><span className="eyebrow">Content administration</span><h1>Welcome back.</h1><p>{sessionEmail} · {profile.role.replace("_", " ")}</p></div><button className="admin-signout" onClick={signOut}><LogOut size={15} /> Sign out</button></div>
            <form className="admin-upload" onSubmit={upload}>
              <span className="eyebrow">Gallery upload</span><h2>Send new media for review.</h2>
              <p>Every upload remains private until an authorised editor reviews the image, confirms consent and approves it for publication.</p>
              <label>Institution<select value={institution} onChange={(e) => setInstitution(e.target.value)}><option value="trust">Trust</option><option value="academy">Educational Academy</option><option value="school">Bal Sanskar School</option></select></label>
              <label>Photo or video<input type="file" accept="image/*,video/*" onChange={(e: ChangeEvent<HTMLInputElement>) => setFile(e.target.files?.[0] || null)} required /></label>
              <label>Accessible image description<input value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={300} required placeholder="Describe what is visible, without identifying children by name." /></label>
              <button className="btn btn-copper" type="submit" disabled={busy || !file}><UploadCloud size={16} /> {busy ? "Uploading…" : "Upload for review"}</button>
            </form>
            <p className="admin-note"><ImagePlus size={15} /> This initial admin area provides secure sign-in and private uploads. Approval/publishing controls and donation reporting can be added after the Trust's admin roles and storage buckets are configured.</p>
          </div>
        )}
        {status ? <p className="form-status" role="status">{status}</p> : null}
      </section>
    </main>
  );
}