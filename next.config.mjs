/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export (written to ./out) so the site can be served by GitHub Pages.
  output: "export",
  // The Next.js image optimizer needs a server; serve images as-is.
  images: { unoptimized: true },
  // Empty on a custom domain; "/<repo>" when served from <user>.github.io/<repo>.
  basePath: process.env.PAGES_BASE_PATH || "",
};

export default nextConfig;
