import type { HomePublication } from "@/lib/types";

/**
 * The six Home features from "MD - Site Blog - LInks Autoridade v5.xlsx"
 * (column "Destaque Home", 1º to 6º), in that order.
 *
 * Each illustrative photo belongs to a publication type:
 * the pen is for studies, the binders are for books and scientific articles,
 * and the tablet is for podcasts.
 * This list is temporary: a publication manager replaces it in a later stage.
 */
const ART = "/refs/images";

const images = {
  estudo: `${ART}/5---INTELIGENCIA---Thumb1.png`,
  livro: `${ART}/5---INTELIGENCIA---Thumb2.png`,
  podcast: `${ART}/5---INTELIGENCIA---Thumb3.png`,
} as const;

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
    image: images.livro,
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
    image: images.estudo,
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
    image: images.livro,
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
    image: images.livro,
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
    image: images.livro,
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
    image: images.livro,
  },
];
