import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { Locale } from "@/i18n";
import type { Resume as ResumeContent, ResumeContact } from "@/content/resume";
import { formatPeriod, spanOf, type MonthYear } from "@/lib/dates";
import { LangSwitch } from "./lang-switch";
import { PrintButton } from "./print-button";

interface ResumeProps {
  resume: ResumeContent;
  locale: Locale;
}

const LOGO_RING = "shadow-[0_0_0_1px_rgba(23,24,26,.08)]";
const LINK = "text-muted transition-colors hover:text-accent-ink";

/** Printable résumé sheet (Curriculo.dc.html). In print, nav is hidden and the sheet goes flat. */
export function Resume({ resume, locale }: ResumeProps) {
  const { labels } = resume;
  const period = (start: MonthYear, end: MonthYear | null) =>
    formatPeriod(start, end, locale, labels.present);

  return (
    <div className="mx-auto max-w-[860px] px-[clamp(16px,4vw,32px)] pt-6 pb-16 print:max-w-none print:p-0">
      <nav className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-6 print:hidden">
        <Link href="/" className={`flex items-center gap-2 text-[15px] ${LINK}`}>
          <ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          {labels.back}
        </Link>
        <div className="flex items-center gap-3">
          <LangSwitch locale={locale} label={labels.language} />
          <PrintButton label={labels.download} />
        </div>
      </nav>

      <main>
        {/* Print: flat sheet, tighter gaps and zoom .9 so it fits one A4 page
            (body text ≈ 10.8pt). Recheck the page count when adding content. */}
        <article className="flex flex-col gap-9 rounded-[28px] bg-surface p-[clamp(28px,5vw,56px)] shadow-[0_2px_6px_rgba(0,0,0,.04),0_24px_48px_rgba(0,0,0,.06)] [print-color-adjust:exact] print:gap-6 print:rounded-none print:p-0 print:shadow-none print:[zoom:0.9]">
          <header className="flex flex-wrap items-center gap-6">
            <Image
              src={resume.photo}
              alt={labels.photoAlt}
              width={96}
              height={96}
              className="size-24 rounded-full object-cover object-[50%_22%]"
            />
            <div className="min-w-60 flex-1">
              <h1 className="text-[clamp(32px,4.4vw,44px)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {resume.name}
              </h1>
              <p className="mt-1.5 text-lg text-muted">{resume.headline}</p>
              <address className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm not-italic text-muted">
                {resume.contacts.map((contact) => (
                  <Contact key={contact.label} contact={contact} />
                ))}
              </address>
            </div>
          </header>

          <section>
            <SectionTitle className="mb-3">{labels.summary}</SectionTitle>
            <p className="max-w-[68ch] text-base leading-[1.6]">{resume.summary}</p>
          </section>

          <section>
            <SectionTitle className="mb-4">{labels.experience}</SectionTitle>
            <ul className="flex flex-col gap-[22px] print:gap-4">
              {resume.jobs.map((job) => {
                const span = spanOf(job.roles);
                return (
                  <li
                    key={job.org}
                    className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 break-inside-avoid"
                  >
                    <Logo src={job.logo} size={44} className="rounded-xl" />
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-lg font-semibold">{job.org}</h3>
                        <p className="text-sm text-faint tabular-nums">
                          {period(span.start, span.end)}
                        </p>
                      </div>
                      <ul className="mt-2 flex flex-col gap-1">
                        {job.roles.map((role) => (
                          <li
                            key={role.title}
                            className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[15px]"
                          >
                            <span>{role.title}</span>
                            <span className="text-faint tabular-nums">
                              {period(role.start, role.end)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-[18px] text-[15px] leading-[1.55] text-ink-soft">
                        {job.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-8 break-inside-avoid">
            <section>
              <SectionTitle className="mb-4">{labels.education}</SectionTitle>
              <ul className="flex flex-col gap-4">
                {resume.education.map((item) => (
                  <li key={item.course} className="flex items-center gap-3.5">
                    <Logo src={item.logo} size={40} className="rounded-[10px]" />
                    <div>
                      <h3 className="text-base font-semibold">
                        {item.course}
                        {item.level === "technical" &&
                          ` (${labels.educationLevels.technical.toLowerCase()})`}
                      </h3>
                      <p className="text-sm text-faint">
                        {item.org} · {period(item.start, item.end)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SectionTitle className="mb-4">{labels.languages}</SectionTitle>
              <ul className="flex flex-col gap-4">
                {resume.certificates.map((cert) => (
                  <li key={cert.title} className="flex items-center gap-3.5">
                    <Logo src={cert.logo} size={40} className="rounded-[10px]" />
                    <div>
                      <h3 className="text-base font-semibold">{cert.title}</h3>
                      <p className="text-sm">
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-faint underline transition-colors hover:text-accent-ink"
                        >
                          {cert.issuer}
                        </a>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              {resume.languages.map((language) => (
                <p key={language} className="mt-3.5 text-[15px] text-ink-soft">
                  {language}
                </p>
              ))}
            </section>
          </div>

          <section className="break-inside-avoid">
            <SectionTitle className="mb-3.5">{labels.skills}</SectionTitle>
            <ul className="flex flex-wrap gap-1.5">
              {resume.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-chip px-3 py-1.5 text-sm font-medium text-ink-soft"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}

function SectionTitle({ children, className }: { children: ReactNode; className: string }) {
  return (
    <h2
      className={`text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-ink ${className}`}
    >
      {children}
    </h2>
  );
}

/** Company/school logo. Decorative: the name sits right next to it. */
function Logo({ src, size, className }: { src: string; size: number; className: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      className={`object-cover ${LOGO_RING} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

function Contact({ contact }: { contact: ResumeContact }) {
  if (!contact.href) return <span>{contact.label}</span>;

  const external = contact.href.startsWith("http");
  return (
    <a
      href={contact.href}
      className={`underline ${LINK}`}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {contact.label}
    </a>
  );
}
