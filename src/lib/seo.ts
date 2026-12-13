import type { Metadata } from "next";
import { practiceAreas } from "@/lib/data/practiceAreas";
import { siteUrl } from "@/lib/data/site";

export const siteName = "Souza Depieri Advogados";

export const homeTitle = `${siteName} | Advocacia para decisões de alta complexidade`;

export const homeDescription =
  "O Souza Depieri Advogados constrói soluções jurídicas para empresas que decidem em ambientes complexos, com técnica, estratégia e visão de negócio.";

const founderLinkedIn = "https://www.linkedin.com/in/matheus-depieri/";

export const indexablePages = [
  {
    path: "/",
    title: homeTitle,
    description: homeDescription,
    changeFrequency: "weekly",
    priority: 1,
    image: "/refs/images/1---HERO---Background.png",
    imageWidth: 1920,
    imageHeight: 1333,
  },
  {
    path: "/escritorio",
    title: "O Escritório",
    description:
      "Visão, método e trajetória de Matheus de Souza Depieri. O escritório conecta direito, estratégia e negócios para decisões de alta complexidade.",
    changeFrequency: "monthly",
    priority: 0.8,
    image: "/refs/images/escritorio/hero.png",
    imageWidth: 1920,
    imageHeight: 1099,
  },
  {
    path: "/atuacao",
    title: "Atuação",
    description:
      "Advocacia empresarial, contencioso estratégico, governança, regulação e inovação. Soluções jurídicas a partir da compreensão do negócio.",
    changeFrequency: "monthly",
    priority: 0.8,
    image: "/refs/images/atuacao/hero.png",
    imageWidth: 1920,
    imageHeight: 1099,
  },
  {
    path: "/inteligencia",
    title: "Inteligência",
    description:
      "Artigos, livros e estudos sobre direito, regulação, tecnologia e negócios. Análise do Souza Depieri Advogados para decidir com mais clareza.",
    changeFrequency: "weekly",
    priority: 0.8,
    image: "/refs/images/inteligencia/hero.png",
    imageWidth: 1920,
    imageHeight: 1099,
  },
] as const;

type IndexablePage = (typeof indexablePages)[number];

function pageUrl(path: string) {
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}

function socialTitle(page: IndexablePage) {
  return page.path === "/" ? page.title : `${page.title} | ${siteName}`;
}

/** Title, description, canonical URL and share cards for one indexable page. */
export function pageMetadata(path: IndexablePage["path"]): Metadata {
  const page = indexablePages.find((item) => item.path === path);
  if (!page) throw new Error(`Unknown page: ${path}`);

  const url = pageUrl(page.path);
  const title = socialTitle(page);
  const image = {
    url: page.image,
    width: page.imageWidth,
    height: page.imageHeight,
    alt: siteName,
  };

  return {
    title: page.path === "/" ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: page.description,
      url,
      siteName,
      locale: "pt_BR",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [page.image],
    },
  };
}

/** Firm identity for search engines. Only facts that already appear on the site. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": `${siteUrl}/#escritorio`,
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/refs/images/black-logo.png`,
        image: `${siteUrl}/refs/images/1---HERO---Background.png`,
        description: homeDescription,
        email: "matheus@souzadepieri.com.br",
        areaServed: { "@type": "Country", name: "Brasil" },
        founder: {
          "@type": "Person",
          name: "Matheus de Souza Depieri",
          jobTitle: "Fundador",
          sameAs: [founderLinkedIn],
        },
        knowsAbout: practiceAreas.map((area) => area.title),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#site`,
        url: siteUrl,
        name: siteName,
        inLanguage: "pt-BR",
        publisher: { "@id": `${siteUrl}/#escritorio` },
      },
    ],
  };
}
