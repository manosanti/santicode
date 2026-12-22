import {
  CakeSlice,
  CalendarDays,
  ChartColumn,
  CheckCheck,
  Hammer,
  Smartphone,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

/** Order of the slides. The id is also the URL hash (/#encaixe). */
export const PROJECTS = [
  {
    id: "orcamento-vivo",
    name: "Orçamento Vivo",
    industry: "Marcenaria",
    icon: Hammer,
    text: "O cliente monta a cozinha, vê o preço e aprova pelo link.",
  },
  {
    id: "encaixe",
    name: "Encaixe",
    industry: "Clínica",
    icon: Stethoscope,
    text: "Cancelou? A vaga vai pra lista de espera da clínica.",
  },
  {
    id: "ta-pronto",
    name: "Tá Pronto?",
    industry: "Assistência técnica",
    icon: Smartphone,
    text: "O cliente acompanha o conserto e aprova o valor sem ligar.",
  },
  {
    id: "margem-real",
    name: "Margem Real",
    industry: "Confeitaria",
    icon: CakeSlice,
    text: "Mostra quanto sobra em cada doce vendido.",
  },
] as const satisfies readonly {
  id: string;
  name: string;
  industry: string;
  icon: LucideIcon;
  text: string;
}[];

export type Project = (typeof PROJECTS)[number];
export type ProjectId = Project["id"];

const image = (name: string) => `/images/projetos/${name}.webp`;

/** Finishes of the Orçamento Vivo demo, with the prices the system gives. */
export const FINISHES = [
  { id: "grafite", name: "Grafite", color: "#46484d", price: "R$ 25.641" },
  { id: "verde", name: "Verde sálvia", color: "#94a587", price: "R$ 26.905" },
  { id: "branco", name: "Branco fosco", color: "#eceae4", price: "R$ 24.739" },
  { id: "freijo", name: "Freijó", color: "#b07a45", price: "R$ 24.739" },
] as const;

export type Light = "dia" | "noite";
export const kitchenImage = (finish: string, light: Light) => image(`cozinha-${finish}-${light}`);

/** Screens of the Encaixe demo. */
export const ENCAIXE_SCREENS: { name: string; icon: LucideIcon; src: string; alt: string }[] = [
  {
    name: "Agenda",
    icon: CalendarDays,
    src: image("encaixe-agenda"),
    alt: "Agenda da clínica com a lista de espera ao lado",
  },
  {
    name: "Confirmação",
    icon: CheckCheck,
    src: image("encaixe-confirmacao"),
    alt: "Lista de consultas confirmadas e sem resposta",
  },
  {
    name: "Relatório",
    icon: ChartColumn,
    src: image("encaixe-relatorio"),
    alt: "Relatório com o movimento por dia e as faltas",
  },
];

export const SCREENS = {
  encaixe: {
    phone: image("encaixe-celular"),
    phoneAlt: "No celular, o paciente responde se vai à consulta",
  },
  taPronto: {
    screen: image("ta-pronto"),
    screenAlt: "Balcão da assistência com a conversa e a ficha de cada conserto",
    phone: image("ta-pronto-celular"),
    phoneAlt: "No celular, a cliente aprova o valor do conserto",
  },
  margemReal: {
    screen: image("margem-real"),
    screenAlt: "Margem Real com os doces da loja e a divisão do preço",
    phone: image("margem-real-celular"),
    phoneAlt: "No celular, quanto sobra em cada bolo de pote",
  },
};
