import {
  ChartColumn,
  Eye,
  Globe,
  KeyRound,
  MapPin,
  MessageCircle,
  PanelTop,
  PenLine,
  Rocket,
  Search,
  Server,
  Smartphone,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import { SITE_URL, whatsappLink } from "@/lib/site";

/** Copy of /oferta. Change the price here and it changes on the whole page. */
export const OFFER_PRICE = "R$\u00a0699,90";
export const OFFER_INSTALLMENTS = "3x de R$\u00a0233,30 sem juros";
/** 5% off OFFER_PRICE. */
export const OFFER_CASH = "R$\u00a0664,90 à vista";

export const OFFER_LINK = whatsappLink("Oi! Vi a oferta de site e quero um pro meu negócio.");

export const MODELS = [
  {
    slug: "dentista",
    title: "Dentista",
    text: "O paciente acha o tratamento e já marca a avaliação.",
  },
  {
    slug: "advocacia",
    title: "Advocacia",
    text: "Tira a dúvida de quem chega, no tom sóbrio que a OAB pede.",
  },
  {
    slug: "marcenaria",
    title: "Marcenaria",
    text: "O cliente troca a cor da cozinha antes de pedir o orçamento.",
  },
] as const;

export const INCLUDED: { icon: LucideIcon; text: string }[] = [
  { icon: PanelTop, text: "Uma página completa, com até 5 seções" },
  { icon: PenLine, text: "Textos escritos pela gente, com o que você contar" },
  { icon: MessageCircle, text: "Botão que abre o seu WhatsApp com a mensagem pronta" },
  { icon: Search, text: "Preparado pro Google (SEO)" },
  { icon: Smartphone, text: "Feito primeiro pro celular, e rápido até no 4G" },
  { icon: Globe, text: "Seu domínio ligado no site, novo ou o que você já tem" },
  { icon: Server, text: "Hospedagem configurada, sem mensalidade" },
  { icon: MapPin, text: "Site ligado no seu perfil do Google" },
  { icon: ChartColumn, text: "Painel com quantas pessoas entram por dia" },
  { icon: KeyRound, text: "Código e acessos no seu nome" },
];

export const NOT_INCLUDED = [
  "Domínio novo: R$\u00a040 por ano, pago por você direto no Registro.br",
  "Loja virtual com pagamento",
  "Agenda online ou sistema",
  "Anúncio no Google ou no Instagram",
];

/** Only claims that hold for every AI builder we checked in December 2026. */
export const COMPARISON = [
  {
    topic: "Preço",
    ai: "Assinatura pra usar o seu domínio, enquanto o site existir",
    us: `${OFFER_INSTALLMENTS} ou ${OFFER_CASH}. Sem mensalidade`,
  },
  {
    topic: "Quem faz",
    ai: "Você escreve o pedido, confere o texto e ajusta",
    us: "A gente. Você conta o que faz e manda as fotos",
  },
  {
    topic: "Se não ficar bom",
    ai: "Você refaz o pedido até acertar",
    us: "Não gostou da primeira versão, avisa em até 5 dias úteis e a gente devolve tudo",
  },
  {
    topic: "Se der problema",
    ai: "Você fala com o suporte da ferramenta",
    us: "Você chama no WhatsApp quem fez o site",
  },
  {
    topic: "Se quiser sair",
    ai: "Tem ferramenta que não deixa levar o site",
    us: "O código é seu, leva pra onde quiser",
  },
];

export const SPEED_TEST_LINK = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(`${SITE_URL}/oferta`)}`;

export const OFFER_STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MessageCircle, title: "Chama", text: "Conta o que você faz e manda as fotos que tiver." },
  { icon: ThumbsUp, title: "Fecha", text: "Paga em até 3x sem juros ou à vista com 5% de desconto. Aí a gente conversa sobre o site." },
  { icon: Eye, title: "Vê a primeira versão", text: "Chega em até 5 dias úteis. Não gostou, avisa em até 5 dias úteis e a gente devolve tudo." },
  { icon: Rocket, title: "Vai pro ar", text: "Com os ajustes feitos, o site sai em até 10 dias úteis." },
];

export const OFFER_QUESTIONS = [
  {
    question: "Por que esse preço?",
    answer:
      "É o preço de lançamento, pros 3 primeiros clientes. Em troca, a gente pede um depoimento e mostra o seu site no nosso portfólio. Depois deles, a página única começa em R$\u00a01.000.",
  },
  {
    question: "E se eu não gostar?",
    answer: "Você vê a primeira versão em até 5 dias úteis e tem mais 5 pra responder. Se não gostar, a gente devolve tudo o que você pagou.",
  },
  {
    question: "Tem mensalidade?",
    answer: "Não. O único custo fixo é o domínio, R$\u00a040 por ano direto no Registro.br, no seu nome. Se você já tem um, a gente usa o seu.",
  },
  {
    question: "Em quanto tempo fica pronto?",
    answer: "A primeira versão chega em até 5 dias úteis, e o site vai pro ar em até 10. O prazo conta a partir do dia em que você manda as fotos e as informações. A gente faz um site por vez: se tiver fila, você fica sabendo antes de fechar.",
  },
  {
    question: "E se eu quiser mudar alguma coisa?",
    answer: "Tem uma rodada de ajustes incluída antes de ir pro ar, e 90 dias pra corrigir qualquer erro depois. Mudança nova, você sabe o valor antes de a gente mexer.",
  },
  {
    question: "Vou ficar em primeiro no Google?",
    answer: "Ninguém pode prometer isso. A gente entrega um site rápido, bem estruturado e com o que o seu cliente procura.",
  },
];
