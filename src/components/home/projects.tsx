"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type TouchEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Moon, Sun } from "lucide-react";
import { Symbol } from "@/components/brand/logo";
import { ActionLink } from "@/components/ui/action-link";
import { Container, SECTION } from "@/components/ui/layout";
import {
  ENCAIXE_SCREENS,
  FINISHES,
  kitchenImage,
  PROJECTS,
  SCREENS,
  type Light,
  type Project,
} from "@/content/projects";
import { whatsappLink } from "@/lib/site";

const COUNT = PROJECTS.length;
const SWIPE_DISTANCE = 50;
const INFO =
  "z-10 flex flex-col gap-[18px] px-[22px] pt-[26px] pb-7 min-[900px]:absolute min-[900px]:inset-y-9 min-[900px]:right-9 min-[900px]:w-[clamp(320px,27vw,372px)] min-[900px]:justify-center min-[900px]:gap-6 min-[900px]:rounded-3xl min-[900px]:p-7";

/**
 * Projects carousel. Any link to a project's hash (/#encaixe) scrolls here
 * and opens that slide, so the industry list and the footer just use links.
 */
export function Projects() {
  const [index, setIndex] = useState(0);
  const touchX = useRef(0);

  useEffect(() => {
    const openFromHash = () => {
      const found = PROJECTS.findIndex(({ id }) => `#${id}` === window.location.hash);
      if (found >= 0) setIndex(found);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const goTo = (next: number) => {
    const wrapped = (next + COUNT) % COUNT;
    setIndex(wrapped);
    // Keeps the hash in sync, so a later link to the previous project still fires hashchange.
    window.history.replaceState(null, "", `#${PROJECTS[wrapped].id}`);
  };

  const onTouchEnd = (event: TouchEvent) => {
    const distance = event.changedTouches[0].clientX - touchX.current;
    const next = index + (distance < 0 ? 1 : -1);
    if (Math.abs(distance) > SWIPE_DISTANCE && next >= 0 && next < COUNT) goTo(next);
  };

  const slides: Record<Project["id"], ReactNode> = {
    "orcamento-vivo": <OrcamentoVivo project={PROJECTS[0]} />,
    encaixe: <Encaixe project={PROJECTS[1]} />,
    "ta-pronto": (
      <ScreenSlide project={PROJECTS[2]} className="bg-ink text-page" tone="yellow" frame="border-accent" {...SCREENS.taPronto} />
    ),
    "margem-real": (
      <ScreenSlide project={PROJECTS[3]} className="bg-sand" tone="ink" frame="border-ink" {...SCREENS.margemReal} />
    ),
  };

  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className={`relative isolate ${SECTION}`}>
      <Symbol className="absolute top-10 right-[-6vw] -z-10 h-auto w-[max(56vw,420px)] text-tint" />
      {/* Hash targets. They can't be on the slides: the browser would scroll the track. */}
      {PROJECTS.map(({ id }) => (
        <span key={id} id={id} className="absolute top-0" />
      ))}

      <Container className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2
            id="projetos-titulo"
            className="text-[clamp(50px,9.4vw,138px)] font-semibold leading-[.9] tracking-[-0.04em]"
          >
            <span className="relative inline-block">
              Pode mexer.
              <Cursor />
            </span>
          </h2>
          <p className="mt-[22px] text-[22px] leading-[1.4]">
            Sistemas da santicode, com dados de demonstração.
          </p>
        </div>
        <div className="flex gap-2.5">
          <ArrowButton label="Projeto anterior" onClick={() => goTo(index - 1)} className="bg-ink text-page">
            <ArrowLeft size={30} strokeWidth={2.6} aria-hidden="true" />
          </ArrowButton>
          <ArrowButton label="Próximo projeto" onClick={() => goTo(index + 1)} className="bg-accent text-ink">
            <ArrowRight size={30} strokeWidth={2.6} aria-hidden="true" />
          </ArrowButton>
        </div>
      </Container>

      <div
        role="group"
        aria-roledescription="carrossel"
        aria-label="Projetos da santicode"
        className="stage mt-[clamp(36px,4vw,56px)] mb-7"
        onTouchStart={(event) => {
          touchX.current = event.changedTouches[0].clientX;
        }}
        onTouchEnd={onTouchEnd}
      >
        <div className="stage-track" style={{ "--index": index } as CSSProperties}>
          {PROJECTS.map(({ id, name }, i) => (
            <div
              key={id}
              className={`relative flex shrink-0 grow-0 basis-(--slide) transition-opacity duration-300 ${
                i === index ? "" : "opacity-45"
              }`}
            >
              <article
                aria-label={name}
                inert={i !== index}
                className="flex w-full flex-col overflow-hidden rounded-[26px] min-[900px]:h-[min(52vw,740px)] min-[900px]:min-h-[670px] min-[900px]:rounded-[32px]"
              >
                {slides[id]}
              </article>
              {i !== index && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => goTo(i)}
                  className="absolute inset-0 cursor-pointer"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <Container>
        <div role="group" aria-label="Escolher projeto" className="grid grid-cols-2 gap-x-5 gap-y-3 min-[900px]:grid-cols-4">
          {PROJECTS.map(({ id, name, industry, icon: Icon }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={i === index}
              onClick={() => goTo(i)}
              className={`cursor-pointer border-t-[6px] pt-4 pb-2.5 text-left transition-colors ${
                i === index ? "border-accent" : "border-[#d3d0c5] hover:border-ink"
              }`}
            >
              <strong className="flex items-center gap-2 text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.15] tracking-[-0.02em]">
                <Icon size={22} strokeWidth={2.2} aria-hidden="true" className="shrink-0" />
                {name}
              </strong>
              <span className="text-muted">{industry}</span>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Cursor tapping the title: a hint that the demos respond. */
function Cursor() {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      strokeWidth="6"
      className="absolute bottom-[-.24em] left-full size-[.62em] overflow-visible stroke-ink"
    >
      <path d="M22 4V14M4 22H14M9 9l7 7" strokeLinecap="round" className="cursor-spark" />
      <path d="M28 28 90 51 62 62 51 90Z" strokeLinejoin="round" className="cursor-tap fill-accent" />
    </svg>
  );
}

function ArrowButton({
  label,
  onClick,
  className,
  children,
}: {
  label: string;
  onClick: () => void;
  className: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex size-[60px] cursor-pointer items-center justify-center rounded-[20px] transition-transform hover:-translate-y-1 motion-reduce:transition-none min-[900px]:size-[72px] ${className}`}
    >
      {children}
    </button>
  );
}

function ProjectTitle({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <>
      <h3 className="text-[clamp(42px,4.5vw,66px)] font-semibold leading-[.94] tracking-[-0.04em]">
        {project.name}
      </h3>
      <p className={`text-[21px] leading-[1.35] ${className}`}>{project.text}</p>
    </>
  );
}

function WantOne({ project, tone }: { project: Project; tone: "yellow" | "ink" | "inkOnYellow" }) {
  return (
    <ActionLink
      href={whatsappLink(`Oi! Vi o ${project.name} no site e quero um assim.`)}
      tone={tone}
      className="self-start"
    >
      Quero um assim
    </ActionLink>
  );
}

/** Kitchen that changes finish and light, with the price of each finish. */
function OrcamentoVivo({ project }: { project: Project }) {
  const [finish, setFinish] = useState(0);
  const [light, setLight] = useState<Light>("dia");
  // The other renders only download once the visitor reaches for the controls.
  const [armed, setArmed] = useState(false);
  const current = FINISHES[finish];

  return (
    <div
      className="relative flex grow flex-col bg-surface min-[900px]:bg-[#d9d7d2]"
      onPointerEnter={() => setArmed(true)}
      onFocus={() => setArmed(true)}
    >
      <div
        role="img"
        aria-label={`Cozinha planejada em 3D no acabamento ${current.name}`}
        className="relative aspect-4/3 min-[900px]:absolute min-[900px]:inset-0 min-[900px]:aspect-auto"
      >
        {FINISHES.flatMap(({ id }, i) =>
          (["dia", "noite"] as const).map((option) => {
            const active = i === finish && option === light;
            if (!active && !armed) return null;
            return (
              <Image
                key={`${id}-${option}`}
                src={kitchenImage(id, option)}
                alt=""
                fill
                sizes="(min-width: 900px) 86vw, 90vw"
                className={`object-cover object-[0_60%] transition-opacity duration-300 ${active ? "" : "opacity-0"}`}
              />
            );
          }),
        )}
      </div>

      <div className={`${INFO} min-[900px]:bg-surface`}>
        <ProjectTitle project={project} className="text-muted" />
        <div>
          <div role="group" aria-label="Acabamento" className="grid grid-cols-4 gap-2.5">
            {FINISHES.map(({ id, name, color }, i) => (
              <button
                key={id}
                type="button"
                aria-label={name}
                aria-pressed={i === finish}
                onClick={() => setFinish(i)}
                style={{ background: color }}
                className={`h-[60px] cursor-pointer rounded-[14px] border-[3px] border-surface ring-ink ${
                  i === finish ? "ring-3" : "ring-1 ring-line"
                }`}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <strong className="text-[19px] font-semibold">{current.name}</strong>
            <div role="group" aria-label="Iluminação" className="flex rounded-xl bg-chip p-1">
              {(
                [
                  ["dia", "Dia", Sun],
                  ["noite", "Noite", Moon],
                ] as const
              ).map(([option, label, Icon]) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={light === option}
                  onClick={() => setLight(option)}
                  className={`flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[9px] px-3 text-base ${
                    light === option ? "bg-surface" : ""
                  }`}
                >
                  <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <p
            aria-live="polite"
            className="mt-[18px] whitespace-nowrap border-t border-line pt-[18px] text-[48px] font-semibold leading-none tracking-[-0.035em] tabular-nums"
          >
            {current.price}
          </p>
        </div>
        <WantOne project={project} tone="ink" />
      </div>
    </div>
  );
}

function Encaixe({ project }: { project: Project }) {
  const [screen, setScreen] = useState(0);
  const { src, alt } = ENCAIXE_SCREENS[screen];

  return (
    <ScreenSlide
      project={project}
      className="bg-accent"
      tone="inkOnYellow"
      frame="border-ink"
      screen={src}
      screenAlt={alt}
      {...SCREENS.encaixe}
    >
      <div role="group" aria-label="Telas do Encaixe" className="flex flex-col gap-2">
        {ENCAIXE_SCREENS.map(({ name, icon: Icon }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === screen}
            onClick={() => setScreen(i)}
            className={`flex min-h-[54px] cursor-pointer items-center gap-3 rounded-[14px] px-5 text-xl font-semibold ${
              i === screen ? "bg-ink text-page" : "bg-accent-soft"
            }`}
          >
            <Icon size={22} strokeWidth={2.2} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
    </ScreenSlide>
  );
}

interface ScreenSlideProps {
  project: Project;
  className: string;
  tone: "yellow" | "ink" | "inkOnYellow";
  /** Border color of the phone. */
  frame: string;
  screen: string;
  screenAlt: string;
  phone: string;
  phoneAlt: string;
  children?: ReactNode;
}

/** System screen on the left, the customer's phone over it, copy on the right. */
function ScreenSlide({ project, className, tone, frame, screen, screenAlt, phone, phoneAlt, children }: ScreenSlideProps) {
  return (
    <div className={`relative flex grow flex-col ${className}`}>
      <div className="relative min-h-[264px] grow min-[900px]:absolute min-[900px]:inset-y-0 min-[900px]:left-0 min-[900px]:right-[clamp(370px,31.5vw,440px)]">
        <div className="absolute top-[7%] left-0 aspect-[1.59] w-[92%] overflow-hidden rounded-r-[14px] bg-surface shadow-[0_26px_60px_rgba(23,24,26,.24)] min-[900px]:top-[10%] min-[900px]:aspect-auto min-[900px]:h-4/5 min-[900px]:w-[calc(100%-26px)] min-[900px]:rounded-r-[20px]">
          <Image src={screen} alt={screenAlt} fill sizes="(min-width: 900px) 62vw, 83vw" className="object-cover object-top-left" />
        </div>
        <div
          className={`absolute right-3.5 bottom-0 aspect-[390/680] h-[84%] overflow-hidden rounded-[20px] border-[5px] bg-surface shadow-[0_24px_50px_rgba(23,24,26,.32)] min-[900px]:-right-3.5 min-[900px]:bottom-[5%] min-[900px]:h-[62%] min-[900px]:rounded-[30px] min-[900px]:border-[7px] ${frame}`}
        >
          <Image src={phone} alt={phoneAlt} fill sizes="280px" className="object-cover object-top" />
        </div>
      </div>
      <div className={INFO}>
        <ProjectTitle project={project} className={tone === "yellow" ? "text-[#d3d4cc]" : ""} />
        {children}
        <WantOne project={project} tone={tone} />
      </div>
    </div>
  );
}
