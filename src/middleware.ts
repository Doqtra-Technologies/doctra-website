import { NextResponse, type NextRequest } from 'next/server';
import { isLang, LANG_COOKIE, localePath, stripLang, type Lang } from '@/i18n/config';

/** Regions where German is the everyday language. */
const GERMAN_REGIONS = new Set(['DE', 'AT', 'LI']);

type NetlifyGlobal = { Netlify?: { context?: { geo?: { country?: { code?: string } } } | null } };

/** Country from the host: Vercel sends a header, Netlify exposes it on its edge global. */
function visitorCountry(request: NextRequest) {
  const code = request.headers.get('x-vercel-ip-country')
    ?? (globalThis as NetlifyGlobal).Netlify?.context?.geo?.country?.code;
  return code?.toUpperCase();
}

/** The switcher's choice wins, then the region, then the browser's first language. */
function preferredLang(request: NextRequest): Lang {
  const chosen = request.cookies.get(LANG_COOKIE)?.value;
  if (chosen && isLang(chosen)) return chosen;
  if (GERMAN_REGIONS.has(visitorCountry(request) ?? '')) return 'de';
  return /^\s*de\b/i.test(request.headers.get('accept-language') ?? '') ? 'de' : 'en';
}

/** Search and preview bots must be able to read every language from any country, so they are never redirected. */
const BOTS = /bot\b|crawler|spider|slurp|facebookexternalhit|google-inspectiontool|lighthouse/i;

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const first = url.pathname.split('/')[1];

  if (first === 'de') return NextResponse.next();

  /* English lives at the root, so /en/about has a single address: /about. */
  if (first === 'en') {
    url.pathname = stripLang(url.pathname);
    return NextResponse.redirect(url, 308);
  }

  if (!BOTS.test(request.headers.get('user-agent') ?? '') && preferredLang(request) === 'de') {
    url.pathname = localePath('de', url.pathname);
    const response = NextResponse.redirect(url, 307);
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('Vary', 'Accept-Language, Cookie');
    return response;
  }

  url.pathname = `/en${url.pathname === '/' ? '' : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  /* Pages only: skip Next.js internals and anything with a file extension. */
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
