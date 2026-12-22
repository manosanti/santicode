import type { ReactNode } from "react";
import { Symbol } from "@/components/brand/logo";
import { WhatsAppIcon } from "@/components/icons/brand";

const TONES = {
  yellow: { label: "bg-accent text-ink", icon: "bg-page text-ink" },
  coal: { label: "bg-coal text-page", icon: "bg-coal text-accent" },
  ink: { label: "bg-ink text-page", icon: "bg-accent text-ink" },
  /** Ink on a yellow background. */
  inkOnYellow: { label: "bg-ink text-page", icon: "bg-surface text-ink" },
  whatsapp: { label: "bg-whatsapp text-ink", icon: "bg-surface text-whatsapp-ink" },
  whatsappOnYellow: { label: "bg-whatsapp text-ink", icon: "bg-ink text-whatsapp" },
} as const;

interface ActionLinkProps {
  href: string;
  tone: keyof typeof TONES;
  small?: boolean;
  className?: string;
  children: ReactNode;
}

/** Two-piece button with the slanted cut of the symbol (.action in globals.css). */
export function ActionLink({ href, tone, small, className = "", children }: ActionLinkProps) {
  const { label, icon } = TONES[tone];
  const whatsapp = tone === "whatsapp" || tone === "whatsappOnYellow";

  return (
    <a href={href} className={`action ${small ? "action-sm" : ""} ${className}`}>
      <span className={`action-label ${label}`}>{children}</span>
      <span className={`action-icon ${icon}`}>
        {whatsapp ? (
          <WhatsAppIcon size={small ? 24 : 32} />
        ) : (
          <Symbol className={small ? "w-5" : "w-[27px]"} />
        )}
      </span>
    </a>
  );
}
