import { Symbol } from "@/components/brand/logo";
import { WhatsAppIcon } from "@/components/icons/brand";
import { modelLink } from "@/lib/models";

/** Fixed bar that tells the visitor this is a sample, and asks for one like it. */
export function ModelBar({ trade, name }: { trade: string; name: string }) {
  return (
    <aside
      aria-label="Sobre este modelo"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#17181a] font-sans text-[#f5f3ee]"
    >
      <div className="mx-auto flex max-w-[1296px] items-center justify-between gap-4 px-4 py-2.5 min-[900px]:px-6">
        <p className="flex items-center gap-2.5 leading-tight min-[620px]:gap-3">
          <Symbol className="w-6 shrink-0 text-[#ffc800]" />
          <span className="whitespace-nowrap text-[14px] min-[620px]:text-[15px]">
            <strong className="block font-semibold min-[620px]:inline">Modelo santicode</strong>
            <span className="text-[#d3d4cc] min-[620px]:hidden">Dados de exemplo</span>
            <span className="ml-3 hidden text-[#d3d4cc] min-[620px]:inline">Textos, fotos e dados são de exemplo.</span>
          </span>
        </p>
        <a
          href={modelLink(trade, name)}
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#ffc800] px-4 text-[16px] font-semibold text-[#17181a] transition-colors hover:bg-[#ffd84d]"
        >
          <span className="hidden min-[380px]:block">
            <WhatsAppIcon size={20} />
          </span>
          Quero um assim
        </a>
      </div>
    </aside>
  );
}
