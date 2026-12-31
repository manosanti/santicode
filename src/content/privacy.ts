/** Bump this whenever the text below changes. */
export const PRIVACY_UPDATED_AT = "2026-12-31";

interface PrivacySection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

/**
 * The WhatsApp assistant (repo santi-sdr) is what keeps the promises below: what it
 * stores and the 12 months. Change both together.
 * The 14 months are the data retention set in Google Analytics (Admin > Data retention).
 */
export const PRIVACY: PrivacySection[] = [
  {
    title: "No site",
    paragraphs: [
      "Se você permitir, usamos o Google Analytics pra saber quantas pessoas entram, de onde elas vêm e no que clicam. Ele grava cookies no seu navegador (os que começam com _ga), que duram até 2 anos. Sem a sua permissão, ele nem é carregado. Não usamos esses dados pra anúncio.",
      "A base legal é o seu consentimento (LGPD, art. 7º, I), e você pode mudar de ideia quando quiser, no fim desta página.",
      "O site não tem formulário. A hospedagem registra dados técnicos de acesso, como o endereço IP, por segurança.",
    ],
  },
  {
    title: "No WhatsApp",
    paragraphs: [
      "No atendimento automático, quem responde primeiro é o Viktor, nosso assistente virtual. Ele usa inteligência artificial pra entender o que você precisa e estima o seu interesse pra saber quando chamar alguém da equipe. Se preferir falar direto com uma pessoa, é só pedir.",
      "Guardamos:",
    ],
    items: [
      "seu número ou nome de usuário e o nome do seu perfil",
      "as mensagens de texto da conversa",
      "o que você contar sobre o seu negócio, a sua cidade e o seu projeto",
    ],
  },
  {
    title: "Pra que usamos",
    paragraphs: [
      "O que você manda no WhatsApp serve pra responder você, montar o orçamento e tocar o projeto. A base legal é o seu pedido de atendimento e, se fecharmos, o contrato (LGPD, art. 7º, V).",
      "Não vendemos nem alugamos os seus dados.",
    ],
  },
  {
    title: "Quem mais participa",
    paragraphs: ["Usamos estas empresas pra funcionar. Elas podem processar dados fora do Brasil."],
    items: [
      "Meta: WhatsApp",
      "Anthropic: a inteligência artificial que escreve as respostas do Viktor",
      "Supabase e Render: banco de dados e servidor do atendimento",
      "Vercel: hospedagem do site",
      "Google: medição de visitas do site, só se você permitir",
    ],
  },
  {
    title: "Por quanto tempo",
    paragraphs: [
      "As conversas do atendimento automático são apagadas 12 meses depois da última mensagem. Se você virar cliente, os dados do projeto ficam enquanto o contrato e a lei exigirem.",
      "No Google Analytics, os dados ligados ao seu navegador são apagados até 14 meses depois da sua última visita.",
    ],
  },
];
