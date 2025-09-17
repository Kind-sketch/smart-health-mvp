// lib/supabase/client.ts
import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    if (typeof window !== "undefined") {
      console.warn("Supabase env vars are missing; returning a demo-safe auth client.")
    }
    // Minimal mock: lets the app render and surfaces clear errors only when auth actions are invoked.
    return {
      auth: {
        signInWithPassword: async () => {
          throw new Error("Auth is not available: Supabase is not configured in this environment.")
        },
        signUp: async () => {
          throw new Error("Auth is not available: Supabase is not configured in this environment.")
        },
        signOut: async () => {},
        getUser: async () => ({ data: { user: null }, error: null }),
      },
    } as any
  }

  return createBrowserClient(url, key)
}
