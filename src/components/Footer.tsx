import Image from "next/image";
import { navLinks, socialLinks } from "@/lib/data/site";

/** Site footer: logo + navigation, then copyright + social links. */
export function Footer() {
  return (
    <footer className="bg-background-offwhite px-gutter pt-[clamp(4rem,9.1vw,11rem)] pb-[clamp(2.5rem,3.9vw,4.7rem)] text-text-dark">
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-10">
        <a href="#top" aria-label="Souza Depieri Advogados — voltar ao topo">
          <Image
            src="/refs/images/black-logo.png"
            alt="Souza Depieri Advogados"
            width={163}
            height={84}
            className="h-auto w-[clamp(7rem,8.5vw,10.2rem)]"
          />
        </a>

        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-[clamp(1.5rem,3.5vw,4.2rem)] gap-y-3 md:mt-[1.1vw]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="type-btn relative font-medium after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary-dark after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-[clamp(2.5rem,3.3vw,4rem)] flex flex-wrap items-center justify-between gap-x-10 gap-y-4 text-[clamp(0.9375rem,0.95vw,1.125rem)]">
        <p>© 2026 Souza Depieri Advogados. Todos os direitos reservados.</p>
        {socialLinks.length > 0 && (
          <ul className="flex gap-[clamp(1.5rem,2.6vw,3.1rem)]">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="inline-flex text-text-dark transition-opacity duration-300 hover:opacity-80"
                >
                  <LinkedInIcon />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}

/** Official LinkedIn mark, with the blue areas in the footer black. */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}
