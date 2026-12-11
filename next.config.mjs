/** @type {import('next').NextConfig} */
export default {
  output: "export",          // plain static files, host anywhere (GitHub Pages)
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};
