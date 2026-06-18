import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: generates plain HTML/CSS/JS files in /out, deployable to
  // any static host (GoDaddy shared hosting, Netlify, S3, GitHub Pages, etc.)
  // This site has no API routes, server actions, or ISR, so it qualifies fully.
  output: "export",
  basePath: "/vswot",
  assetPrefix: "/vswot",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Static export can't run the Next.js image optimization server.
    // The site doesn't use next/image (icons/SVG/CSS only), so this has no effect.
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  // Note: custom headers() is not supported with output:"export" — static hosts
  // like GoDaddy serve files directly. For long cache lifetimes on static assets
  // (favicon, og-image, logo), set Cache-Control rules in GoDaddy's File Manager
  // / .htaccess instead if needed.
};

export default nextConfig;

