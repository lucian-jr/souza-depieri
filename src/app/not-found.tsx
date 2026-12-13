import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { navLinks } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "O endereço não corresponde a uma página do Souza Depieri Advogados.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate flex min-h-dvh items-end overflow-hidden bg-text-dark text-white">
          <Image
            src="/refs/images/1---HERO---Background.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-text-dark/72" />

          <div className="px-gutter w-full pt-40 pb-[clamp(4rem,8vw,7rem)]">
            <p className="type-btn font-medium tracking-[0.16em] text-primary-light uppercase">
              Página não encontrada
            </p>
            <p
              aria-hidden="true"
              className="mt-[0.15em] text-[clamp(5.5rem,11vw,9.5rem)] leading-none font-light tracking-[-0.04em]"
            >
              404
            </p>
            <h1 className="mt-[0.35em] max-w-[14em] text-[clamp(2rem,3.2vw,3.5rem)] leading-[1.12] font-light">
              Este caminho não leva a uma página do escritório.
            </h1>
            <p className="type-lead mt-[1.2em] max-w-[34rem] text-white/88">
              O endereço pode ter mudado ou ter sido digitado de outro jeito. Volte ao início ou
              siga por uma das seções.
            </p>
            <div className="mt-[clamp(1.75rem,2.9vw,3.4rem)]">
              <ButtonLink href="/" variant="light">
                Voltar ao início
              </ButtonLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="type-btn text-primary-light underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
