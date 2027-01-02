/** @type {import('next').NextConfig} */
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  // Static HTML export (written to ./out) so the site can be served by GitHub Pages.
  output: "export",
  // The Next.js image optimizer needs a server; serve images as-is.
  images: { unoptimized: true },
  // Empty on a custom domain; "/<repo>" when served from <user>.github.io/<repo>.
  basePath,
  // Next only prefixes its own assets; expose the base path so files in /public can be prefixed too.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
