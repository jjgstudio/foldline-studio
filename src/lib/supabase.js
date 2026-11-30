import { createClient } from '@supabase/supabase-js'
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
// Only the public anon key is used; row-level security in supabase/schema.sql does the protecting.
export const supabase = url && key ? createClient(url, key) : null
