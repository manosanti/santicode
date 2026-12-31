import type { Metadata } from "next";
import Image from "next/image";
import { KitchenHero } from "@/components/models/kitchen-hero";
import { ModelBar } from "@/components/models/model-bar";
import { PhotoSlot } from "@/components/models/photo-slot";
import { modelLink, modelMetadata, readModelParams, type SearchParams } from "@/lib/models";
import { archivo } from "../fonts";

const TRADE = "marcenaria";

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { name } = await readModelParams(searchParams);
  return modelMetadata(
    name || "Site pra marcenaria",
    "Modelo de site pra marcenaria, com o cliente trocando o acabamento da cozinha.",
  );
}

const ROOMS = [
  { title: "Cozinha", text: "Armário até o teto, ilha e torre de forno." },
  { title: "Quarto", text: "Guarda-roupa, cabeceira e cama com gaveta." },
  { title: "Banheiro", text: "Gabinete que aguenta umidade e espelho com armário." },
  { title: "Escritório", text: "Mesa na medida da parede e fio escondido." },
  { title: "Loja", text: "Balcão, vitrine e expositor." },
];

const STEPS = [
  { title: "Medida", text: "A gente vai até você e mede tudo." },
  { title: "Projeto em 3D", text: "Você vê pronto antes de cortar a primeira chapa." },
  { title: "Produção", text: "O corte começa depois que você aprova." },
  { title: "Montagem", text: "Instalado, regulado e limpo no mesmo dia." },
];

const WIDE = "[font-stretch:118%]";
const H2 = `text-balance text-[clamp(34px,4.8vw,64px)] font-extrabold leading-[1] tracking-[-0.035em] ${WIDE}`;
const WRAP = "mx-auto max-w-[1280px] px-[clamp(20px,5vw,56px)]";
const BUTTON =
  "inline-flex min-h-14 items-center rounded-md bg-(--orange) px-7 text-[18px] font-bold text-(--coal) transition-colors hover:bg-[#ff9d4d]";

