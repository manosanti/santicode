import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { ModelBar } from "@/components/models/model-bar";
import { PhotoSlot } from "@/components/models/photo-slot";
import { modelLink, modelMetadata, readModelParams, type SearchParams } from "@/lib/models";
import { figtree, newsreader } from "../fonts";

const TRADE = "advocacia";

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { name } = await readModelParams(searchParams);
  return modelMetadata(name || "Site pra advocacia", "Modelo de site pra escritório de advocacia de família.");
}

/**
 * Informative tone on purpose: OAB rules (Provimento 205/2021) forbid promising
 * results and using real cases to offer services.
 */
const TOPICS = [
  {
    title: "Divórcio",
    text: "Quando os dois concordam, pode ser feito em cartório, sempre com advogado. Sem acordo, o pedido vai pra Justiça.",
    bring: "Certidão de casamento, documentos dos dois e a lista de bens e dívidas.",
  },
  {
    title: "Guarda dos filhos",
    text: "A guarda compartilhada é a regra quando pai e mãe têm condições de cuidar. Ela divide decisões, e não precisa dividir os dias ao meio.",
    bring: "Certidão de nascimento e a rotina da criança: escola, saúde e quem cuida.",
  },
  {
    title: "Pensão alimentícia",
    text: "Não existe porcentagem fixa em lei. O valor considera o que a criança precisa e o que cada um consegue pagar.",
    bring: "Comprovantes de gastos da criança e de renda, se tiver.",
  },
  {
    title: "Inventário",
    text: "O prazo pra abrir é de dois meses depois do falecimento. Passando disso, pode ter multa no imposto.",
    bring: "Certidão de óbito, documentos dos herdeiros e dos bens.",
  },
  {
    title: "União estável",
    text: "Dá pra reconhecer ou encerrar em cartório quando há acordo. O documento define data, bens e direitos.",
    bring: "Documentos dos dois e provas da vida em comum.",
  },
];

const H2 =
  "text-balance font-(family-name:--font-newsreader) text-[clamp(38px,5vw,66px)] font-medium leading-[1.02] tracking-[-0.03em]";
const WRAP = "mx-auto max-w-[1160px] px-[clamp(20px,5vw,56px)]";

