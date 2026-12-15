"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Lines } from "@/components/ui/Lines";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ctaLinks } from "@/lib/data/site";
import styles from "./inteligencia-decisoria.module.css";

/** Positions measured on the approved 2000×405 diagram. */
const CANVAS = { width: 2000, height: 405 };

function place(box: readonly [number, number, number, number]): CSSProperties {
  const [x, y, width, height] = box;
  return {
    left: `${(x / CANVAS.width) * 100}%`,
    top: `${(y / CANVAS.height) * 100}%`,
    width: `${(width / CANVAS.width) * 100}%`,
    height: `${(height / CANVAS.height) * 100}%`,
  };
}

/** 2× artwork scaled to the approved diagram. Labels stay right-aligned. */
const DIMENSIONS = [
  {
    id: "direito",
    label: "/diagram/labels/direito.png",
    labelBox: [264.6, 9, 107.4, 19.5],
    icon: "/diagram/icons/direito.png",
    iconBox: [417.2, 0, 36.6, 36.6],
  },
  {
    id: "estrategia",
    label: "/diagram/labels/estrategia.png",
    labelBox: [205.5, 65, 166.5, 24.9],
    icon: "/diagram/icons/estrategia.png",
    iconBox: [417.2, 61.2, 36.6, 36.6],
  },
  {
    id: "governanca",
    label: "/diagram/labels/governanca.png",
    labelBox: [178.3, 131, 193.7, 22.6],
    icon: "/diagram/icons/governanca.png",
    iconBox: [418.1, 123.9, 35.8, 34.2],
  },
  {
    id: "tecnologia",
    label: "/diagram/labels/tecnologia.png",
    labelBox: [193.1, 193, 178.9, 19.5],
    icon: "/diagram/icons/tecnologia.png",
    iconBox: [418, 185.5, 35, 35],
  },
  {
    id: "reputacao",
    label: "/diagram/labels/reputacao.png",
    labelBox: [207.8, 249, 164.2, 28.8],
    icon: "/diagram/icons/reputacao.png",
    iconBox: [414.9, 244.3, 41.2, 40.5],
  },
  {
    id: "regulacao",
    label: "/diagram/labels/regulacao.png",
    labelBox: [203.2, 311, 168.8, 28],
    icon: "/diagram/icons/regulacao.png",
    iconBox: [421.4, 307.9, 27.2, 38.1],
  },
  {
    id: "relacoes",
    label: "/diagram/labels/relacoes.png",
    labelBox: [1.7, 372, 370.3, 28.8],
    icon: "/diagram/icons/relacoes.png",
    iconBox: [418.8, 372.2, 33.5, 32.7],
  },
] as const;

const RAYS = [
  "/diagram/rays/ray-01.png",
  "/diagram/rays/ray-02.png",
  "/diagram/rays/ray-03.png",
  "/diagram/rays/ray-04.png",
  "/diagram/rays/ray-05.png",
  "/diagram/rays/ray-06.png",
  "/diagram/rays/ray-07.png",
];

/**
 * "Inteligência Decisória": intro copy, the converging-lines infographic and the
 * closing statement box. The infographic plays once when it enters the viewport:
 * the background fades in, then each ray expands from the vanishing point.
 */
