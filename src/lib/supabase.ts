import { createBrowserClient } from "@supabase/ssr";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && key);

/**
 * Browser client only. Keep all privileged payment and service-role operations
 * in server-side route handlers; never ship a service-role key to the browser.
 */
export const supabase = isSupabaseConfigured
  ? createBrowserClient(url!, key!)
  : null;

export const GALLERY_BUCKET = "trust-gallery-public";
