import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "CSB",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#383882",
    icons: [
      {
        src: "/images/logonew.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/logonew.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
