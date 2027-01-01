"use client";

import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Check, ImagePlus, LogOut, ShieldCheck, Trash2, UploadCloud } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { isSupabaseConfigured } from "@/lib/supabase-config";

type AdminProfile = { role: "super_admin" | "content_editor" | "finance_admin" };
type PendingAsset = {
  id: string;
  storage_path: string;
  alt_text: string;
  caption: string | null;
  institution: "trust" | "academy" | "school";
  media_type: "image" | "video";
  created_at: string;
};

export default function AdminConsole() {
  const [sessionEmail, setSessionEmail] = useState("");
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState("");
  const [institution, setInstitution] = useState<"trust" | "academy" | "school">("trust");
  const [pending, setPending] = useState<PendingAsset[]>([]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const canEdit = profile?.role === "super_admin" || profile?.role === "content_editor";

  const loadPending = useCallback(async () => {
    if (!supabase || !canEdit) return;
    const { data, error } = await supabase
      .from("gallery_assets")
      .select("id, storage_path, alt_text, caption, institution, media_type, created_at")
      .eq("approved_for_publication", false)
      .order("created_at", { ascending: false });
    if (error) {
      setStatus("Could not load the review queue. Check the gallery table and administrator RLS policies.");
      return;
    }
    setPending((data || []) as PendingAsset[]);
  }, [canEdit]);

  const loadProfile = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;
    const { data: admin, error } = await supabase
      .from("admin_profiles")
      .select("role")
      .eq("user_id", data.user.id)
      .maybeSingle();
    if (!error && admin) {
      setSessionEmail(data.user.email || "");
      setProfile(admin as AdminProfile);
    } else {
      await supabase.auth.signOut();
      setStatus("This account does not have an authorised Anushri administrator profile.");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadProfile(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadProfile]);
  useEffect(() => {
    const timer = window.setTimeout(() => { void loadPending(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadPending]);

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
    if (!supabase || !canEdit || !file || !alt.trim()) return;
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
    const { error: uploadError } = await supabase.storage
      .from("trust-gallery-pending")
      .upload(storagePath, file, { upsert: false, contentType: file.type });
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
    if (rowError) {
      await supabase.storage.from("trust-gallery-pending").remove([storagePath]);
      setStatus("The media file uploaded but its record could not be saved. The file was removed; check the gallery database policies.");
      return;
    }
    setStatus("Uploaded to the private review queue. It is not public until approved.");
    setFile(null);
    setAlt("");
    await loadPending();
  }

  async function approveAsset(asset: PendingAsset) {
    if (!supabase || !canEdit) return;
    setBusy(true);
    setStatus("Publishing approved media…");
    const { data: blob, error: downloadError } = await supabase.storage
      .from("trust-gallery-pending")
      .download(asset.storage_path);
    if (downloadError || !blob) {
      setBusy(false);
      setStatus("Could not read the private media file. It may have been removed or the Storage policy is missing.");
      return;
    }
    const filename = asset.storage_path.split("/").pop() || asset.id;
    const publicPath = asset.institution + "/" + asset.id + "-" + filename;
    const { error: publishError } = await supabase.storage
      .from("trust-gallery-public")
      .upload(publicPath, blob, { upsert: false, contentType: blob.type || (asset.media_type === "video" ? "video/mp4" : "image/jpeg") });
    if (publishError) {
      setBusy(false);
      setStatus("Publishing failed. Confirm the public bucket and editor insert policy.");
      return;
    }
    const { error: updateError } = await supabase.from("gallery_assets")
      .update({ storage_path: publicPath, approved_for_publication: true })
      .eq("id", asset.id);
    if (updateError) {
      await supabase.storage.from("trust-gallery-public").remove([publicPath]);
      setBusy(false);
      setStatus("The public copy was rolled back because its gallery record could not be approved.");
      return;
    }
    await supabase.storage.from("trust-gallery-pending").remove([asset.storage_path]);
    setBusy(false);
    setStatus("Published. The approved media is now available in the public gallery.");
    await loadPending();
  }

  async function rejectAsset(asset: PendingAsset) {
    if (!supabase || !canEdit) return;
    setBusy(true);
    const { error: deleteError } = await supabase.from("gallery_assets").delete().eq("id", asset.id);
    if (deleteError) {
      setBusy(false);
      setStatus("Could not reject this media item. Check the administrator database policy.");
      return;
    }
    await supabase.storage.from("trust-gallery-pending").remove([asset.storage_path]);
    setBusy(false);
    setStatus("The pending media item was removed.");
    await loadPending();
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setProfile(null);
    setSessionEmail("");
    setPending([]);
  }

  return (
    <main id="main-content" tabIndex={-1} className="admin-page">
      <div className="admin-top"><Link href="/" className="admin-back"><ArrowLeft size={15} /> Back to website</Link><span><ShieldCheck size={15} /> Secure content area</span></div>
      <section className="admin-panel">
        <img className="admin-logo" src="/brand/anushri-logo.svg" alt="Anushri Charitable Trust" />
        {!isSupabaseConfigured ? (
          <div className="admin-notice"><h1>Administration is prepared.</h1><p>Connect the Trust&apos;s Supabase project by adding the environment variables in .env.local. Then run the SQL schema, create the private and public Storage buckets and create an authorised administrator profile.</p></div>
        ) : !profile ? (
          <form className="admin-form" onSubmit={signIn}>
            <span className="eyebrow">Authorised access only</span><h1>Trust administration</h1>
            <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
            <button className="cnl-pill" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
          </form>
        ) : (
          <div className="admin-dashboard">
            <div className="admin-welcome"><div><span className="eyebrow">Content administration</span><h1>Welcome back.</h1><p>{sessionEmail} · {profile.role.replace("_", " ")}</p></div><button className="admin-signout" onClick={signOut}><LogOut size={15} /> Sign out</button></div>
            {canEdit ? (
              <>
                <form className="admin-upload" onSubmit={upload}>
                  <span className="eyebrow">Gallery upload</span><h2>Send new media for review.</h2>
                  <p>Every upload remains private until an authorised editor reviews the image, confirms consent and approves it for publication.</p>
                  <label>Institution<select value={institution} onChange={(e) => setInstitution(e.target.value as typeof institution)}><option value="trust">Trust</option><option value="academy">Educational Academy</option><option value="school">Bal Sanskar School</option></select></label>
                  <label>Photo or video<input type="file" accept="image/*,video/*" onChange={(e: ChangeEvent<HTMLInputElement>) => setFile(e.target.files?.[0] || null)} required /></label>
                  <label>Accessible image description<input value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={300} required placeholder="Describe what is visible, without identifying children by name." /></label>
                  <button className="cnl-pill" type="submit" disabled={busy || !file}><UploadCloud size={16} /> {busy ? "Uploading…" : "Upload for review"}</button>
                </form>
                <div className="pending-review">
                  <div className="pending-review-heading"><div><span className="eyebrow">Private review queue</span><h2>Awaiting approval <span>{pending.length}</span></h2></div></div>
                  {pending.length ? pending.map((asset) => (
                    <article className="pending-item" key={asset.id}>
                      <div className="pending-item-info"><strong>{asset.alt_text}</strong><small>{asset.institution} · {asset.media_type} · {new Date(asset.created_at).toLocaleDateString("en-IN")}</small></div>
                      <div className="pending-item-actions">
                        <button className="review-approve" type="button" disabled={busy} onClick={() => void approveAsset(asset)}><Check size={14} /> Approve & publish</button>
                        <button className="review-reject" type="button" disabled={busy} onClick={() => void rejectAsset(asset)}><Trash2 size={14} /> Reject</button>
                      </div>
                    </article>
                  )) : <p className="admin-note">No pending media. Approved images appear in the public gallery.</p>}
                </div>
              </>
            ) : (
              <div className="admin-notice"><h2>Finance administration</h2><p>Donation reporting will be activated after the Trust&apos;s payment gateway and verified bank details are configured.</p></div>
            )}
            <p className="admin-note"><ImagePlus size={15} /> Confirm usage rights and parent/guardian permissions before publishing photographs of children.</p>
          </div>
        )}
        <div role="status">{status ? <p className="form-status">{status}</p> : null}</div>
      </section>
    </main>
  );
}
