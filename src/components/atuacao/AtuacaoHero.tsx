"use client";

import { useRef } from "react";
import Image from "next/image";
import { Lines } from "@/components/ui/Lines";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useScrubY } from "@/hooks/useScrubY";

/** Opening band of the Atuação page: building photograph, eyebrow, headline and lead. */
export function AtuacaoHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef);
  useScrubY(sectionRef, backgroundRef, -5, 5);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="atuacao-hero-title"
      className="relative isolate flex min-h-[44rem] items-end overflow-hidden bg-text-dark text-white md:h-[57.24vw]"
    >
      <div ref={backgroundRef} className="absolute inset-x-0 -top-[8%] -bottom-[8%] -z-10">
        <Image
          src="/refs/images/atuacao/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="px-gutter w-full pt-40 pb-[clamp(3rem,4.6vw,5.5rem)]">
        <p data-reveal className="type-btn font-medium tracking-[0.16em] text-primary-light uppercase">
          Atuação
        </p>
        <h1
          id="atuacao-hero-title"
          data-reveal
          data-reveal-delay="0.08"
          className="mt-[0.55em] max-w-[16em] text-[clamp(2.5rem,3.75vw,4.5rem)] leading-[1.08] font-light tracking-[-0.005em]"
        >
          <Lines
            lines={[
              "Soluções jurídicas",
              "construídas a partir da",
              "compreensão do negócio.",
            ]}
          />
        </h1>
        <p
          data-reveal
          data-reveal-delay="0.16"
          className="type-lead mt-[1.35em] max-w-[42rem]"
        >
          <Lines
            lines={[
              "Cada desafio empresarial possui dimensões jurídicas",
              "próprias, mas suas consequências raramente terminam no",
              "Direito. Por isso, nossa atuação combina profundidade",
              "técnica e visão estratégica para construir soluções alinhadas",
              "à realidade, aos riscos e aos objetivos de cada organização.",
            ]}
          />
        </p>
      </div>
    </section>
  );
}
