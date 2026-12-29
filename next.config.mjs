/** @type {import('next').NextConfig} */
const DEFAULT_SITE_URL = 'https://hazy.cosedevs.com';

function normalizeSiteUrl(raw) {
  const trimmed = raw && raw.trim();
  if (!trimmed) return DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return withProtocol.replace(/\/+$/, '');
}

const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
const siteHost = new URL(siteUrl).host;

const isNonProduction =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production';

const legacyHosts = Array.from(
  new Set([
    'hazy-dev.vercel.app',
    'hazyfactory.vercel.app',
    'hazy.cosedevs.com',
    'www.hazy.cosedevs.com',
    `www.${siteHost}`,
  ])
).filter((host) => host !== siteHost);

const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: false,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.github.com',
      },
    ],
  },
  async redirects() {
    return legacyHosts.map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: `${siteUrl}/:path*`,
      permanent: true,
    }));
  },
  async headers() {
    const baseHeaders = [
      {
        source: '/:path*.(svg|jpg|png|webp|avif|gif|ico|woff|woff2|ttf|otf)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];

    if (isNonProduction) {
      baseHeaders.push({
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      });
    }

    return baseHeaders;
  },
};

export default nextConfig;
