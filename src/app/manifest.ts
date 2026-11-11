import type { MetadataRoute } from "next";
import { AUTHOR_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${AUTHOR_NAME} — Portfolio`,
    short_name: AUTHOR_NAME,
    description:
      "Desenvolvedor front-end e Tech Lead em São Paulo. Sistemas web, automações com IA e interfaces em React, Next.js e Angular.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f3ee",
    theme_color: "#17181a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
