import type { MetadataRoute } from "next";
import { AUTHOR_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${AUTHOR_NAME} — Portfolio`,
    short_name: AUTHOR_NAME,
    description:
      "Desenvolvedor front-end (Angular e React + TypeScript) com visão de produto.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5f2",
    theme_color: "#e8543a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
