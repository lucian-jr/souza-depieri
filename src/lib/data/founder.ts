export interface FounderNote {
  /** Institution or venture. Omitted when the sentence stands alone. */
  lead?: string;
  text: string;
}

export interface FounderFront {
  id: string;
  period: string;
  title: string;
  summary: string;
  /** Always-visible credential line. */
  credentials: string;
  /** Shown when “Ver mais” is open. Present in the HTML from the first render. */
  details: FounderNote[];
  complement?: {
    label: string;
    items: FounderNote[];
  };
}

/** The three fronts of Matheus de Souza Depieri, as corrected for the Escritório page. */
export const founderFronts: FounderFront[] = [
  {
    id: "formacao",
    period: "2016–hoje",
    title: "Formação jurídica internacional e multidisciplinar",
    summary:
      "Formação em Direito Empresarial, Direito Constitucional, Inteligência Artificial, Regulação e ESG, construída entre Brasil, Reino Unido e Estados Unidos.",
    credentials:
      "Cambridge, LL.M. First Class · George Washington University, Visiting Scholar · Universidade de Brasília",
    details: [
      {
        lead: "University of Cambridge, King's College",
        text: "Mestrado em Direito (LL.M.) concluído com First Class e designação em Direito Internacional. General Editor do Cambridge International Law Journal e Associate Editor da Cambridge Law Review.",
      },
      {
        lead: "The George Washington University",
        text: "Visiting Scholar em 2026, a convite da GW Law, com pesquisa sobre inteligência artificial e jurisdições constitucionais.",
      },
      {
        lead: "Universidade de Brasília",
        text: "Bacharelado em Direito. Codiretor do Centro de Estudos Constitucionais Comparados, onde lidera o INCO-LATAM.",
      },
    ],
    complement: {
      label: "Formação complementar",
      items: [
        {
          lead: "Humboldt-Universität zu Berlin",
          text: "Programa Human Rights in Germany: Gender, Racism and Social Justice, em 2019.",
        },
        {
          lead: "The Ohio State University",
          text: "The American Law and Language Program, em 2018, dedicado ao Direito norte-americano e à linguagem jurídica em inglês.",
        },
      ],
    },
  },
  {
    id: "advocacia",
    period: "2021–Atual",
    title: "Advocacia empresarial e soluções estratégicas",
    summary:
      "Contencioso e consultivo para clientes nacionais e internacionais em disputas comerciais complexas, Direito Societário, contratos públicos e regulação.",
    credentials:
      "Pinheiro Neto, contencioso · PNUD, dados públicos · OMI, regulação marítima · CasaInfra, infraestrutura",
    details: [
      {
        text: "Atuação em interlocução com agências reguladoras, administração pública e tribunais superiores, com projetos em instituições nacionais e internacionais:",
      },
      {
        lead: "PNUD",
        text: "Cooperação técnica internacional em governança de dados públicos.",
      },
      {
        lead: "Organização Marítima Internacional",
        text: "Delegação brasileira em regulação e descarbonização do setor marítimo.",
      },
      {
        lead: "CasaInfra",
        text: "Diretor do think tank de regulação de infraestrutura.",
      },
      {
        lead: "Instituto Fome de Música",
        text: "Conselho fiscal e consultoria jurídica.",
      },
      {
        lead: "Instituto Gloria",
        text: "Gestão de projetos e estruturação jurídica de redes de acolhimento em grandes eventos.",
      },
    ],
  },
  {
    id: "empreendedorismo",
    period: "2025–Atual",
    title: "Empreendedorismo",
    summary:
      "Experiência empreendedora que ampliou sua compreensão sobre os desafios de gerir e desenvolver negócios, incorporando à atuação jurídica a perspectiva de quem também vivencia decisões empresariais na prática.",
    credentials: "JX, IA regulatória · Aquanta, créditos hídricos",
    details: [
      {
        lead: "JX Inteligência Regulatória",
        text: "Sócio-fundador e Chief Legal Officer da primeira plataforma de IA regulatória do Brasil voltada ao setor de infraestrutura, que reúne normas, decisões e atos das agências reguladoras e localiza precedentes com um modelo de linguagem treinado no domínio regulatório.",
      },
      {
        lead: "Aquanta",
        text: "Sócio-fundador e CEO. Startup de finanças regenerativas pioneira na tokenização de créditos hídricos, com metodologia nacional própria, verificação independente em campo e registro em blockchain.",
      },
    ],
  },
];
