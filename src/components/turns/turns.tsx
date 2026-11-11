import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { ICONS } from "@/content/icons";
import { SOCIALS } from "@/lib/site";
import { LinkedInIcon, WhatsAppIcon } from "@/components/icons/brand";
import { Backdrop, Decor, dots, mask } from "@/components/ui/decor";
import { ExternalMark, SectionTitle } from "@/components/ui/section-title";

const CARD =
  "lift relative isolate flex flex-col gap-[18px] overflow-hidden rounded-[28px] p-[clamp(28px,3.5vw,40px)]";
const BUTTON =
  "flex items-center gap-2 rounded-full px-[18px] py-3 text-[15px] transition-[background-color,transform] duration-500 ease-out-soft hover:-translate-y-px";
const TURN_TITLE = "-mt-2.5 text-[clamp(26px,2.6vw,32px)] font-semibold leading-[1.1] tracking-[-0.02em]";

/** "Um desenvolvedor front-end, dois turnos": day job and freelance. */
export function Turns({ dictionary }: { dictionary: Dictionary }) {
  const { turns, external } = dictionary;

  return (
    <section className="relative isolate z-[1] pt-[clamp(80px,10vw,128px)]">
      <Backdrop
        style={{
          background:
            "radial-gradient(min(600px,55vw) 420px at 0% 60%, rgba(253,196,150,.24), transparent 70%), linear-gradient(rgba(23,24,26,.045) 1px, transparent 1px) 0 0 / 36px 36px, linear-gradient(90deg, rgba(23,24,26,.045) 1px, transparent 1px) 0 0 / 36px 36px",
          ...mask("radial-gradient(ellipse 55% 65% at 30% 55%, #000 0%, transparent 75%)"),
        }}
      />
      <SectionTitle className="max-w-[20ch]">{turns.title}</SectionTitle>

      <div className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-4">
        {/* Day */}
        <article data-turn="" className={`${CARD} bg-surface`}>
          <Decor style={{ background: "radial-gradient(55% 60% at 100% 0%, rgba(255,205,86,.28), rgba(255,205,86,0) 70%)" }} />
          <Decor style={{ ...dots("rgba(23,24,26,.08)", 18), ...mask("linear-gradient(210deg, #000 0%, transparent 50%)") }} />
          <Image
            data-sun-ghost=""
            aria-hidden="true"
            src={ICONS.sun}
            alt=""
            width={240}
            height={240}
            className="absolute -right-14 -bottom-16 -z-10 w-60 -rotate-[14deg] opacity-[.07]"
          />
          <div className="flex items-start justify-between">
            <Image data-sun="" src={ICONS.sun} alt="" width={72} height={72} />
            <span className="rounded-full bg-chip px-3 py-1.5 text-sm text-muted tabular-nums">{turns.day.hours}</span>
          </div>
          <p className="mt-2 text-sm text-faint">{turns.day.eyebrow}</p>
          <h3 className={TURN_TITLE}>{turns.day.title}</h3>
          <p className="text-[17px] leading-[1.55] text-muted">{turns.day.body}</p>
          <div className="mt-auto flex flex-wrap gap-2.5 pt-2.5">
            <Link href="/curriculo" className={`${BUTTON} bg-accent font-semibold hover:bg-accent-strong`}>
              <ArrowDownToLine size={16} strokeWidth={2.2} aria-hidden="true" />
              {turns.day.resume}
            </Link>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} bg-accent-wash font-medium text-accent-deep hover:bg-accent-wash-strong`}
            >
              <LinkedInIcon size={16} />
              {turns.day.linkedin}
              <ExternalMark label={external} />
            </a>
          </div>
        </article>

        {/* Night */}
        <article data-turn="" className={`${CARD} bg-accent-soft`}>
          <Decor
            style={{
              background:
                "radial-gradient(55% 60% at 100% 0%, rgba(255,255,255,.65), rgba(255,255,255,0) 70%), radial-gradient(50% 50% at 0% 100%, rgba(160,205,40,.35), rgba(160,205,40,0) 70%)",
            }}
          />
          <Decor style={{ ...dots("rgba(58,74,18,.12)", 18), ...mask("linear-gradient(210deg, #000 0%, transparent 50%)") }} />
          <Image
            data-moon-ghost=""
            aria-hidden="true"
            src={ICONS.crescentMoon}
            alt=""
            width={230}
            height={230}
            className="absolute -right-12 -bottom-14 -z-10 w-[230px] rotate-12 opacity-[.09]"
          />
          <div className="flex items-start justify-between">
            <Image data-moon="" src={ICONS.crescentMoon} alt="" width={72} height={72} />
            <span className="rounded-full bg-white/60 px-3 py-1.5 text-sm text-[#3a4a12] tabular-nums">
              {turns.night.hours}
            </span>
          </div>
          <p className="mt-2 text-sm text-[#4a5a1c]">{turns.night.eyebrow}</p>
          <h3 className={TURN_TITLE}>{turns.night.title}</h3>
          <p className="text-[17px] leading-[1.55] text-[#3a4a12]">{turns.night.body}</p>
          <div className="mt-auto flex flex-wrap gap-2.5 pt-2.5">
            <a
              href={SOCIALS.whatsapp}
              className={`${BUTTON} bg-white font-semibold shadow-[0_1px_2px_rgba(44,55,8,.12)] hover:bg-page`}
            >
              <WhatsAppIcon size={16} />
              {turns.night.whatsapp}
            </a>
            <a href="#servicos" className={`${BUTTON} bg-white/50 font-medium text-accent-deep hover:bg-white/85`}>
              {turns.night.services}
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
