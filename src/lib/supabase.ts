import { createBrowserClient } from "@supabase/ssr";
import { isSupabaseConfigured, supabaseKey, supabaseUrl } from "./supabase-config";

/**
 * Browser client only. Keep all privileged payment and service-role operations
 * in server-side route handlers; never ship a service-role key to the browser.
 *
 * Public pages load this file with import() when they need it: it is about 68 KB.
 */
export const supabase = isSupabaseConfigured
  ? createBrowserClient(supabaseUrl!, supabaseKey!)
  : null;
