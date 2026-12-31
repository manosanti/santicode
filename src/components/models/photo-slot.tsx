import { Camera } from "lucide-react";

/** Empty frame that shows where the client's own photo goes. */
export function PhotoSlot({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-4 p-8 text-center ${className}`}>
      <Camera size={52} strokeWidth={1.6} aria-hidden="true" />
      <p className="max-w-[260px] text-[18px] font-semibold leading-snug">{label}</p>
    </div>
  );
}
