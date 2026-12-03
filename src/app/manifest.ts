import type { MetadataRoute } from "next";
import { site } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.title}`,
    short_name: site.firstName,
    description: site.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0a",
    theme_color: "#0b0b0a",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/images/app-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
