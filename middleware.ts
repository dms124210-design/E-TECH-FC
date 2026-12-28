import { NextResponse, type NextRequest } from 'next/server';
import manifest from './lib/site-manifest.json';

/**
 * Routing layer for the pre-rendered frontend.
 *
 * The pre-rendered website is stored in ./public and served by app/api/site/[...path]/route.ts.
 *
 *   "/"                 -> public/index.html
 *   "/contact"          -> public/contact/index.html
 *   "/_next/static/..." -> public/_next/static/...   (only the files in the manifest, so the
 *                          App Router's own /_next assets keep working)
 *   POST + Next-Action  -> /api/action             (Server Action dispatcher)
 */
const SITE_FILES = new Set<string>(manifest as string[]);

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (req.method === 'POST' && req.headers.get('next-action')) {
    const url = req.nextUrl.clone();
    url.pathname = '/api/action';
    url.search = '';
    return NextResponse.rewrite(url);
  }

  if (pathname.startsWith('/api/')) return NextResponse.next();
  if (req.method !== 'GET' && req.method !== 'HEAD') return NextResponse.next();

  const clean = pathname.replace(/^\/+/, '').replace(/\/+$/, '');
  const candidates = clean === ''
    ? ['index.html']
    : [clean, `${clean}/index.html`, `${clean}.html`];

  for (const c of candidates) {
    if (SITE_FILES.has(c)) {
      const url = req.nextUrl.clone();
      url.pathname = `/api/site/${c}`;
      url.search = '';
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/image).*)'],
};
