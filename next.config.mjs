/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async redirects() {
    return [
      {
        source: "/admin",
        destination: "/create",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
