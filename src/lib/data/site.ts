import type { NavLink } from "@/lib/types";

/** Primary navigation (header + footer). Targets are the in-page section ids. */
export const navLinks: NavLink[] = [
  { label: "O Escritório", href: "#trajetoria" },
  { label: "Atuação", href: "#atuacao" },
  { label: "Inteligência", href: "#inteligencia" },
  { label: "Contato", href: "#contato" },
];

/**
 * Section call-to-action targets.
 * The prototype shows these buttons but does not specify their destinations, so they
 * currently scroll to the most relevant section.
 * TODO: point them to dedicated pages once those exist.
 */
export const ctaLinks = {
  hero: "#trajetoria",
  atuacao: "#atuacao",
  abordagem: "#inteligencia-decisoria",
  trajetoria: "#trajetoria",
  inteligencia: "#inteligencia",
  /** TODO: replace with the firm's real contact channel (mailto:, WhatsApp, contact page…). */
  contato: "#contato",
} as const;

/**
 * Footer profiles: "LinkedIn Fundador" and "LinkedIn Escritório".
 * Instagram was removed. Real profile URLs have not been provided — the old
 * linkedin.com / instagram.com homepages are not those profiles, so nothing
 * is rendered until the addresses arrive.
 */
export const socialLinks: NavLink[] = [];
