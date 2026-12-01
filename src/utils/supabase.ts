import { createClient } from '@supabase/supabase-js'

// serverClient: **cookie-session client acting as the logged-in user** -> **removed**, reason: auth removed, mechanism: pages read shared data with adminClient (server-only); player progress lives in the browser (utils/progress.ts)

export function adminClient() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SECRET_KEY!,
        { auth: { autoRefreshToken: false, persistSession: false } },
    )
}
// secret key = service_role, bypasses RLS. Server-only: never import this
// file from a 'use client' component (SUPABASE_SECRET_KEY has no
// NEXT_PUBLIC_ prefix, so Next wouldn't bundle it anyway, it would just be
// undefined). Used for username lookups that anon/authenticated can't do
