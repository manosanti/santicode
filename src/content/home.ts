import {
  Boxes,
  CakeSlice,
  Clock,
  CodeXml,
  CreditCard,
  FileChartColumn,
  FileText,
  Globe,
  Hammer,
  KeyRound,
  Link,
  MessageCircle,
  Package,
  PenLine,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Truck,
  type LucideIcon,
} from "lucide-react";

/** Home copy (pt-BR only). Projects live in content/projects.ts. */

interface IconText {
  icon: LucideIcon;
  text: string;
}

export const FACTS: { icon: LucideIcon; title: string; note: string }[] = [
  { icon: Boxes, title: "4 sistemas", note: "criados do zero" },
  { icon: Clock, title: "Até 24h", note: "para a primeira resposta" },
  { icon: RefreshCw, title: "Semanal", note: "versão nova pra testar" },
  { icon: KeyRound, title: "100% seu", note: "código e acessos" },
];

/** Each row opens the carousel on the matching project (see ProjectId). */
export const INDUSTRIES = [
  { icon: Stethoscope, title: "Clínica", note: "Agenda cheia e menos falta", project: "encaixe" },
  { icon: Hammer, title: "Marcenaria", note: "Orçamento que o cliente aprova sozinho", project: "orcamento-vivo" },
  { icon: Smartphone, title: "Assistência técnica", note: "Conserto acompanhado pelo celular", project: "ta-pronto" },
  { icon: CakeSlice, title: "Confeitaria", note: "Preço certo em cada doce", project: "margem-real" },
] as const;

export const SERVICES: {
  image: { src: string; width: number; height: number };
  title: string;
  description: string;
  includes: IconText[];
}[] = [
  {
    image: { src: "/images/marca/servico-site.webp", width: 676, height: 580 },
    title: "Site e landing page",
    description: "Pra ser achado no Google e chamado no WhatsApp.",
    includes: [
      { icon: Globe, text: "Domínio e hospedagem prontos" },
      { icon: PenLine, text: "Texto que explica o que você vende" },
      { icon: MessageCircle, text: "Botão de WhatsApp em toda tela" },
    ],
  },
  {
    image: { src: "/images/marca/servico-loja.webp", width: 677, height: 760 },
    title: "Loja virtual",
    description: "Do produto ao pagamento em poucos toques.",
    includes: [
      { icon: Package, text: "Catálogo fácil de atualizar" },
      { icon: CreditCard, text: "Pix e cartão" },
      { icon: Truck, text: "Entrega ou retirada na loja" },
    ],
  },
  {
    image: { src: "/images/marca/servico-sistema.webp", width: 760, height: 707 },
    title: "Sistema sob medida",
    description: "Pra aposentar a planilha e o caderno.",
    includes: [
      { icon: ShieldCheck, text: "Acesso separado por cargo" },
      { icon: Link, text: "Link pro cliente, sem senha" },
      { icon: FileChartColumn, text: "Relatório pronto do mês" },
    ],
  },
];

export const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MessageCircle, title: "Conversa", text: "Você conta o problema pelo WhatsApp." },
  { icon: FileText, title: "Proposta", text: "Escopo, prazo e valor por escrito." },
  { icon: CodeXml, title: "Construção", text: "Toda semana, uma versão pra testar." },
  { icon: Rocket, title: "No ar", text: "Publicado, documentado e com ajustes." },
];

export const QUESTIONS = [
  {
    question: "Quanto custa?",
    answer: "Depende do tamanho. O valor vai por escrito antes de qualquer trabalho começar.",
  },
  {
    question: "Vou ficar em primeiro no Google?",
    answer:
      "Ninguém pode prometer isso. A santicode entrega um site rápido, bem estruturado e com o que o seu cliente procura.",
  },
  {
    question: "O site fica no meu nome?",
    answer: "Fica. Domínio, código e acessos são seus.",
  },
  {
    question: "Já tenho site. Dá pra melhorar?",
    answer: "Dá. A gente olha o que você tem e diz por escrito se compensa ajustar ou refazer.",
  },
  {
    question: "Preciso entender de tecnologia?",
    answer: "Não. Você conta como o seu negócio funciona, e o resto é com a gente.",
  },
];
