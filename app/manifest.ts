import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Resolu",
    short_name: "Resolu",
    description:
      "Agentes IA que captan, califican, agendan y cierran ventas por WhatsApp e Instagram.",
    start_url: "/",
    display: "standalone",
    background_color: "#08070f",
    theme_color: "#4f46e5",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
