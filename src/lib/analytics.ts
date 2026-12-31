/** GA4 property of santicode.com.br. Not a secret: it ships in the page. */
export const GA_ID = "G-EBQ2Z3FPD6";

/** Only the live site is measured, so local runs and Vercel previews stay out of the numbers. */
const LIVE_HOST = /(^|\.)santicode\.com\.br$/;

const STORAGE_KEY = "santicode-medicao";

/** `null`: the visitor hasn't answered yet. */
export type Consent = "granted" | "denied" | null;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    [disableFlag: `ga-disable-${string}`]: boolean | undefined;
  }
}

const listeners = new Set<() => void>();
/** Undefined until the first read. Also holds the answer when the browser blocks storage. */
let current: Consent | undefined;

export const isLiveSite = () => LIVE_HOST.test(window.location.hostname);

export function readConsent(): Consent {
  if (current === undefined) {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      current = saved === "granted" || saved === "denied" ? saved : null;
    } catch {
      current = null;
    }
  }
  return current;
}

export function subscribeToConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Saves the answer. `null` forgets it, and the notice shows up again. */
export function saveConsent(next: Consent) {
  current = next;
  try {
    if (next) window.localStorage.setItem(STORAGE_KEY, next);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage blocked: the answer lasts until the page closes.
  }
  // Google's own switch: stops a tag that is already on the page.
  window[`ga-disable-${GA_ID}`] = next !== "granted";
  if (next !== "granted") deleteCookies();
  listeners.forEach((listener) => listener());
}

function deleteCookies() {
  const domain = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}

/** Counts clicks on WhatsApp and e-mail links, whatever the page they are on. */
export function trackContactClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link) return;

  if (link.href.startsWith("https://wa.me/")) {
    const project = link.closest("article")?.getAttribute("aria-label");
    const text = link.textContent.trim();
    window.gtag?.("event", "clique_whatsapp", { link_text: project ? `${text} (${project})` : text });
  } else if (link.href.startsWith("mailto:")) {
    window.gtag?.("event", "clique_email");
  }
}
