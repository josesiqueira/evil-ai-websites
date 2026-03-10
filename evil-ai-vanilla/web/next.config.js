/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    domains: ["www.tuni.fi"],
  },
};

module.exports = nextConfig;
