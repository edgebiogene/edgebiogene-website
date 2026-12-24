/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // static HTML export -> ./out (works on Cloudflare, Netlify, any static host)
  trailingSlash: true,       // /about-us/ -> about-us/index.html
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
};
export default nextConfig;
