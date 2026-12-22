import { ExternalLink, Star } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import { Container, SECTION, SectionTitle } from "@/components/ui/layout";
import { RATING, REVIEWS, showReviews } from "@/content/reviews";
import { COMPANY } from "@/lib/site";

/** Google reviews. Renders nothing until content/reviews.ts has enough real ones. */
export function Reviews() {
  if (!showReviews) return null;

  return (
    <section id="avaliacoes" className={SECTION}>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
          <SectionTitle className="max-w-[720px] text-balance">Quem contratou, avaliou no Google</SectionTitle>
          {RATING && (
            <p className="flex items-center gap-[18px]">
              <strong className="text-[clamp(46px,5vw,72px)] font-semibold leading-none tracking-[-0.04em]">
                {RATING.score}
              </strong>
              <span className="text-muted">{RATING.count} avaliações</span>
            </p>
          )}
        </div>
        <ul className="mt-11 grid gap-5 min-[900px]:grid-cols-3">
          {REVIEWS.map(({ stars, text, author, business, url }) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener"
                className="group flex h-full flex-col gap-[18px] rounded-[22px] bg-surface p-7 transition-transform hover:-translate-y-1 motion-reduce:transition-none"
              >
                <span role="img" aria-label={`${stars} de 5 estrelas`} className="flex gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={24}
                      aria-hidden="true"
                      className={i < stars ? "fill-accent text-accent" : "fill-line text-line"}
                    />
                  ))}
                </span>
                <span className="text-[21px] leading-[1.35]">{text}</span>
                <span className="mt-auto text-muted">
                  {author}, {business}
                </span>
                <span className="flex items-center gap-2 border-t border-line pt-4 font-semibold group-hover:underline">
                  Ver no Google
                  <ExternalLink size={18} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        {COMPANY.social.google && (
          <ActionLink href={COMPANY.social.google} tone="ink" className="mt-8">
            Ver todas no Google
          </ActionLink>
        )}
      </Container>
    </section>
  );
}
