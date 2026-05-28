import { cookies } from "next/headers";
import { defaultLocale, locales, type Locale } from "./locales";

const COOKIE_NAME = "locale";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;

  if (value && locales.includes(value as Locale)) {
    return value as Locale;
  }

  return defaultLocale;
}
