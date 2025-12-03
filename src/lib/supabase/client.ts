import { createBrowserClient as createSupabaseBrowserClient } from '@supabase/ssr'
import { createClient } from '@supabase/supabase-js'

// Client Component (browser) - uses ssr package for session management
export const createBrowserClient = () => {
  return createSupabaseBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// Standard client (can be used anywhere but won't auto-refresh sessions)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
