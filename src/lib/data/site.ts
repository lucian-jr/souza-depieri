import type { NavLink } from "@/lib/types";

/** Primary navigation. Contato still lands on the home section. */
export const navLinks: NavLink[] = [
  { label: "O Escritório", href: "/escritorio" },
  { label: "Atuação", href: "/atuacao" },
  { label: "Inteligência", href: "/inteligencia" },
  { label: "Contato", href: "/#contato" },
];

/**
 * Section call-to-action targets.
 * Escritório and Atuação point at their pages. The remaining buttons still scroll
 * to the matching section until those pages exist.
 */
export const ctaLinks = {
  hero: "/escritorio",
  atuacao: "/atuacao",
  abordagem: "#inteligencia-decisoria",
  trajetoria: "/escritorio",
  inteligencia: "/inteligencia",
  /** TODO: replace with the firm's real contact channel (mailto:, WhatsApp, contact page…). */
  contato: "#contato",
} as const;

/**
 * Footer profiles. Instagram is shown without a URL until a real profile exists.
 */
export const socialLinks: { label: string; href?: string }[] = [
  { label: "Linkedin", href: "https://www.linkedin.com/in/matheus-depieri/" },
  // { label: "Instagram" },
];
