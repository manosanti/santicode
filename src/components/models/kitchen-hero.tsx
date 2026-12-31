"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";

const FINISHES = [
  { id: "freijo", label: "Freijó", swatch: "#b9803f" },
  { id: "verde", label: "Verde sálvia", swatch: "#a7b28d" },
  { id: "grafite", label: "Grafite", swatch: "#3d3d3e" },
  { id: "branco", label: "Branco", swatch: "#f4f2ec" },
] as const;

const LIGHTS = [
  { id: "dia", label: "Dia" },
  { id: "noite", label: "Noite" },
] as const;

/** Kitchen render with the finish and light pickers. The picks swap the image. */
export function KitchenHero({ title, action }: { title: ReactNode; action: ReactNode }) {
  const [finish, setFinish] = useState<(typeof FINISHES)[number]["id"]>("freijo");
  const [light, setLight] = useState<(typeof LIGHTS)[number]["id"]>("dia");
  const label = FINISHES.find(({ id }) => id === finish)?.label;

  return (
    <div className="grid min-[1000px]:grid-cols-[1.45fr_1fr] min-[1000px]:grid-rows-[1fr_auto_auto_1fr]">
      <div className="relative order-2 aspect-[5/4] overflow-hidden min-[1000px]:row-span-full min-[1000px]:aspect-auto min-[1000px]:min-h-[min(760px,calc(100svh-137px))]">
        <Image
          src={`/images/projetos/cozinha-${finish}-${light}.webp`}
          alt={`Cozinha planejada no acabamento ${label}, de ${light}`}
          fill
          preload
          sizes="(min-width: 1000px) 85vw, 160vw"
          className="object-cover object-[16%_50%]"
        />
      </div>
      <div className="order-1 px-[clamp(20px,4vw,64px)] pt-9 pb-8 min-[1000px]:col-start-2 min-[1000px]:row-start-2 min-[1000px]:pb-7">
        {title}
      </div>
      <div className="order-3 flex flex-col px-[clamp(20px,4vw,64px)] pt-7 pb-4 min-[1000px]:col-start-2 min-[1000px]:row-start-3 min-[1000px]:pt-0 min-[1000px]:pb-9">
        <div className="grid gap-5">
          <Picker legend="Acabamento">
            {FINISHES.map(({ id, label, swatch }) => (
              <Option key={id} active={finish === id} onClick={() => setFinish(id)}>
                <span className="size-6 rounded-full border border-black/25" style={{ background: swatch }} />
                {label}
              </Option>
            ))}
          </Picker>
          <Picker legend="Luz">
            {LIGHTS.map(({ id, label }) => (
              <Option key={id} active={light === id} onClick={() => setLight(id)}>
                {label}
              </Option>
            ))}
          </Picker>
        </div>
        {action}
      </div>
    </div>
  );
}

function Picker({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={legend}>
      <p className="mb-2 text-[17px] text-(--soft)">{legend}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Option({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md border border-[#a9a7a1] px-3.5 text-[17px] font-medium transition-colors hover:border-(--coal) aria-pressed:border-(--coal) aria-pressed:bg-(--coal) aria-pressed:text-white"
    >
      {children}
    </button>
  );
}
