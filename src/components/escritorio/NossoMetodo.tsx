"use client";

import { useRef, type ReactNode } from "react";
import { Lines } from "@/components/ui/Lines";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MetodoGrafico } from "@/components/escritorio/MetodoGrafico";
import { gsap, useGSAP } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  { number: "01", title: "Sondagem", icon: "sondagem" },
  { number: "02", title: "Triagem", icon: "triagem" },
  { number: "03", title: "Análise", icon: "analise" },
  { number: "04", title: "Matriz de Custo, Risco e Oportunidade", icon: "matriz" },
  { number: "05", title: "Decisão Estratégica", icon: "decisao" },
] as const;

/** "Nosso método": the five-stage timeline supplied as the brand SVG. */
export function NossoMetodo() {
  const sectionRef = useRef<HTMLElement>(null);
  const graphicRef = useRef<SVGSVGElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  useScrollReveal(sectionRef);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const graphic = graphicRef.current;
        if (!graphic) return;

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

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const list = listRef.current;
        if (!list) return;

        const fills = gsap.utils.toArray<HTMLElement>("[data-mobile-fill]", list);
        const lines = gsap.utils.toArray<SVGLineElement>("[data-mobile-line]", list);
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: list, start: "top 80%", once: true },
        });

        // Same pass, top to bottom. The connector is 32px against a 76px square,
        // so the front of the fill keeps the same speed into the line.
        const squareDuration = 0.19;
        const lineDuration = squareDuration * (32 / 76);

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

      <div className="mt-[clamp(3rem,5.5vw,6.5rem)]">
        <ol ref={listRef} className="flex flex-col lg:hidden">
          {steps.map((step, index) => (
            <li key={step.number}>
              <div className="flex items-center gap-5">
                <StepSquare icon={step.icon} />
                <div className="min-w-0">
                  <p className="text-[0.8125rem] leading-none tracking-[0.14em] text-primary-light">
                    {step.number}
                  </p>
                  <p className="mt-2 text-[1.0625rem] leading-[1.3]">{step.title}</p>
                </div>
              </div>
              {index < steps.length - 1 ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1 32"
                  className="ml-[2.375rem] block h-8 w-px -translate-x-1/2"
                >
                  <line
                    data-mobile-line
                    x1="0.5"
                    y1="0"
                    x2="0.5"
                    y2="32"
                    stroke="#b18ab7"
                    strokeWidth="1"
                    className="[stroke-dasharray:32] [stroke-dashoffset:32] motion-reduce:[stroke-dashoffset:0]"
                  />
                </svg>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <MetodoGrafico ref={graphicRef} className="h-auto w-full" />
        </div>
        <ol className="sr-only hidden lg:block">
          {steps.map((step) => (
            <li key={step.number}>
              {step.number} {step.title}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Same marks as the brand graphic, drawn inside a 132 viewBox so they sit on the square. */
const stepIcons: Record<(typeof steps)[number]["icon"], ReactNode> = {
  sondagem: (
    <g transform="translate(0 -32.09)">
      <circle cx="72.5" cy="91.09" r="23" />
      <path d="M55.5 108.09 L36.5 127.09" />
    </g>
  ),
  triagem: (
    <g transform="translate(-330 -32.09)">
      <path d="M366 84.09 L396 67.09 L426 84.09 L396 101.09 Z" />
      <path d="M366 98.09 L396 115.09 L426 98.09" />
      <path d="M366 113.09 L396 130.09 L426 113.09" />
    </g>
  ),
  analise: (
    <g transform="translate(-660 -32.09)">
      <rect x="697" y="106.08" width="10" height="22" rx="1" />
      <rect x="720" y="89.08" width="10" height="39" rx="1" />
      <rect x="743" y="68.08" width="10" height="60" rx="1" />
    </g>
  ),
  matriz: (
    <g transform="translate(-990 -32.09)">
      <rect x="1022" y="65.09" width="27" height="27" rx="5" />
      <rect x="1063" y="65.09" width="27" height="27" rx="5" />
      <rect x="1022" y="106.09" width="27" height="27" rx="5" />
      <rect x="1063" y="106.09" width="27" height="27" rx="5" />
    </g>
  ),
  decisao: (
    <g transform="translate(-1320 -32.09)">
      <circle cx="1388" cy="98.09" r="31" />
      <path d="M1388 57.09 V73.09 M1388 123.09 V139.09 M1347 98.09 H1363 M1413 98.09 H1429" />
    </g>
  ),
};

function StepSquare({ icon }: { icon: (typeof steps)[number]["icon"] }) {
  return (
    <div className="relative grid size-[4.75rem] shrink-0 place-items-center overflow-hidden rounded-[1rem] bg-white">
      <span
        data-mobile-fill
        aria-hidden="true"
        className="absolute inset-0 bg-[#b18ab7] [clip-path:inset(0%_0%_100%_0%)] motion-reduce:[clip-path:none]"
      />
      <svg
        viewBox="0 0 132 132"
        className="relative size-[4.75rem]"
        fill="none"
        stroke="#38253c"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {stepIcons[icon]}
      </svg>
    </div>
  );
}
