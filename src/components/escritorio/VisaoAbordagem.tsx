"use client";

import { useRef } from "react";
import { Lines } from "@/components/ui/Lines";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/**
 * Two equal columns. The approved layout had made Visão wider than Abordagem;
 * both columns now share the row.
 */
export function VisaoAbordagem() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-label="Visão e abordagem"
      className="bg-background-offwhite px-gutter py-[clamp(4.5rem,8vw,9rem)] text-text-dark"
    >
      <div className="grid items-start gap-x-[clamp(2.5rem,5vw,6.5rem)] gap-y-16 lg:grid-cols-2">
        <article>
          <div data-reveal className="flex items-center gap-[clamp(0.75rem,1.04vw,1.25rem)] text-primary-dark">
            <h2 className="type-label">Visão</h2>
            <span aria-hidden="true" className="block h-px w-[clamp(2.5rem,10vw,12rem)] bg-current" />
          </div>
          <p
            data-reveal
            data-reveal-delay="0.08"
            className="type-h2 mt-[clamp(2rem,3.4vw,4rem)] max-w-[14em]"
          >
            <Lines
              lines={["As melhores decisões", "nunca nascem de uma", "única disciplina."]}
            />
          </p>
          <p data-reveal data-reveal-delay="0.16" className="type-lead mt-[1.4em] max-w-[36rem]">
            <Lines
              lines={[
                "Questões jurídicas, regulatórias, econômicas,",
                "institucionais, reputacionais e tecnológicas são",
                "partes de um mesmo sistema. Quando analisadas",
                "isoladamente, produzem respostas incompletas.",
                "E quando conectadas, ampliam a capacidade de",
                "decisão e desenvolvimento das organizações.",
              ]}
            />
          </p>
        </article>

        <article>
          <div data-reveal className="flex items-center gap-[clamp(0.75rem,1.04vw,1.25rem)] text-primary-dark">
            <h2 className="type-label">Abordagem</h2>
            <span aria-hidden="true" className="block h-px w-[clamp(2.5rem,10vw,12rem)] bg-current" />
          </div>
          <p
            data-reveal
            data-reveal-delay="0.08"
            className="type-h2 mt-[clamp(2rem,3.4vw,4rem)] max-w-[14em]"
          >
            <Lines lines={["Entre a complexidade", "e a decisão."]} />
          </p>
          <p data-reveal data-reveal-delay="0.16" className="type-lead mt-[1.4em] max-w-[36rem]">
            <Lines
              lines={[
                "Além de identificar riscos ou interpretar normas,",
                "buscamos compreender como cada questão jurídica",
                "se relaciona com o negócio, a governança,",
                "a inovação, a reputação e os objetivos de longo",
                "prazo da organização. É dessa integração que",
                "nasce nossa forma de atuar.",
              ]}
            />
          </p>
        </article>
      </div>
    </section>
  );
}
