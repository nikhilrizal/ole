import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.pixabay.com",
        pathname: "/photo/2022/06/10/10/40/himalaya-7254302_1280.jpg",
        search: "",
      },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*", search: "" },
    ],
  },
};

export default nextConfig;
