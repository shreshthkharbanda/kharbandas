/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // cssnano-simple (the default minifier) chokes on modern color-mix(in oklab, …)
  // values used throughout globals.css; Lightning CSS handles them natively.
  experimental: {
    useLightningcss: true,
  },
};

export default nextConfig;
