import { createBrowserClient } from '@supabase/ssr'
import { getSupabaseUrl } from './url'

export const supabase = createBrowserClient(
  getSupabaseUrl(),
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
)
