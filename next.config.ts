import type { NextConfig } from 'next';

/**
 * Baseline security headers applied to every route.
 * A strict Content-Security-Policy is intentionally not enforced yet: the
 * landing page relies on inline styles, so a CSP needs to be introduced
 * introduced together with the frontend developer, not pre-emptively.
 */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
};

export default nextConfig;
