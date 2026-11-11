"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Link2 } from "lucide-react";
import { KIND_ICONS, type TimelineGroup, type TimelineKind } from "@/content/timeline";

interface TimelineTabsProps {
  groups: TimelineGroup[];
  labels: {
    tabsLabel: string;
    tabs: Record<TimelineGroup["id"], string>;
    kinds: Record<TimelineKind, string>;
    viewCertificate: string;
    external: string;
  };
}

/** Tabs (Experiência profissional · Formações · Certificações) over a vertical timeline. */
export function TimelineTabs({ groups, labels }: TimelineTabsProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const group = groups[active];

  // Arrow keys move between tabs (WAI-ARIA tabs pattern, automatic activation).
  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    const jump = { Home: 0, End: groups.length - 1 }[event.key];
    if (step === undefined && jump === undefined) return;
    event.preventDefault();
    const next = jump ?? (active + step! + groups.length) % groups.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-5">
      <div
        role="tablist"
        aria-label={labels.tabsLabel}
        onKeyDown={onKeyDown}
        // 23px = a full pill for one row, and a rounded box (not a blob) if it wraps.
        className="flex flex-wrap gap-1 self-start rounded-[23px] bg-track p-1"
      >
        {groups.map((g, i) => {
          const selected = i === active;
          return (
            <button
              key={g.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${baseId}-tab-${g.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`cursor-pointer rounded-full px-3.5 py-[9px] text-[15px] font-medium transition-[background-color,box-shadow] duration-200 ${
                selected ? "bg-surface shadow-[0_1px_3px_rgba(0,0,0,.12)]" : "bg-transparent"
              }`}
            >
              {labels.tabs[g.id]} <span className="text-faint tabular-nums">{g.items.length}</span>
            </button>
          );
        })}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${group.id}`}>
        <ol className="relative flex flex-col gap-2.5">
          {group.items.length > 1 && (
            <span aria-hidden="true" className="absolute top-[30px] bottom-[30px] left-[21px] w-0.5 rounded-sm bg-line" />
          )}
          {group.items.map((item) => (
            <li key={`${item.title}-${item.period ?? item.href}`} className="flex items-center gap-3.5">
              <span
                title={labels.kinds[item.kind]}
                className="relative z-[1] flex size-11 shrink-0 items-center justify-center rounded-full bg-surface shadow-[0_0_0_4px_var(--bg),0_2px_8px_-2px_rgba(23,24,26,.18)]"
              >
                <Image src={KIND_ICONS[item.kind]} alt={labels.kinds[item.kind]} width={26} height={26} />
              </span>
              <div
                className={`lift flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2.5 rounded-[18px] px-[22px] py-[18px] ${
                  item.current ? "bg-accent-soft" : "bg-surface"
                }`}
              >
                <div className="min-w-0 flex-1 basis-44">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1.5 flex items-center gap-2 text-[15px] text-faint">
                    <Image
                      src={item.logo}
                      alt=""
                      width={22}
                      height={22}
                      className="size-[22px] rounded-md object-cover shadow-[0_0_0_1px_rgba(23,24,26,.08)]"
                    />
                    {item.org}
                  </p>
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-accent-wash px-3.5 py-2 text-sm font-medium text-accent-deep transition-colors hover:bg-accent-wash-strong"
                  >
                    {labels.viewCertificate}
                    <Link2 size={14} strokeWidth={2.2} aria-hidden="true" />
                    <span className="sr-only"> ({labels.external})</span>
                  </a>
                ) : (
                  <span className="whitespace-nowrap rounded-full bg-ink/6 px-3 py-[7px] text-sm text-muted tabular-nums">
                    {item.period}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
