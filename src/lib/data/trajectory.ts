import type { TrajectoryItem } from "@/lib/types";

/**
 * Accordion rows of the "Trajetória" section (Matheus de Souza Depieri).
 * Humboldt, Ohio State and the office-page institutions stay off this list.
 */
export const trajectoryItems: TrajectoryItem[] = [
  {
    id: "formacao",
    title: "Formação Acadêmica\ne Construção Intelectual",
    icon: "graduation",
    highlight:
      "Mestrado em Direito por Cambridge com First Class e Visiting Scholar na George Washington University.",
    details: [
      "University of Cambridge",
      "The George Washington University",
      "Universidade de Brasília",
      "Centro de Estudos Constitucionais Comparados da UnB",
    ],
  },
  {
    id: "advocacia",
    title: "Advocacia Empresarial\ne Soluções Estratégicas",
    icon: "advocacy",
    highlight:
      "Contencioso e consultivo para clientes nacionais e internacionais em disputas comerciais complexas.",
    details: [
      "Direito Societário",
      "Contratos Complexos",
      "Contencioso Estratégico",
      "Negociações",
      "Gestão de Riscos",
    ],
  },
  {
    id: "governanca",
    title: "Governança, Regulação\ne Relações Institucionais",
    icon: "governance",
    highlight:
      "Interlocução com agências reguladoras, administração pública e tribunais superiores.",
    details: ["Infraestrutura", "Relação entre Estado e Empresas"],
    groups: [
      {
        label: "Projetos:",
        items: ["CasaInfra", "PNUD", "Organização Marítima Internacional"],
      },
    ],
  },
  {
    id: "producao-cientifica",
    title: "Produção Científica\ne Pensamento Internacional",
    icon: "science",
    highlight:
      "Codiretor do Centro de Estudos Constitucionais Comparados da UnB e pesquisador sobre IA no Judiciário.",
    groups: [
      {
        label: "Participação editorial:",
        items: [
          "International Review of Constitutional Reform",
          "Portulans Institute",
          "Cambridge International Law Journal",
          "Cambridge Law Review",
        ],
      },
    ],
  },
  {
    id: "inovacao",
    title: "Inovação, Tecnologia\ne Futuro dos Negócios",
    icon: "innovation",
    highlight:
      "Fundador da JX, plataforma de IA regulatória para infraestrutura, e da Aquanta, pioneira na tokenização de créditos hídricos.",
    groups: [
      {
        label: "Áreas de atuação:",
        items: [
          "Inteligência Artificial",
          "Legal Tech",
          "Inovação Regulatória",
          "Finanças Regenerativas",
        ],
      },
    ],
  },
];
