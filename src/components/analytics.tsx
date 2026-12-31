"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { GA_ID, isLiveSite, readConsent, saveConsent, subscribeToConsent, trackContactClick } from "@/lib/analytics";

/** `undefined` on the server and on the first render, before the browser is read. */
const useConsent = () => useSyncExternalStore(subscribeToConsent, readConsent, () => undefined);

const BUTTON = "h-12 cursor-pointer rounded-[14px] px-5 text-[17px] font-semibold transition-colors";

/** Google Analytics. Nothing loads from Google before the visitor says yes. */
export function Analytics() {
  const consent = useConsent();

  if (consent === undefined || consent === "denied") return null;
  if (consent === null) return <ConsentNotice />;
  return isLiveSite() ? <GoogleTag /> : null;
}

function GoogleTag() {
  useEffect(() => {
    document.addEventListener("click", trackContactClick);
    return () => document.removeEventListener("click", trackContactClick);
  }, []);

  return (
    <>
      <Script id="ga-config">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
gtag("consent", "default", {
  analytics_storage: "granted",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
});
gtag("js", new Date());
gtag("config", "${GA_ID}", { allow_google_signals: false });`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
    </>
  );
}

function ConsentNotice() {
  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-50 rounded-3xl bg-surface p-5 text-ink shadow-[0_12px_40px_rgb(23_24_26/.28)] min-[700px]:right-auto min-[700px]:bottom-6 min-[700px]:left-6 min-[700px]:max-w-[420px] min-[700px]:p-6"
    >
      <p className="text-[17px] leading-[1.4]">
        Podemos usar cookies do Google Analytics pra contar as visitas e os cliques?{" "}
        <a href="/privacidade" className="font-semibold underline underline-offset-4">
          Como funciona
        </a>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button type="button" onClick={() => saveConsent("denied")} className={`${BUTTON} bg-sand hover:bg-line`}>
          Não
        </button>
        <button type="button" onClick={() => saveConsent("granted")} className={`${BUTTON} bg-accent hover:bg-accent-strong`}>
          Pode usar
        </button>
      </div>
    </section>
  );
}

const STATUS = {
  granted: "Você permitiu os cookies do Google Analytics neste navegador.",
  denied: "Você não permitiu os cookies do Google Analytics neste navegador.",
};

/** Current answer and the way to change it, for the privacy page. */
export function ConsentStatus() {
  const consent = useConsent();
  if (!consent) return <p>Você ainda não respondeu ao aviso de cookies neste navegador.</p>;

  return (
    <>
      <p>{STATUS[consent]}</p>
      <button type="button" onClick={() => saveConsent(null)} className={`${BUTTON} bg-ink text-page hover:bg-coal`}>
        Mudar minha escolha
      </button>
    </>
  );
}
