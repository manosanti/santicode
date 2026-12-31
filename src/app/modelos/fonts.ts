import localFont from "next/font/local";

/** Each model has its own typeface, so it never looks like the santicode site. */
export const figtree = localFont({
  src: "./fonts/figtree.woff2",
  weight: "300 900",
  variable: "--font-figtree",
  preload: false,
});

export const newsreader = localFont({
  src: "./fonts/newsreader.woff2",
  weight: "200 800",
  variable: "--font-newsreader",
  preload: false,
});

export const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  preload: false,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
