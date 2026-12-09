import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// null when the env vars are missing (e.g. a fresh clone without .env.local),
// so the site still renders and features that need the database can say so.
export const supabase = url && key ? createClient(url, key) : null;

if (!supabase && import.meta.env.DEV) {
  console.warn('Supabase is not configured: copy .env.example to .env.local.');
}
