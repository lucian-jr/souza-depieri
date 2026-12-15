/**
 * Domain types shared by the UI and the (future) Neon / PostgreSQL data layer.
 * Keep these in sync with the database schema when the mock data is replaced.
 */

/** A local image served from `public/`. */
export interface ImageAsset {
  /** Path under `public/`, e.g. `/refs/images/foo.png`. */
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Content formats available in the "Inteligência" section. */
export type ArticleKind = "Artigo" | "Vídeo" | "Livro";

/**
 * One of the six publications featured on the Home "Inteligência" slider.
 * Temporary shape until the publication manager exists.
 */
export interface HomePublication {
  id: string;
  title: string;
  /** Classificação, shown in the card badge. */
  category: string;
  /** Tema, shown above the title. */
  theme: string;
  date: string;
  publisher: string;
  language: "PT" | "EN";
  /** Omitted when the only known destination asks for a password or is not public. */
  url?: string;
  /** Illustrative artwork from the section, served from `public/`. */
  image: string;
  /** Extra line from the spreadsheet, such as a co-author credit. */
  note?: string;
}

/** Row shape for the future `articles` table. */
export interface Article {
  id: string;
  kind: ArticleKind;
  /** Short topic label shown above the title (e.g. "Direito e Negócios"). */
  category: string;
  title: string;
  /** Call-to-action label shown at the bottom of the card. */
  ctaLabel: string;
  /** Destination of the card (internal route or external URL). */
  href: string;
  thumbnail: ImageAsset;
  /** ISO 8601 date, used for ordering. */
  publishedAt: string;
}

/** A card in the "Atuação" (practice areas) slider. */
export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  thumbnail: ImageAsset;
}

/**
 * One practice area on the internal Atuação page.
 * `titleLines` are the line breaks of the 1920px layout.
 */
export interface PracticeDiscipline {
  id: string;
  number: string;
  title: string;
  titleLines: string[];
  topics: string[];
}

/** Names of the icons available for the Trajetória accordion. */
export type TrajectoryIconName =
  | "graduation"
  | "advocacy"
  | "governance"
  | "science"
  | "innovation";

/** A labelled group inside a Trajetória panel (e.g. "Projetos"). */
export interface TrajectoryGroup {
  label: string;
  items: string[];
}

/** An accordion row in the "Trajetória" section. */
export interface TrajectoryItem {
  id: string;
  title: string;
  icon: TrajectoryIconName;
  /** Lead sentence, set heavier than the lists below it. */
  highlight?: string;
  /** Ungrouped bullet lines. Rows with no copy render as static rows. */
  details?: string[];
  /** Labelled groups rendered after `details`, with the label emphasized. */
  groups?: TrajectoryGroup[];
}

/** A simple labelled link (navigation, social, CTA). */
export interface NavLink {
  label: string;
  href: string;
}
