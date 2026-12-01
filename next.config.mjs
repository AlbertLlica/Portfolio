/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Next 16 only allows listed qualities; the profile photo uses 100
    qualities: [75, 100],
  },
};

export default nextConfig;