export default async function CarpentryModel({ searchParams }: { searchParams: SearchParams }) {
  const { name, city } = await readModelParams(searchParams);
  const brand = name || "Sua Marcenaria";
  const link = modelLink(TRADE, name);

  return (
    <div
      className={`${archivo.variable} bg-[#e9e8e6] pb-[65px] text-[18px] leading-relaxed text-(--coal) [--coal:#1d1d1c] [--orange:#ff8a2b] [--soft:#565551]`}
      style={{ fontFamily: "var(--font-archivo)" }}
    >
      <header className="flex items-center justify-between gap-4 bg-(--coal) px-[clamp(20px,5vw,56px)] py-4 text-white">
        <a href="#inicio" className={`text-[22px] font-extrabold leading-tight tracking-[-0.02em] ${WIDE}`}>
          {brand}
        </a>
        <nav aria-label="Principal" className="hidden gap-8 text-[17px] font-medium min-[900px]:flex">
          <a href="#ambientes" className="py-2 hover:text-(--orange)">
            Ambientes
          </a>
          <a href="#como-funciona" className="py-2 hover:text-(--orange)">
            Como funciona
          </a>
          <a href="#trabalhos" className="py-2 hover:text-(--orange)">
            Trabalhos
          </a>
        </nav>
        <a
          href={link}
          className="flex min-h-11 shrink-0 items-center rounded-md bg-white px-4 text-[16px] font-bold text-(--coal) hover:bg-(--orange)"
        >
          Orçamento
        </a>
      </header>

      <main>
        <section id="inicio">
          <KitchenHero
            title={
              <>
                <h1
                  className={`text-balance text-[clamp(42px,4.6vw,70px)] font-extrabold leading-[.96] tracking-[-0.045em] ${WIDE}`}
                >
                  Escolhe a cor. A gente faz caber.
                </h1>
                <p className="mt-5 max-w-[430px] text-[20px] leading-[1.45] text-(--soft)">
                  Móveis planejados{city && ` em ${city}`}, do projeto em 3D até a montagem.
                </p>
              </>
            }
            action={
              <a href={link} className={`${BUTTON} mt-8 self-start`}>
                Pedir orçamento
              </a>
            }
          />
        </section>

        <section id="ambientes" className={`${WRAP} scroll-mt-4 pt-[clamp(72px,9vw,128px)]`}>
          <h2 className={H2}>Pra qual ambiente?</h2>
          <ul className="mt-9 border-t-2 border-(--coal)">
            {ROOMS.map(({ title, text }) => (
              <li
                key={title}
                className="grid items-baseline gap-x-10 gap-y-1 border-b border-[#bdbbb6] py-5 min-[800px]:grid-cols-[1fr_1fr]"
              >
                <h3 className={`text-[clamp(30px,4vw,50px)] font-bold leading-[1.05] tracking-[-0.035em] ${WIDE}`}>{title}</h3>
                <p className="text-(--soft)">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="como-funciona" className="mt-[clamp(72px,9vw,128px)] scroll-mt-0 bg-(--coal) text-white">
          <div className={`${WRAP} py-[clamp(60px,8vw,112px)]`}>
            <h2 className={`${H2} max-w-[760px]`}>Da trena até a última porta</h2>
            <ol className="mt-12 grid gap-x-8 gap-y-9 min-[640px]:grid-cols-2 min-[1000px]:grid-cols-4">
              {STEPS.map(({ title, text }) => (
                <li key={title} className="border-t-4 border-(--orange) pt-5">
                  <h3 className="text-[25px] font-bold leading-tight tracking-[-0.02em]">{title}</h3>
                  <p className="mt-2 text-[#c4c1ba]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="trabalhos" className={`${WRAP} scroll-mt-4 pt-[clamp(72px,9vw,128px)]`}>
          <h2 className={H2}>Trabalhos entregues</h2>
          <div className="mt-9 grid gap-4 min-[800px]:grid-cols-[1.6fr_1fr]">
            <div className="relative aspect-[4/3] overflow-hidden min-[800px]:row-span-2 min-[800px]:aspect-auto">
              <Image
                src="/images/projetos/cozinha-verde-noite.webp"
                alt="Cozinha planejada verde sálvia com ilha"
                fill
                sizes="(min-width: 800px) 60vw, 100vw"
                className="object-cover object-[14%_50%]"
              />
            </div>
            <PhotoSlot
              className="aspect-[4/3] border-2 border-dashed border-[#a9a7a1] text-(--soft)"
              label="Aqui entram as fotos dos seus trabalhos"
            />
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/projetos/cozinha-grafite-dia.webp"
                alt="Cozinha planejada grafite com bancada branca"
                fill
                sizes="(min-width: 800px) 36vw, 100vw"
                className="object-cover object-[22%_50%]"
              />
            </div>
          </div>
        </section>

        <section className={`${WRAP} pt-[clamp(72px,9vw,128px)]`}>
          <div className="grid items-end gap-x-14 gap-y-8 border-t-2 border-(--coal) py-[clamp(44px,6vw,84px)] min-[900px]:grid-cols-[1.5fr_1fr]">
            <div>
              <h2
                className={`text-balance text-[clamp(42px,6.4vw,88px)] font-extrabold leading-[.95] tracking-[-0.045em] ${WIDE}`}
              >
                Manda a foto do espaço.
              </h2>
              <p className="mt-5 max-w-[440px] text-[20px] text-(--soft)">
                Com a foto e uma medida por cima, já dá pra passar uma ideia de valor.
              </p>
              <a href={link} className={`${BUTTON} mt-8`}>
                Chamar no WhatsApp
              </a>
            </div>
            <dl className="grid gap-5">
              <div>
                <dt className="text-(--soft)">Oficina</dt>
                <dd className="font-bold">Rua da Oficina, 100{city && `, ${city}`}</dd>
              </div>
              <div>
                <dt className="text-(--soft)">Horário</dt>
                <dd className="font-bold">Segunda a sexta, 8h às 18h. Sábado, 8h às 13h.</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <ModelBar trade={TRADE} name={name} />
    </div>
  );
}
