import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        // OpenNext leaves an empty optional wildcard unresolved in the destination.
        source: "/",
        has: [{ type: "host", value: "www.ovelah.com" }],
        destination: "https://ovelah.com/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ovelah.com" }],
        destination: "https://ovelah.com/:path*",
        permanent: true,
      },
      { source: "/erp", destination: "/platform", permanent: true },
      { source: "/product", destination: "/platform", permanent: true },
      { source: "/clients", destination: "/customers", permanent: true },
      { source: "/industries/construction", destination: "/industries/mep-contractors", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
      ...(process.env.NODE_ENV === "production" ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
    ] }];
  },
};
export default nextConfig;
