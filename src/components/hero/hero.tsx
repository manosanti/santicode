import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { ICONS, TECH_ICONS } from "@/content/icons";
import { SOCIALS } from "@/lib/site";
import { Backdrop, Decor, dots, mask } from "@/components/ui/decor";

/** Profile photo. The design uses profile-2.png; swap here once it is in /public. */
const PHOTO = "/images/linkedin.png";

const TILE = "lift relative isolate overflow-hidden rounded-[28px]";
const ICON_BOX =
  "flex size-[72px] shrink-0 items-center justify-center rounded-[22px] bg-white/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,.9),0_6px_16px_-8px_rgba(23,24,26,.2)]";
const ARROW =
  "flex size-[46px] shrink-0 items-center justify-center rounded-full bg-white/75";

/**
 * Bento hero: 4 columns on desktop, 2 below 900px (wide cards span both,
 * the two small tiles sit side by side).
 */
export function Hero({ dictionary }: { dictionary: Dictionary }) {
  const { hero } = dictionary;

  return (
    <section className="relative isolate grid auto-rows-[minmax(150px,auto)] grid-cols-2 gap-3.5 pt-[clamp(28px,4vw,48px)] min-[901px]:grid-cols-4">
      <Backdrop
        className="-top-[120px] -bottom-20"
        style={{
          background:
            "radial-gradient(min(640px,55vw) 420px at 85% 35%, rgba(200,245,58,.14), transparent 70%), radial-gradient(min(560px,50vw) 380px at 10% 75%, rgba(147,184,247,.1), transparent 70%)",
          ...mask("linear-gradient(180deg, transparent 0%, #000 25%, #000 70%, transparent 100%)"),
        }}
      />

      {/* Intro */}
      <div
        className={`${TILE} col-span-2 flex flex-col justify-between gap-8 bg-surface p-[clamp(28px,3.5vw,44px)] min-[901px]:row-span-2`}
      >
        <Decor
          style={{
            background:
              "radial-gradient(42% 55% at 92% 8%, rgba(200,245,58,.32), rgba(200,245,58,0) 70%), radial-gradient(38% 50% at 70% 0%, rgba(147,184,247,.22), rgba(147,184,247,0) 70%)",
          }}
        />
        <Decor style={{ ...dots("rgba(23,24,26,.09)", 18), ...mask("linear-gradient(200deg, #000 0%, transparent 45%)") }} />
        <p className="text-base text-muted">{hero.greeting}</p>
        <div>
          <h1 className="text-[clamp(38px,4.6vw,60px)] font-semibold leading-[1.02] tracking-[-0.04em]">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.55] text-muted">{hero.subtitle}</p>
        </div>
      </div>

      {/* Photo */}
      <div className={`${TILE} col-span-2 min-h-[300px] bg-track min-[901px]:col-span-1 min-[901px]:row-span-2`}>
        <Image
          src={PHOTO}
          alt={hero.photoAlt}
          fill
          preload
          sizes="(max-width: 900px) 100vw, 300px"
          className="object-cover"
        />
        <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white/[.92] px-3 py-[7px] text-sm font-medium">
          📍 {hero.location}
        </span>
      </div>

      {/* Availability */}
      <div
        data-tile=""
        className={`${TILE} col-span-1 flex flex-col justify-between gap-4 bg-accent-soft p-6 [container-type:inline-size]`}
      >
        <Decor
          style={{
            background:
              "radial-gradient(70% 60% at 100% 0%, rgba(255,255,255,.7), rgba(255,255,255,0) 70%), radial-gradient(60% 60% at 0% 100%, rgba(160,205,40,.35), rgba(160,205,40,0) 70%)",
          }}
        />
        <Decor style={{ ...dots("rgba(58,74,18,.13)", 16), ...mask("linear-gradient(200deg, #000 0%, transparent 55%)") }} />
        <Image
          aria-hidden="true"
          src={ICONS.rocket}
          alt=""
          width={150}
          height={150}
          className="absolute -right-[34px] -bottom-[30px] -z-10 -rotate-[8deg] opacity-10"
        />
        <Image
          data-rocket=""
          src={ICONS.rocket}
          alt=""
          width={56}
          height={56}
          className="size-14 drop-shadow-[0_8px_10px_rgba(58,74,18,.25)]"
        />
        <div>
          <p className="flex items-center gap-2 text-sm text-[#3a4a12]">
            <span className="relative size-2">
              <span data-ping="" className="absolute inset-0 rounded-full bg-[#3d8b00]" />
              <span className="absolute inset-0 rounded-full bg-[#3d8b00]" />
            </span>
            {hero.availability.status}
          </p>
          <p className="mt-1 text-[19px] font-semibold">{hero.availability.title}</p>
        </div>
      </div>

      {/* Main stack */}
      <div data-tile="" className={`${TILE} col-span-1 flex flex-col justify-between gap-4 bg-surface p-6`}>
        <Decor
          style={{
            background:
              "radial-gradient(60% 55% at 0% 0%, rgba(97,218,251,.16), rgba(97,218,251,0) 70%), radial-gradient(60% 55% at 100% 10%, rgba(221,0,49,.08), rgba(221,0,49,0) 70%)",
          }}
        />
        <Decor style={{ ...dots("rgba(23,24,26,.08)", 16), ...mask("linear-gradient(180deg, #000 0%, transparent 55%)") }} />
        <div data-stackico="" className="flex items-center gap-2">
          {(["React", "Next.js", "Angular"] as const).map((tech) => (
            <span
              key={tech}
              className="flex size-[46px] items-center justify-center rounded-[14px] bg-white shadow-[0_1px_2px_rgba(23,24,26,.08),0_4px_10px_-4px_rgba(23,24,26,.12)]"
            >
              <Image src={TECH_ICONS[tech]} alt={tech} width={26} height={26} />
            </span>
          ))}
          <span
            title={hero.stack.more}
            className="flex h-[30px] items-center rounded-full bg-chip px-2.5 text-[13px] font-semibold text-muted"
          >
            +5
            <span className="sr-only">: {hero.stack.more}</span>
          </span>
        </div>
        <div>
          <p className="text-sm text-faint">{hero.stack.label}</p>
          <p className="mt-1 text-[19px] font-semibold">{hero.stack.title}</p>
        </div>
      </div>

      {/* Recruiting → résumé */}
      <Link
        href="/curriculo"
        data-tile=""
        className={`${TILE} col-span-2 flex items-center gap-5 bg-tint-blue px-6 py-[22px]`}
      >
        <Decor style={{ background: "radial-gradient(50% 90% at 100% 0%, rgba(255,255,255,.75), rgba(255,255,255,0) 70%)" }} />
        <Decor style={{ ...dots("rgba(40,64,110,.12)", 16), ...mask("linear-gradient(270deg, #000 0%, transparent 55%)") }} />
        <Image
          aria-hidden="true"
          src={ICONS.briefcase}
          alt=""
          width={150}
          height={150}
          className="absolute right-[60px] -bottom-[46px] -z-10 -rotate-12 opacity-10"
        />
        <span className={ICON_BOX}>
          <Image data-wiggle="" src={ICONS.briefcase} alt="" width={48} height={48} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-[#3c4f6e]">{hero.recruiting.eyebrow}</span>
          <span className="mt-0.5 block text-[22px] font-semibold tracking-[-0.015em]">{hero.recruiting.title}</span>
          <span className="mt-1 block text-sm text-[#3c4f6e]">{hero.recruiting.note}</span>
        </span>
        <span data-arrow="" aria-hidden="true" className={ARROW}>
          <ChevronRight size={18} strokeWidth={2.4} />
        </span>
      </Link>

      {/* Project → WhatsApp */}
      <a
        href={SOCIALS.whatsapp}
        data-tile=""
        className={`${TILE} col-span-2 flex items-center gap-5 bg-tint-peach px-6 py-[22px]`}
      >
        <Decor
          style={{
            background:
              "radial-gradient(50% 90% at 100% 0%, rgba(255,255,255,.75), rgba(255,255,255,0) 70%), radial-gradient(40% 80% at 8% 50%, rgba(255,196,80,.3), rgba(255,196,80,0) 70%)",
          }}
        />
        <Decor style={{ ...dots("rgba(122,74,44,.12)", 16), ...mask("linear-gradient(270deg, #000 0%, transparent 55%)") }} />
        <Image
          aria-hidden="true"
          src={ICONS.lightBulb}
          alt=""
          width={150}
          height={150}
          className="absolute right-[60px] -bottom-[50px] -z-10 rotate-[14deg] opacity-10"
        />
        <span className={ICON_BOX}>
          <Image data-glow="" src={ICONS.lightBulb} alt="" width={48} height={48} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-[#7a4a2c]">{hero.project.eyebrow}</span>
          <span className="mt-0.5 block text-[22px] font-semibold tracking-[-0.015em]">{hero.project.title}</span>
          <span className="mt-1 block text-sm text-[#7a4a2c]">{hero.project.note}</span>
        </span>
        <span data-arrow="" aria-hidden="true" className={ARROW}>
          <ChevronRight size={18} strokeWidth={2.4} />
        </span>
      </a>
    </section>
  );
}
