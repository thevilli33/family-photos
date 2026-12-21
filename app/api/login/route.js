import { NextResponse } from 'next/server'
import { COOKIE, makeToken } from '../../../lib/auth'

export async function POST(req) {
  const form = await req.formData()
  const password = String(form.get('password') || '')
  const expected = process.env.FAMILY_PASSWORD
  const url = new URL(req.url)
  if (!expected || !process.env.AUTH_SECRET || password !== expected) {
    return NextResponse.redirect(new URL('/login?error=1', url), 303)
  }
  const res = NextResponse.redirect(new URL('/', url), 303)
  res.cookies.set(COOKIE, await makeToken(), {
    httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 365,
  })
  return res
}
