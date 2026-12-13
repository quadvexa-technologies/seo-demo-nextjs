/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: "/blog", destination: "/en/resources/", statusCode: 301 },
      { source: "/blog/", destination: "/en/resources/", statusCode: 301 },
      { source: "/blog/runway-in-plain-english", destination: "/en/resources/recurring-work/", statusCode: 301 },
      { source: "/blog/runway-in-plain-english/", destination: "/en/resources/recurring-work/", statusCode: 301 },
      { source: "/blog/why-spreadsheet-forecasts-break", destination: "/en/resources/task-vs-workflow/", statusCode: 301 },
      { source: "/blog/why-spreadsheet-forecasts-break/", destination: "/en/resources/task-vs-workflow/", statusCode: 301 },
      { source: "/pricing-old", destination: "/en/pricing/", statusCode: 301 },
      { source: "/pricing-old/", destination: "/en/pricing/", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          ...securityHeaders,
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store, max-age=0" },
        ],
      },
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
