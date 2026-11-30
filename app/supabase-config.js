import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

export const SUPABASE_URL = "https://fvmndkkevgspbrentsbk.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1UwB8f4KKpZ5GIQgSsY1Hw_LM-RMm4U";

export const supabase = createClient(
  SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
    );