export default async function LawModel({ searchParams }: { searchParams: SearchParams }) {
  const { name, city } = await readModelParams(searchParams);
  const brand = name || "Seu Escritório";
  const link = modelLink(TRADE, name);

  return (
    <div
      className={`${figtree.variable} ${newsreader.variable} bg-[#f8f8f5] pb-[65px] text-[18px] leading-relaxed text-(--type) [--rule:#d5d5cd] [--soft:#54544e] [--type:#171715] [--wine:#6d1226]`}
      style={{ fontFamily: "var(--font-figtree)" }}
    >
      <header className="border-b border-(--rule)">
        <div className={`${WRAP} flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6`}>
          <a
            href="#inicio"
            className="font-(family-name:--font-newsreader) text-[27px] font-medium leading-tight tracking-[-0.02em]"
          >
            {brand}
          </a>
          <nav aria-label="Principal" className="hidden gap-8 text-[17px] min-[900px]:flex">
            <a href="#duvidas" className="py-1 hover:text-(--wine)">
              Dúvidas comuns
            </a>
            <a href="#quem-atende" className="py-1 hover:text-(--wine)">
              Quem atende
            </a>
            <a href="#contato" className="py-1 hover:text-(--wine)">
              Contato
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative overflow-hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[-6%] right-[-3%] hidden font-(family-name:--font-newsreader) text-[min(56vw,800px)] leading-[.86] font-normal text-(--wine) select-none min-[900px]:block"
          >
            §
          </span>
          <div className={`${WRAP} relative py-[clamp(56px,9vw,132px)]`}>
            <h1 className="max-w-[740px] text-balance font-(family-name:--font-newsreader) text-[clamp(50px,7.4vw,100px)] font-medium leading-[.98] tracking-[-0.04em]">
              Direito de família, explicado com calma.
            </h1>
            <p className="mt-7 max-w-[470px] text-[21px] leading-[1.5] text-(--soft)">
              Divórcio, guarda, pensão e inventário{city && ` em ${city}`}. A primeira conversa é pra você entender onde está e
              quais são os caminhos.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={link}
                className="inline-flex min-h-14 items-center bg-(--wine) px-7 text-[18px] font-semibold text-white transition-colors hover:bg-[#85192f]"
              >
                Falar com o escritório
              </a>
              <a href="#duvidas" className="py-2 font-semibold underline decoration-(--wine) decoration-2 underline-offset-[6px]">
                Ver as dúvidas comuns
              </a>
            </div>
          </div>
        </section>

        <section id="duvidas" className={`${WRAP} scroll-mt-4 pt-[clamp(40px,6vw,80px)]`}>
          <div className="grid gap-x-16 gap-y-8 min-[900px]:grid-cols-[1fr_1.7fr]">
            <div>
              <h2 className={H2}>Qual é a sua situação?</h2>
              <p className="mt-5 max-w-[320px] text-(--soft)">Informação geral. Cada caso precisa ser visto de perto.</p>
            </div>
            <div className="border-t-2 border-(--type)">
              {TOPICS.map(({ title, text, bring }, i) => (
                <details key={title} open={i === 0} className="group border-b border-(--rule)">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-(family-name:--font-newsreader) text-[32px] font-medium leading-tight tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                    {title}
                    <Plus
                      size={26}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="shrink-0 text-(--wine) transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                    />
                  </summary>
                  <div className="max-w-[600px] pb-8">
                    <p>{text}</p>
                    <p className="mt-3 text-(--soft)">
                      <strong className="font-semibold text-(--type)">O que trazer:</strong> {bring}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="quem-atende" className={`${WRAP} scroll-mt-4 pt-[clamp(80px,10vw,144px)]`}>
          <div className="grid items-end gap-x-16 gap-y-8 min-[900px]:grid-cols-[1fr_1.2fr]">
            <PhotoSlot
              className="aspect-[4/5] max-h-[560px] w-full bg-[#e9e9e2] text-(--soft)"
              label="Aqui entra a foto da advogada ou do advogado"
            />
            <div>
              <h2 className={H2}>Você fala direto com quem cuida do caso</h2>
              <p className="mt-7 font-(family-name:--font-newsreader) text-[27px] leading-tight">Dra. Nome Sobrenome</p>
              <p className="text-(--soft)">Advogada, OAB/SP 000.000</p>
              <p className="mt-5 max-w-[500px]">
                Aqui entram a formação, a área de atuação e como funciona o atendimento, presencial ou por vídeo. Texto sóbrio e
                informativo, como a OAB pede.
              </p>
            </div>
          </div>
        </section>

        <section id="contato" className="mt-[clamp(80px,10vw,144px)] bg-(--wine) text-white">
          <div className={`${WRAP} grid gap-x-16 gap-y-10 py-[clamp(60px,8vw,112px)] min-[900px]:grid-cols-[1.4fr_1fr]`}>
            <div>
              <h2 className="text-balance font-(family-name:--font-newsreader) text-[clamp(42px,6vw,80px)] font-medium leading-[1] tracking-[-0.035em]">
                Conta o que está acontecendo.
              </h2>
              <p className="mt-5 max-w-[430px] text-[20px] text-[#f0d5da]">
                Tudo o que você disser é sigiloso, mesmo antes de contratar.
              </p>
              <a
                href={link}
                className="mt-9 inline-flex min-h-14 items-center bg-white px-7 text-[18px] font-semibold text-(--wine) transition-colors hover:bg-[#f3e4e7]"
              >
                Chamar no WhatsApp
              </a>
            </div>
            <dl className="grid content-end gap-5">
              <div>
                <dt className="text-[#e3b9c1]">Endereço</dt>
                <dd className="font-semibold">Rua do Escritório, 100, sala 12{city && `, ${city}`}</dd>
              </div>
              <div>
                <dt className="text-[#e3b9c1]">Horário</dt>
                <dd className="font-semibold">Segunda a sexta, 9h às 18h, com hora marcada</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <ModelBar trade={TRADE} name={name} />
    </div>
  );
}
