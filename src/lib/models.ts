import type { Metadata } from "next";
import { whatsappLink } from "@/lib/site";

export type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/** Keeps only what a business or city name needs, so a link can't inject anything else. */
function clean(value: string | string[] | undefined, max: number) {
  const text = Array.isArray(value) ? value[0] : value;
  return (text ?? "")
    .replace(/[^\p{L}\p{N} .&'-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/**
 * Personalises a model from its link: /modelos/dentista?nome=Clínica+Tal&cidade=Suzano
 * Both are optional.
 */
export async function readModelParams(searchParams: SearchParams) {
  const params = await searchParams;
  return { name: clean(params.nome, 40), city: clean(params.cidade, 40) };
}

/** WhatsApp link of every button in a model: it reaches santicode, not a real business. */
export const modelLink = (trade: string, name: string) =>
  whatsappLink(`Oi! Vi o modelo de site pra ${trade}${name ? ` com o nome ${name}` : ""} e quero um assim.`);

/** Models are samples: they stay out of search results. */
export const modelMetadata = (title: string, description: string): Metadata => ({
  title: `${title} | Modelo santicode`,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: null },
});
