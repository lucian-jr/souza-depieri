import type { PracticeArea } from "@/lib/types";

const IMG = "/refs/images";

/**
 * Practice areas shown in the "Atuação" slider.
 * Copy is transcribed verbatim from `refs/prototype.pdf`.
 */
export const practiceAreas: PracticeArea[] = [
  {
    id: "advocacia-empresarial",
    title: "Advocacia Empresarial",
    description:
      "Direito societário, contratos complexos, estruturação societária, negociações empresariais, consultoria preventiva e gestão de riscos.",
    thumbnail: {
      src: `${IMG}/2---ATUACAO---Thumb1.png`,
      width: 333,
      height: 254,
      alt: "Fachada de vidro escuro com um painel translúcido roxo refletindo o céu ao entardecer",
    },
  },
  {
    id: "contencioso-estrategico",
    title: "Contencioso Estratégico",
    description:
      "Litígios comerciais, processos judiciais e administrativos complexos, Direito Administrativo e contratos públicos.",
    thumbnail: {
      src: `${IMG}/2---ATUACAO---Thumb2.png`,
      width: 333,
      height: 254,
      alt: "Parede de pedra escura com puxador de bronze e painel translúcido roxo",
    },
  },
  {
    id: "governanca-compliance",
    title: "Governança e Compliance",
    description:
      "Governança corporativa, articulação institucional, gestão de stakeholders, análises de conformidade regulatória, due diligence.",
    thumbnail: {
      src: `${IMG}/2---ATUACAO---Thumb3.png`,
      width: 333,
      height: 254,
      alt: "Escada de concreto e granito com passarela de vidro roxo",
    },
  },
  {
    id: "regulacao-direito-publico",
    title: "Regulação e Direito Público",
    description:
      "Direito Administrativo, regulação, contratos públicos, relações entre empresas e Estado, agências reguladoras e regulação do setor aquaviário.",
    thumbnail: {
      src: `${IMG}/2---ATUACAO---Thumb4.png`,
      width: 333,
      height: 254,
      alt: "Saguão de concreto com claraboia circular e painel curvo de vidro roxo",
    },
  },
  {
    id: "inovacao-tecnologia",
    title: "Inovação, Tecnologia e Futuro dos Negócios",
    description:
      "Inteligência artificial, transformação digital, Legal Tech, inovação regulatória e impacto das novas tecnologias sobre empresas e mercados.",
    thumbnail: {
      src: `${IMG}/2---ATUACAO---Thumb5.png`,
      width: 333,
      height: 254,
      alt: "Edifício de concreto com painéis de vidro e vegetação ao fundo",
    },
  },
  {
    id: "solucoes-estrategicas",
    title: "Soluções Estratégicas",
    description:
      "Integração entre Direito, estratégia, governança, risco e negócio para desafios que não podem ser compreendidos a partir de uma única disciplina.",
    thumbnail: {
      src: `${IMG}/2---ATUACAO---Thumb6.png`,
      width: 333,
      height: 254,
      alt: "Vista superior de uma mesa de reunião de mármore com cadeiras e painel roxo ao centro",
    },
  },
];
