// Cached, deduplicated, timeout-bounded fetch for public backend data.
// The upstream API can be slow on cold hits; combining Next's Data Cache with
// request deduplication and a last-known-good fallback keeps page responses
// fast and prevents a slow origin from stalling every page render.

const inFlight = new Map()
const lastGood = new Map()
const DEFAULT_REVALIDATE = 900
const DEFAULT_TIMEOUT = 10000

export async function publicFetch(
  url,
  { revalidate = DEFAULT_REVALIDATE, timeout = DEFAULT_TIMEOUT, ...options } = {}
) {
  const key = typeof url === 'string' ? url : url.toString()

  if (typeof window !== 'undefined') {
    // Browser: let the HTTP cache / ETag handle it.
    const response = await fetch(url, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
      cache: options.cache || 'default'
    })
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${key}`)
    return response.json()
  }

  if (inFlight.has(key)) return inFlight.get(key)

  const request = (async () => {
    try {
      const response = await fetch(url, {
        ...options,
        headers: { 'Content-Type': 'application/json', ...options.headers },
        signal:
          options.signal ??
          (timeout > 0 ? AbortSignal.timeout(timeout) : undefined),
        next: {
          revalidate,
          ...options.next
        }
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} for ${key}`)
      }

      const data = await response.json()
      lastGood.set(key, { data, at: Date.now() })
      return data
    } catch (error) {
      const cached = lastGood.get(key)
      if (cached) return cached.data
      throw error
    } finally {
      inFlight.delete(key)
    }
  })()

  inFlight.set(key, request)
  return request
}
