/**
 * Server-side auth helpers to avoid SSR hangs and allow dev-friendly fallbacks.
 * - getUserOrNull: returns the current user or null on failure/timeout
 * - isAuthRequired: allow optional auth gating (NEXT_PUBLIC_AUTH_REQUIRED=true)
 * - withTimeout: utility to cap awaiting time for any Promise
 */

export function isAuthRequired(): boolean {
  return process.env.NEXT_PUBLIC_AUTH_REQUIRED === "true"
}

/**
 * Wrap a promise with a timeout. Rejects with Error("timeout") if it doesn't resolve in `ms`.
 */
export async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const id = setTimeout(() => reject(new Error("timeout")), ms)
    promise
      .then((res) => {
        clearTimeout(id)
        resolve(res)
      })
      .catch((err) => {
        clearTimeout(id)
        reject(err)
      })
  })
}

/**
 * Attempts to get the current user using the server Supabase client.
 * - Returns null if env variables are missing, if Supabase throws, or on timeout.
 */
export async function getUserOrNull(timeoutMs = 2000): Promise<{ id: string; email?: string } | null> {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      // Supabase not configured -> treat as unauthenticated
      return null
    }

    // Dynamic import to avoid evaluating the module if not needed
    const { createClient } = await import("@/lib/supabase/server")
    const supabase = await createClient()

    const result = await withTimeout(supabase.auth.getUser(), timeoutMs)
    return result?.data?.user ?? null
  } catch {
    return null
  }
}