import { NextResponse } from 'next/server'
import { COOKIE, isValidToken } from './lib/auth'

export async function proxy(req) {
  const { pathname } = req.nextUrl
  if (pathname.startsWith('/login') || pathname.startsWith('/api/login')) return NextResponse.next()
  if (await isValidToken(req.cookies.get(COOKIE)?.value)) return NextResponse.next()
  const url = req.nextUrl.clone()
  url.pathname = '/login'
  url.search = ''
  return NextResponse.redirect(url)
}

export const config = { matcher: ['/((?!_next/|favicon.ico).*)'] }
