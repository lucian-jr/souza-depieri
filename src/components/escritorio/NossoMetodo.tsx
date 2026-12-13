"use client";

import { useRef } from "react";
import { Lines } from "@/components/ui/Lines";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MetodoGrafico } from "@/components/escritorio/MetodoGrafico";
import { gsap, useGSAP } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  "01 Sondagem",
  "02 Triagem",
  "03 Análise",
  "04 Matriz de Custo, Risco e Oportunidade",
  "05 Decisão Estratégica",
];

/** "Nosso método": the five-stage timeline supplied as the brand SVG. */
export function NossoMetodo() {
  const sectionRef = useRef<HTMLElement>(null);
  const graphicRef = useRef<SVGSVGElement>(null);
  useScrollReveal(sectionRef);

  useGSAP(
    () => {
      const graphic = graphicRef.current;
      if (!graphic) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fills = gsap.utils.toArray<SVGRectElement>("[data-fill]", graphic);
        const lines = gsap.utils.toArray<SVGPathElement>("[data-line]", graphic);
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: graphic, start: "top 80%", once: true },
        });

        // One continuous pass, left to right. Durations follow the real widths
        // (square 132, connector 198) so the front of the fill keeps a steady speed
        // from a square into its line and into the next square.
        const squareDuration = 0.19;
        const lineDuration = squareDuration * (198 / 132);

        timeline.to(fills[0], {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: squareDuration,
          ease: "none",
        });

        lines.forEach((line, index) => {
          const length = line.getTotalLength();
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
          timeline.to(
            line,
            { strokeDashoffset: 0, duration: lineDuration, ease: "none" },
            "-=0.02",
          );
          timeline.to(
            fills[index + 1],
            { clipPath: "inset(0% 0% 0% 0%)", duration: squareDuration, ease: "none" },
            "-=0.02",
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="nosso-metodo"
      ref={sectionRef}
      aria-labelledby="metodo-title"
      className="bg-charcoal px-gutter py-[clamp(4.5rem,7.5vw,8.5rem)] text-white"
    >
      <SectionHeader label="Nosso método" />

      <div className="mt-[clamp(2.75rem,5.2vw,6.2rem)] grid items-start gap-x-[clamp(2rem,5vw,7rem)] gap-y-8 lg:grid-cols-2">
        <h2 id="metodo-title" data-reveal className="type-h2 max-w-[12em]">
          <Lines lines={["Da sondagem", "à decisão."]} />
        </h2>
        <p data-reveal data-reveal-delay="0.1" className="type-lead max-w-[38rem]">
          <Lines
            lines={[
              "Um processo estruturado para compreender o contexto, avaliar",
              "alternativas e dimensionar custos, riscos e oportunidades,",
              "permitindo ao cliente conhecer as implicações de cada",
              "caminho antes de tomar sua decisão.",
            ]}
          />
        </p>
      </div>

      <div className="mt-[clamp(3rem,5.5vw,6.5rem)] overflow-x-auto">
        <MetodoGrafico ref={graphicRef} className="h-auto w-full min-w-[46rem]" />
        <ol className="sr-only">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
