import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Farmakognoziya va botanika asoslari",
    short_name: "Farmakognoziya",
    description: "Ishchi o'quv dasturi, bilim kartalari, lug'at va test",
    start_url: "/",
    display: "standalone",
    background_color: "#eef2ee",
    theme_color: "#1f5d46",
    lang: "uz",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
