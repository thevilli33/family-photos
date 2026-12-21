// Edge-safe helpers (Web Crypto) used by the middleware and the login route.
export const COOKIE = 'family_auth'

async function sign(value) {
  const secret = process.env.AUTH_SECRET || ''
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value))
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const makeToken = () => sign('family-ok')
export async function isValidToken(token) {
  if (!token || !process.env.AUTH_SECRET) return false
  return token === (await makeToken())
}
