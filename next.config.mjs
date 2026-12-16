/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/services", destination: "/zoho", statusCode: 301 },
      { source: "/success-stories", destination: "/zoho", statusCode: 301 },
    ];
  },
};

export default nextConfig;
