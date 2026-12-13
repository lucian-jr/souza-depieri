import { takeBlogImage, type BlogImageSet } from "@/lib/data/blogImages";

/**
 * Fixed Inteligência catalogue for the client presentation.
 * The first nine are the cards in the approved layout. The rest are the
 * remaining home features, so "Ver mais publicações" has a second batch.
 * A Neon table replaces this list later; the page only needs this shape.
 */
export const publicationFilters = [
  { id: "todos", label: "Todas" },
  { id: "artigo", label: "Artigos" },
  { id: "livro", label: "Livros" },
  { id: "video", label: "Vídeos" },
  { id: "analise", label: "Análises" },
  { id: "estudo", label: "Estudos" },
  { id: "entrevista", label: "Entrevistas" },
] as const;

export type PublicationFilter = (typeof publicationFilters)[number]["id"];

export type PublicationKind = Exclude<PublicationFilter, "todos">;

export interface InteligenciaPost {
  id: string;
  kind: PublicationKind;
  badge: string;
  theme: "Direito e Negócios" | "Estratégia e Decisão" | "Perspectivas Globais";
  title: string;
  publisher: string;
  date: string;
  url?: string;
  image: string;
}

const PAGE_SIZE = 9;

export const PUBLICATION_PAGE_SIZE = PAGE_SIZE;

/** Books and videos use their own thumb sets. Everything else follows the theme. */
function imageSet(kind: PublicationKind, theme: InteligenciaPost["theme"]): BlogImageSet {
  if (kind === "livro") return "Livros e revistas";
  if (kind === "video") return "Podcast";
  return theme;
}

const cursor: Partial<Record<BlogImageSet, number>> = {};

function post(
  entry: Omit<InteligenciaPost, "image"> & { theme: InteligenciaPost["theme"] },
): InteligenciaPost {
  return { ...entry, image: takeBlogImage(imageSet(entry.kind, entry.theme), cursor) };
}

export const inteligenciaPosts: InteligenciaPost[] = [
  post({
    id: "intel-001",
    kind: "artigo",
    badge: "Artigo",
    theme: "Direito e Negócios",
    title:
      "A exclusividade na contratação de trabalhadores portuários: desdobramentos no TST e no STF",
    publisher: "Consultor Jurídico",
    date: "dez/2024",
    url: "https://conjur.com.br/2024-dez-09/exclusividade-na-contracao-de-trabalhadores-portuarios-desdobramentos-no-tst-e-no-stf/",
  }),
  post({
    id: "intel-002",
    kind: "estudo",
    badge: "Estudo",
    theme: "Estratégia e Decisão",
    title: "Artificial Intelligence in Brazilian Courts: A Case Study",
    publisher: "Portulans Institute",
    date: "2025",
    url: "https://portulansinstitute.org/wp-content/uploads/2025/11/Final-ARTIFICIAL-INTELLIGENCE-IN-BRAZILIAN-COURTS-171125-1.pdf",
  }),
  post({
    id: "intel-003",
    kind: "livro",
    badge: "Livro",
    theme: "Perspectivas Globais",
    title: "Diálogos comparativos: estudos em Direito Constitucional Comparado",
    publisher: "Pontes Editores",
    date: "2023",
    url: "https://loja.editora.unb.br/direito/dialogos-comparativosestudos-em-direito-constitucional-comparado-4744/p",
  }),
  post({
    id: "intel-004",
    kind: "estudo",
    badge: "Estudo",
    theme: "Estratégia e Decisão",
    title: "Project Victor: The use of AI in the Brazilian Supreme Court",
    publisher: "The Legal Technologist",
    date: "2020",
  }),
  post({
    id: "intel-005",
    kind: "estudo",
    badge: "Estudo",
    theme: "Perspectivas Globais",
    title: "Lessons from the Network Readiness Index: Trust and Digital Skilling in Brazil",
    publisher: "Portulans Institute",
    date: "2023",
    url: "https://networkreadinessindex.org/trust-and-digital-skilling-in-brazil/",
  }),
  post({
    id: "intel-006",
    kind: "livro",
    badge: "Livro (organização)",
    theme: "Direito e Negócios",
    title: "Handbook da transição energética no setor aquaviário",
    publisher: "Editora Thoth",
    date: "2026",
    url: "https://editorathoth.com.br/produto/handbook-da-transicao-energetica-no-setor-aquaviario/2048",
  }),
  post({
    id: "intel-007",
    kind: "artigo",
    badge: "Artigo",
    theme: "Perspectivas Globais",
    title: "Bushfires in Brazil: the environmental crisis and its legal implications",
    publisher: "Grund- und Menschenrechtsblog",
    date: "2020",
  }),
  post({
    id: "intel-008",
    kind: "artigo",
    badge: "Artigo",
    theme: "Direito e Negócios",
    title:
      "O setor portuário e a movimentação de contêineres: as cíclicas discussões sobre a cobrança do SSE (parte 2)",
    publisher: "Consultor Jurídico",
    date: "set/2024",
    url: "https://conjur.com.br/2024-set-02/o-setor-portuario-e-a-movimentacao-de-conteineres-as-ciclicas-discussoes-sobre-a-cobranca-do-sse-parte-2/",
  }),
  post({
    id: "intel-009",
    kind: "livro",
    badge: "Livro",
    theme: "Estratégia e Decisão",
    title: "A retórica do STF: estratégias de ethos no julgamento da ADPF 186",
    publisher: "Editora Alteridade",
    date: "2022",
    url: "https://amazon.com.br/dp/6599115519",
  }),
  post({
    id: "intel-010",
    kind: "livro",
    badge: "Capítulo de livro",
    theme: "Perspectivas Globais",
    title: "Constitutional unamendability in Brazil and the world",
    publisher: "Editora Fórum",
    date: "2023",
    url: "https://digital.editoraforum.com.br/livro/direitos-e-democracia-5638/1",
  }),
  post({
    id: "intel-011",
    kind: "livro",
    badge: "Capítulo de livro",
    theme: "Estratégia e Decisão",
    title:
      "Sanções para o descumprimento das metas educacionais: reflexões sobre compliance e responsabilidade dos gestores",
    publisher: "Editora D'Plácido",
    date: "2023",
    url: "https://editoradplacido.com.br/as-politicas-publicas-no-direito-constitucional-fraterno-estudos-em-homenagem-a-ministra-laurita-vaz",
  }),
  post({
    id: "intel-012",
    kind: "artigo",
    badge: "Artigo científico",
    theme: "Direito e Negócios",
    title:
      "A penhora sobre percentual de faturamento de empresa: limites para a concretização equilibrada da tutela executiva",
    publisher: "Boletim Científico da ESMPU",
    date: "2026",
    url: "https://escola.mpu.mp.br/publicacoescientificas/index.php/boletim/pt_BR/article/view/842",
  }),
  post({
    id: "intel-013",
    kind: "livro",
    badge: "Capítulo de livro",
    theme: "Direito e Negócios",
    title: "Os desafios climáticos e o setor aquaviário: medidas rumo à descarbonização setorial",
    publisher: "Lumen Juris",
    date: "2025",
    url: "https://lumenjuris.com.br/direito-administrativo/regulacao-e-concorrencia-no-setor-portuario-2025-4605/p",
  }),
];
