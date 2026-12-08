import type { HomePublication } from "@/lib/types";

/**
 * The six Home features from "MD - Site Blog - LInks Autoridade v5.xlsx"
 * (column "Destaque Home", 1º to 6º), in that order.
 *
 * Posts without an authorized image use the site's existing artwork.
 * This list is temporary: a publication manager replaces it in a later stage.
 */
const ART = "/refs/images";

export const HOME_PUBLICATION_FALLBACK = `${ART}/5---INTELIGENCIA---Thumb1.png`;

export const homePublications: HomePublication[] = [
  {
    id: "pub-001",
    title: "Handbook da transição energética no setor aquaviário",
    category: "Livro (organização)",
    theme: "Direito e Negócios",
    date: "2026",
    publisher: "Editora Thoth",
    language: "PT",
    url: "https://editorathoth.com.br/produto/handbook-da-transicao-energetica-no-setor-aquaviario/2048",
    image:
      "https://editorathoth.com.br/custom/img/produtos/2765-Matheus-Depieri-COLETIVO---frente_6aa9a894805fe7_64146902.jpg",
  },
  {
    id: "pub-002",
    title: "Artificial Intelligence in Brazilian Courts: A Case Study",
    category: "Estudo",
    theme: "Estratégia e Decisão",
    date: "nov/2025",
    publisher: "Portulans Institute",
    language: "EN",
    url: "https://portulansinstitute.org/wp-content/uploads/2025/11/Final-ARTIFICIAL-INTELLIGENCE-IN-BRAZILIAN-COURTS-171125-1.pdf",
    image: `${ART}/5---INTELIGENCIA---Thumb2.png`,
  },
  {
    id: "pub-003",
    title: "Constitutional unamendability in Brazil and the world",
    category: "Capítulo de livro",
    theme: "Perspectivas Globais",
    date: "2023",
    publisher: "Editora Fórum",
    language: "EN",
    url: "https://digital.editoraforum.com.br/livro/direitos-e-democracia-5638/1",
    image: `${ART}/5---INTELIGENCIA---Thumb3.png`,
    note: "Coautoria com Richard Albert.",
  },
  {
    id: "pub-004",
    title:
      "Sanções para o descumprimento das metas educacionais: reflexões sobre compliance e responsabilidade dos gestores",
    category: "Capítulo de livro",
    theme: "Estratégia e Decisão",
    date: "2023",
    publisher: "Editora D'Plácido",
    language: "PT",
    url: "https://editoradplacido.com.br/as-politicas-publicas-no-direito-constitucional-fraterno-estudos-em-homenagem-a-ministra-laurita-vaz",
    image: `${ART}/5---INTELIGENCIA---Thumb1.png`,
  },
  {
    id: "pub-005",
    title:
      "A penhora sobre percentual de faturamento de empresa: limites para a concretização equilibrada da tutela executiva",
    category: "Artigo científico",
    theme: "Direito e Negócios",
    date: "2026",
    publisher: "Boletim Científico da ESMPU",
    language: "PT",
    url: "https://escola.mpu.mp.br/publicacoescientificas/index.php/boletim/pt_BR/article/view/842",
    image:
      "https://escola.mpu.mp.br/publicacoescientificas/public/journals/1/cover_issue_78_pt_BR.jpg",
    imageCredit: "Boletim Científico da ESMPU",
  },
  {
    id: "pub-006",
    title: "Os desafios climáticos e o setor aquaviário: medidas rumo à descarbonização setorial",
    category: "Capítulo de livro",
    theme: "Direito e Negócios",
    date: "2025",
    publisher: "Lumen Juris",
    language: "PT",
    url: "https://lumenjuris.com.br/direito-administrativo/regulacao-e-concorrencia-no-setor-portuario-2025-4605/p",
    image:
      "https://lumenjuris.com.br/DynamicItems/Catalog/ef2765e7-921f-4e06-8703-253661257d939788551933862_W.jpg",
  },
];
