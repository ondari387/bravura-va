/**
 * Every page is fixed at build time, so the site is exported as plain static files (./out).
 * Vercel serves static files without using ISR Reads or Fast Origin Transfer, which the free plan limits.
 *
 * Because of that:
 * - redirects, headers and image sizes live in vercel.json (Next.js ignores them for static exports)
 * - the two forms are standalone Vercel Functions in /api
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: { optimizePackageImports: ["lucide-react"] },
  images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" },
};
export default nextConfig;
