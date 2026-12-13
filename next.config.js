// @ts-check
// On GitHub Pages the site lives under /portfolio; the deploy workflow sets
// PAGES_BASE_PATH. Locally it is empty, so the site runs at the root.
const basePath = process.env.PAGES_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

module.exports = nextConfig;
