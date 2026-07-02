/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static Site Generation: emit a fully static `out/` directory.
  output: 'export',
  // No Image Optimization server in a static export; serve <img> assets as-is.
  images: { unoptimized: true },
  // Emit `route/index.html` so plain static hosting resolves clean URLs.
  trailingSlash: true,
};

export default nextConfig;