export function InteligenciaDecisoria() {
  const sectionRef = useRef<HTMLElement>(null);
  const graphRef = useRef<HTMLDivElement>(null);
  const [diagramState, setDiagramState] = useState<"idle" | "play">("idle");
  useScrollReveal(sectionRef);

  useEffect(() => {
    const graph = graphRef.current;
    if (!graph) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setDiagramState("play");
        observer.disconnect();
      },
      { threshold: 0.25 },
    );

    observer.observe(graph);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="inteligencia-decisoria"
      ref={sectionRef}
      aria-labelledby="decisoria-title"
      className="bg-charcoal pt-[clamp(4rem,8.8vw,10.6rem)] pb-[clamp(4rem,8.8vw,10.6rem)] text-white"
    >
      <div className="px-gutter">
        <SectionHeader
          label="Inteligência Decisória"
          ctaLabel="Conheça nossa abordagem"
          ctaHref={ctaLinks.abordagem}
          ctaVariant="light"
        />

        <div className="mt-[clamp(2.5rem,5.5vw,6.6rem)] grid gap-x-10 gap-y-8 lg:grid-cols-[46.85%_1fr]">
          <h2 id="decisoria-title" data-reveal className="type-h2">
            <Lines
              lines={["E se o problema jurídico", "for apenas uma parte", "do problema?"]}
            />
          </h2>

          <div className="type-lead max-w-[32em] space-y-[1.2em]">
            <p data-reveal data-reveal-delay="0.1">
              <Lines
                lineClassName="lg:block"
                lines={[
                  "Empresas não enfrentam questões jurídicas de forma",
                  "isolada. Direito, estratégia, governança, tecnologia,",
                  "reputação, regulação e relações institucionais",
                  "frequentemente fazem parte de um mesmo sistema.",
                ]}
              />
            </p>
            <p data-reveal data-reveal-delay="0.2">
              <Lines
                lineClassName="lg:block"
                lines={[
                  "Olhar apenas uma dessas dimensões pode produzir uma",
                  "resposta juridicamente correta e ainda assim incompleta",
                  "para o negócio avançar. Por isso, nossa atuação começa",
                  "no Direito, mas busca compreender tudo aquilo que",
                  "influencia o crescimento de uma organização.",
                ]}
              />
            </p>
          </div>
        </div>

        <div className="mx-auto mt-[clamp(2.5rem,6.8vw,8.2rem)] w-full max-w-[1302px]">
        <div
          ref={graphRef}
          data-state={diagramState}
          role="img"
          aria-label="Infográfico: Direito, Estratégia, Governança, Tecnologia, Reputação, Regulação e Relações Institucionais convergem em Inteligência Decisória"
          className={`${styles.stage} w-full`}
        >
          <div className={styles.background} style={place([540, 2, 1458, 402])}>
            <Image
              src="/diagram/background.png"
              alt=""
              fill
              sizes="(min-width: 1920px) 950px, 70vw"
              className="object-fill"
            />
          </div>

          <div className={styles.rays} style={place([430, 0, 889, 405])}>
            {RAYS.map((src, index) => (
              <div
                key={src}
                className={styles.ray}
                style={{ animationDelay: `${0.18 + index * 0.05}s` }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 1920px) 580px, 45vw"
                  className="object-fill"
                />
              </div>
            ))}
          </div>

          {DIMENSIONS.map((dimension, index) => {
            const delay = `${0.28 + index * 0.05}s`;
            return (
              <div key={dimension.id}>
                <div
                  className={styles.piece}
                  style={{ ...place(dimension.labelBox), animationDelay: delay }}
                >
                  <Image src={dimension.label} alt="" fill sizes="240px" className="object-contain" />
                </div>
                <div
                  className={styles.piece}
                  style={{ ...place(dimension.iconBox), animationDelay: delay }}
                >
                  <Image src={dimension.icon} alt="" fill sizes="48px" className="object-contain" />
                </div>
              </div>
            );
          })}

          <div className={styles.piece} style={{ ...place([1471.5, 162.3, 322, 93.4]), animationDelay: "0.45s" }}>
            <Image
              src="/diagram/title.png"
              alt=""
              fill
              sizes="220px"
              className="object-contain"
            />
          </div>
        </div>

        <div
          data-reveal
          className="mt-[clamp(2.75rem,4vw,4.5rem)] flex w-full flex-col items-center gap-7 border border-[#c1c1c0] px-6 py-10 text-center md:flex-row md:gap-0 md:p-0 md:text-left"
        >
          <p className="text-[clamp(1.35rem,1.65vw,1.9rem)] leading-[1.12] font-bold uppercase md:w-[34.8%] md:px-6 md:py-[clamp(1.75rem,2.4vw,2.9rem)] md:text-center">
            <Lines lines={["Inteligência", "Decisória"]} lineClassName="block" />
          </p>
          <span
            aria-hidden="true"
            className="hidden h-[clamp(3.5rem,5.2vw,6.5rem)] w-0.5 shrink-0 self-center bg-white md:block"
          />
          <p className="text-balance text-[clamp(1.2rem,1.5vw,1.75rem)] leading-[1.25] font-bold md:flex-1 md:px-[clamp(1.5rem,2.5vw,2.75rem)] md:py-[clamp(1.75rem,2.4vw,2.9rem)]">
            <Lines
              lineClassName="lg:block"
              lines={[
                "Transformar complexidade em clareza",
                "para que organizações decidam melhor.",
              ]}
            />
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
