import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { getLocale } from "@/i18n";
import { buildMetadata, buildJsonLd } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return buildMetadata(locale);
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const jsonLd = buildJsonLd(locale);

  return (
    <html lang={locale} className={`${bricolage.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
