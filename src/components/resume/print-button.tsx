"use client";

import { ArrowDownToLine } from "lucide-react";

/** "Baixar PDF": opens the print dialog; @page in globals.css sets A4. */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-page transition-colors duration-200 hover:bg-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
    >
      <ArrowDownToLine size={16} strokeWidth={2.2} aria-hidden="true" />
      {label}
    </button>
  );
}
