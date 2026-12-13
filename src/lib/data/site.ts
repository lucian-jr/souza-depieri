import type { NavLink } from "@/lib/types";

/** Canonical origin for metadata, robots.txt and the sitemap. */
export const siteUrl = "https://www.souzadepieri.com.br";

/** Primary navigation. Contato still lands on the home section. */
export const navLinks: NavLink[] = [
  { label: "O Escritório", href: "/escritorio" },
  { label: "Atuação", href: "/atuacao" },
  { label: "Inteligência", href: "/inteligencia" },
  { label: "Contato", href: "/#contato" },
];

/**
 * Section call-to-action targets.
 * Escritório and Atuação point at their pages. Contato opens the founder's email.
 * "Conheça nossa abordagem" opens Nosso método on the Escritório page.
 */
export const ctaLinks = {
  hero: "/escritorio",
  atuacao: "/atuacao",
  abordagem: "/escritorio#nosso-metodo",
  trajetoria: "/escritorio",
  inteligencia: "/inteligencia",
  contato: "mailto:matheus@souzadepieri.com.br",
} as const;

/**
 * Footer profiles. Instagram is shown without a URL until a real profile exists.
 */
export const socialLinks: { label: string; href?: string }[] = [
  { label: "LinkedIn Fundador", href: "https://www.linkedin.com/in/matheus-depieri/" },
  // { label: "Instagram" },
];
