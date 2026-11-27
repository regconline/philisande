import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Philasande Medicare",
    short_name: "Philasande",
    description: "Medical practice in KwaMashu, Durban — Dr T.G. Dlamini",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0F3F80",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
