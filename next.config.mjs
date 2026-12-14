/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statik eksport: `npm run build` natijasi `out/` papkasida chiqadi (Vercel, GitHub Pages, istalgan hosting).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
