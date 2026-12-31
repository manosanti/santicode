import type { Metadata } from "next";
import { ModelBar } from "@/components/models/model-bar";
import { PhotoSlot } from "@/components/models/photo-slot";
import { Smile } from "@/components/models/smile";
import { modelLink, modelMetadata, readModelParams, type SearchParams } from "@/lib/models";
import { figtree } from "../fonts";

const TRADE = "dentista";

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { name } = await readModelParams(searchParams);
  return modelMetadata(name || "Site pra dentista", "Modelo de site pra clínica odontológica, com agendamento pelo WhatsApp.");
}

const TREATMENTS = [
  { title: "Limpeza e prevenção", text: "Pra quem está há mais de seis meses sem ir ao dentista." },
  { title: "Implante", text: "Repõe um ou mais dentes que faltam, com o caso avaliado por exame de imagem." },
  { title: "Aparelho e alinhador", text: "Corrige dente torto e mordida, em adulto e adolescente." },
  { title: "Canal", text: "Trata a dor forte e salva o dente, com anestesia." },
  { title: "Clareamento e lente", text: "Muda cor e formato, depois de checar se a boca está saudável." },
  { title: "Odontopediatria", text: "Primeira consulta da criança sem pressa e sem susto." },
];

const FIRST_VISIT = [
  { title: "Você conta o que incomoda", text: "Dor, medo, dente que falta ou só uma revisão." },
  { title: "A gente examina e mostra", text: "Você vê na tela o que está acontecendo, sem termo difícil." },
  { title: "Sai com tudo por escrito", text: "O plano, o valor de cada etapa e o prazo. Você decide em casa." },
];

const H2 = "text-balance text-[clamp(36px,5vw,64px)] font-bold leading-[1] tracking-[-0.035em]";
const WRAP = "mx-auto max-w-[1200px] px-[clamp(20px,5vw,56px)]";
const BUTTON =
  "inline-flex min-h-14 items-center rounded-full bg-(--coral) px-8 text-[19px] font-bold text-(--night) transition-colors hover:bg-[#ff9478]";

