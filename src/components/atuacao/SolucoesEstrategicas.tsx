"use client";

import { useRef } from "react";
import Image from "next/image";
import { Lines } from "@/components/ui/Lines";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useScrubY } from "@/hooks/useScrubY";

/** Purple band: challenges that cross more than one practice area. */
export function SolucoesEstrategicas() {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef);
  useScrubY(sectionRef, backgroundRef, -4, 4);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="solucoes-title"
      className="relative isolate overflow-hidden bg-primary-dark px-gutter pt-[clamp(4rem,7vw,8.4rem)] pb-[clamp(4rem,7.4vw,8.8rem)] text-white"
    >
      <div ref={backgroundRef} className="absolute inset-x-0 -top-[8%] -bottom-[8%] -z-10">
        <Image
          src="/refs/images/atuacao/solucoes.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <SectionHeader
        label="Soluções estratégicas"
        ctaLabel="Fale com nosso escritório"
        ctaHref="#contato"
        ctaVariant="white"
      />

      <div className="mt-[clamp(2.75rem,5.2vw,6.2rem)] grid items-start gap-x-[clamp(2rem,5vw,7rem)] gap-y-10 lg:grid-cols-2">
        <h2 id="solucoes-title" data-reveal className="type-h2 max-w-[14em]">
          <Lines
            lines={[
              "Existem desafios que",
              "não cabem em uma",
              "única área do Direito.",
            ]}
          />
        </h2>
        <div className="max-w-[38rem] text-[clamp(1.02rem,1.05vw,1.25rem)] leading-[1.45]">
          <p data-reveal data-reveal-delay="0.1">
            <Lines
              lines={[
                "Em situações de maior complexidade, integramos",
                "diferentes perspectivas jurídicas, regulatórias,",
                "institucionais e empresariais para compreender o",
                "problema como um sistema.",
              ]}
            />
          </p>
          <p data-reveal data-reveal-delay="0.18" className="mt-[1.35em]">
            <Lines
              lines={[
                "Nem sempre a melhor resposta será um processo judicial",
                "pois ela pode estar em uma negociação, uma",
                "reorganização societária, uma mudança de",
                "governança, uma articulação institucional, uma",
                "adequação operacional ou na combinação entre",
                "diferentes caminhos. O terceiro caminho.",
              ]}
            />
          </p>
        </div>
      </div>
    </section>
  );
}
