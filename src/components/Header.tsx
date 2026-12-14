"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data/site";
import { isCurrentPage } from "@/lib/nav";

/**
 * Fixed top bar. Transparent over the hero, turns into a compact, blurred dark bar after
 * the user scrolls. On small screens the links move into a full-screen menu.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) lenis?.stop();
    else lenis?.start();
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  const solid = scrolled || menuOpen;
  const barPadding = "pt-[calc(env(safe-area-inset-top)+1rem)] pb-4";

  return (
    <header
      className={`fixed z-50 text-white ${
        menuOpen
          ? `inset-0 overflow-y-auto bg-text-dark md:inset-x-0 md:bottom-auto md:overflow-visible md:bg-text-dark/90 md:backdrop-blur-md ${barPadding}`
          : `inset-x-0 top-0 transition-[background-color,padding,backdrop-filter] duration-500 ${
              solid
                ? `bg-text-dark/90 backdrop-blur-md ${barPadding}`
                : "bg-transparent pt-[calc(env(safe-area-inset-top)+1.5rem)] pb-6 md:pt-[calc(env(safe-area-inset-top)+clamp(1.5rem,3.6vw,4.3rem))]"
            }`
      }`}
    >
      <div className="px-gutter flex items-start justify-between">
        <a href="/" aria-label="Souza Depieri Advogados — início" className="shrink-0">
          <Image
            src="/refs/images/white-logo.png"
            alt="Souza Depieri Advogados"
            width={163}
            height={84}
            priority
            className={`h-auto transition-[width] duration-500 ${
              solid ? "w-28" : "w-28 md:w-[clamp(7rem,8.5vw,10.2rem)]"
            }`}
          />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Principal" className="hidden md:block">
          <ul
            className={`flex gap-[clamp(1.5rem,3.5vw,4.2rem)] transition-[margin] duration-500 ${
              solid ? "mt-3" : "mt-[1.1vw]"
            }`}
          >
            {navLinks.map((link) => {
              const current = isCurrentPage(pathname, link.href);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={`type-btn relative font-medium after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-primary-light after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      current ? "after:scale-x-100" : "after:scale-x-0"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="grid size-11 place-items-center md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu panel. In flow inside the full-screen header so the page cannot show through. */}
      <nav
        id="mobile-menu"
        aria-label="Principal (mobile)"
        className={`px-gutter md:hidden ${menuOpen ? "block" : "hidden"}`}
      >
        <ul className="flex flex-col gap-8 pt-12">
          {navLinks.map((link) => {
            const current = isCurrentPage(pathname, link.href);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`text-3xl font-light ${current ? "text-primary-light" : ""}`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