export default async function DentistModel({ searchParams }: { searchParams: SearchParams }) {
  const { name, city } = await readModelParams(searchParams);
  const brand = name || "Sua Clínica";
  const link = modelLink(TRADE, name);

  return (
    <div
      className={`${figtree.variable} bg-white pb-[65px] text-[18px] leading-relaxed text-(--night) [--coral:#ff7f61] [--deep:#0e4636] [--mint:#e3f3ea] [--night:#0b2a21]`}
      style={{ fontFamily: "var(--font-figtree)" }}
    >
      <header className="bg-(--deep) text-white">
        <div className={`${WRAP} flex items-center justify-between gap-4 py-5`}>
          <a href="#inicio" className="text-[24px] font-extrabold leading-tight tracking-[-0.03em]">
            {brand}
          </a>
          <nav aria-label="Principal" className="hidden gap-8 text-[17px] font-medium min-[900px]:flex">
            <a href="#tratamentos" className="py-2 hover:text-(--coral)">
              Tratamentos
            </a>
            <a href="#primeira-consulta" className="py-2 hover:text-(--coral)">
              Primeira consulta
            </a>
            <a href="#onde-fica" className="py-2 hover:text-(--coral)">
              Onde fica
            </a>
          </nav>
          <a
            href={link}
            className="flex min-h-11 shrink-0 items-center rounded-full border-2 border-white/40 px-5 text-[16px] font-bold hover:border-white"
          >
            Agendar
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className="overflow-hidden bg-(--deep) text-white">
          <div className={`${WRAP} grid items-end gap-x-10 pt-[clamp(40px,7vw,96px)] min-[900px]:grid-cols-[1.05fr_1fr]`}>
            <div className="pb-[clamp(36px,6vw,96px)]">
              <h1 className="text-balance text-[clamp(46px,6.6vw,88px)] font-extrabold leading-[.96] tracking-[-0.045em]">
                Dentista {city ? `em ${city}` : "perto de você"}, sem medo da cadeira.
              </h1>
              <p className="mt-6 max-w-[440px] text-[21px] leading-[1.45] text-[#cfe5da]">
                Avaliação com hora marcada, explicação clara e orçamento por escrito.
              </p>
              <a href={link} className={`${BUTTON} mt-9`}>
                Agendar avaliação
              </a>
            </div>
            <Smile className="-mb-1 block h-auto w-full min-[900px]:w-[118%]" />
          </div>
        </section>

        <section id="tratamentos" className={`${WRAP} scroll-mt-6 pt-[clamp(72px,9vw,128px)]`}>
          <h2 className={H2}>O que você precisa resolver?</h2>
          <ul className="mt-10 grid gap-x-14 min-[900px]:grid-cols-2">
            {TREATMENTS.map(({ title, text }) => (
              <li key={title} className="border-t-2 border-(--night) py-6">
                <h3 className="text-[27px] font-bold leading-tight tracking-[-0.025em]">{title}</h3>
                <p className="mt-1.5 max-w-[460px] text-[#3d5a50]">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="primeira-consulta" className={`${WRAP} scroll-mt-6 pt-[clamp(64px,8vw,112px)]`}>
          <div className="grid gap-x-14 gap-y-10 rounded-[36px] bg-(--mint) p-[clamp(28px,5vw,72px)] min-[900px]:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className={H2}>Como é a primeira consulta</h2>
              <p className="mt-5 max-w-[380px] text-[#3d5a50]">
                Dura cerca de 40 minutos. Se estiver com dor, avisa na mensagem.
              </p>
            </div>
            <ol className="grid gap-8">
              {FIRST_VISIT.map(({ title, text }) => (
                <li key={title} className="border-l-4 border-(--coral) pl-6">
                  <h3 className="text-[25px] font-bold leading-tight tracking-[-0.02em]">{title}</h3>
                  <p className="mt-1 text-[#3d5a50]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${WRAP} grid items-center gap-x-16 gap-y-10 pt-[clamp(72px,9vw,128px)] min-[900px]:grid-cols-2`}>
          <PhotoSlot className="aspect-[5/4] rounded-[36px] bg-(--mint) text-(--deep)" label="Aqui entra a foto de quem atende" />
          <div>
            <h2 className={H2}>Quem vai cuidar de você</h2>
            <p className="mt-6 text-[22px] font-bold">Dra. Nome Sobrenome</p>
            <p className="text-[#3d5a50]">Cirurgiã-dentista, CRO-SP 00000</p>
            <p className="mt-5 max-w-[480px]">
              Aqui você conta em poucas linhas onde se formou, o que mais atende e como gosta de tratar as pessoas. É o que o
              paciente lê antes de decidir marcar.
            </p>
          </div>
        </section>

        <section id="onde-fica" className="mt-[clamp(72px,9vw,128px)] scroll-mt-0 bg-(--deep) text-white">
          <div className={`${WRAP} grid gap-x-16 gap-y-10 py-[clamp(56px,7vw,104px)] min-[900px]:grid-cols-[1.3fr_1fr]`}>
            <div>
              <h2 className="text-balance text-[clamp(42px,6vw,80px)] font-extrabold leading-[.97] tracking-[-0.045em]">
                Marca o seu horário pelo WhatsApp.
              </h2>
              <a href={link} className={`${BUTTON} mt-9`}>
                Chamar no WhatsApp
              </a>
            </div>
            <dl className="grid content-end gap-6 text-[19px]">
              <div>
                <dt className="text-[#a9cdbd]">Endereço</dt>
                <dd className="font-semibold">Rua da Clínica, 100{city && `, ${city}`}</dd>
              </div>
              <div>
                <dt className="text-[#a9cdbd]">Horário</dt>
                <dd className="font-semibold">Segunda a sexta, 8h às 18h. Sábado, 8h às 12h.</dd>
              </div>
              <div>
                <dt className="text-[#a9cdbd]">Responsável técnica</dt>
                <dd className="font-semibold">Dra. Nome Sobrenome, CRO-SP 00000</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <ModelBar trade={TRADE} name={name} />
    </div>
  );
}
