import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { maintenanceMode } from '@/flags'

const PERMANENT_REDIRECT = 308

// next.config.ts sets skipTrailingSlashRedirect because PostHog's /ingest proxy needs its
// trailing slashes, so page URLs are normalised here instead. Limited to page routes to
// leave /ingest and the BotID rewrites alone.
const PAGE_WITH_TRAILING_SLASH = /^\/(?:about|blog|projects|experience)(?:\/.*)?\/$/

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/|robots.txt|sitemap.xml).*)'],
}

export async function proxy(request: NextRequest) {
  const { pathname, search, origin } = new URL(request.url)
  if (PAGE_WITH_TRAILING_SLASH.test(pathname)) {
    return NextResponse.redirect(
      new URL(pathname.replace(/\/+$/, '') + search, origin),
      PERMANENT_REDIRECT,
    )
  }

  const isMaintenance = await maintenanceMode()
  const url = request.nextUrl.clone()
  const isOnMaintenance = url.pathname === '/maintenance'

  if (isMaintenance) {
    if (!isOnMaintenance) url.pathname = '/maintenance'
    return NextResponse.rewrite(url, { status: 503 })
  }

  if (isOnMaintenance) {
    url.pathname = '/'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}
