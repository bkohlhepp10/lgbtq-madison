/** @type {import('next').NextConfig} */
module.exports = {
  poweredByHeader: false,
  i18n: { locales: ["en", "es"], defaultLocale: "en", localeDetection: false },
  async redirects() {
    // The old "coming soon" page is now the real map on the home page.
    return [{ source: "/safe-space-map", destination: "/?view=map", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};
