import type { NextConfig } from 'next';

/**
 * Live address of the site, worked out once at build time and baked into every page.
 * 1. NEXT_PUBLIC_SITE_URL, if set (recommended: the custom domain, e.g. https://www.abhisource.com)
 * 2. On Netlify: URL, the site's main address (the custom domain once it is added there)
 * 3. On Vercel: the production URL
 */
function resolveSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
    || (process.env.NETLIFY === 'true' ? process.env.URL : '')
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
    || 'http://localhost:3000';
  return (/^https?:\/\//.test(raw) ? raw : `https://${raw}`).replace(/\/+$/, '');
}

/**
 * Upload limits in MB. Serverless hosts cap the request body (about 6 MB on Netlify, 4.5 MB on Vercel,
 * and attachments grow when encoded), so the defaults there are smaller. Override with
 * NEXT_PUBLIC_MAX_FILE_MB / NEXT_PUBLIC_MAX_TOTAL_MB if the host allows more.
 */
const serverless = process.env.NETLIFY === 'true' || Boolean(process.env.VERCEL);
const maxFileMb = Number(process.env.NEXT_PUBLIC_MAX_FILE_MB) || (serverless ? 4 : 8);
const maxTotalMb = Number(process.env.NEXT_PUBLIC_MAX_TOTAL_MB) || (serverless ? 4 : 10);

// Our own files, plus the analytics below. Inline scripts/styles are needed by Next.js on static pages.
// Google Analytics and Microsoft Clarity (see lib/analytics.ts) are the only third-party scripts allowed.
const ga = 'https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com';
const clarity = 'https://*.clarity.ms https://c.bing.com';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.clarity.ms`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${ga} ${clarity}`,
  "font-src 'self' data:",
  `connect-src 'self' ${ga} ${clarity}`,
  "frame-ancestors 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    SITE_URL_RESOLVED: resolveSiteUrl(),
    UPLOAD_MAX_FILE_MB: String(maxFileMb),
    UPLOAD_MAX_TOTAL_MB: String(Math.max(maxTotalMb, maxFileMb)),
  },
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  // Old URLs from the previous site go to the closest new page.
  async redirects() {
    return [
      { source: '/contact', destination: '/about#contact', permanent: true },
      { source: '/why-abhisource', destination: '/', permanent: true },
      { source: '/gulf-buyers', destination: '/#international', permanent: true },
    ];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
        // Browsers ignore HSTS over plain http, so this is safe locally and protects the live https site.
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        // The dev server needs eval for hot reload, so the policy applies to production builds only.
        ...(process.env.NODE_ENV === 'production' ? [{ key: 'Content-Security-Policy', value: csp }] : []),
      ],
    }];
  },
};

export default nextConfig;
