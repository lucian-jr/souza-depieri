"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ChartNoAxesColumn,
  GraduationCap,
  Landmark,
  Lightbulb,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { Lines } from "@/components/ui/Lines";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { gsap, useGSAP } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ctaLinks } from "@/lib/data/site";
import type { TrajectoryIconName, TrajectoryItem } from "@/lib/types";

function hasPanel(item: TrajectoryItem) {
  return Boolean(
    item.highlight || item.details?.length || item.groups?.some((group) => group.items.length),
  );
}

const icons: Record<TrajectoryIconName, LucideIcon> = {
  graduation: GraduationCap,
  advocacy: ChartNoAxesColumn,
  governance: Landmark,
  science: FileText,
  innovation: Lightbulb,
};

interface TrajetoriaProps {
  items: TrajectoryItem[];
}

/**
 * "Trajetória": profile of Matheus de Souza Depieri with a layered parallax.
 *
 * Depth is created with two layers moved by a scrubbed ScrollTrigger:
 *  - background (concrete wall) drifts slowly → `yPercent: -6 → 6`
 *  - foreground (the founder, transparent PNG) moves faster, in the opposite sense.
 *    Desktop travels `yPercent: 14 → -14`. On a phone it rises into the section
 *    floor (`12 → 2`) so the sofa stays seated while it still drifts.
 */
export function Trajetoria({ items }: TrajetoriaProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);

  useScrollReveal(sectionRef);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      const scrollTrigger = () => ({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      });

      const drift = (
        target: HTMLDivElement | null,
        from: number,
        to: number,
      ) => {
        gsap.fromTo(target, { yPercent: from }, { yPercent: to, ease: "none", scrollTrigger: scrollTrigger() });
      };

      // On a phone the figure is tall, so the desktop travel lifts the sofa off the
      // section floor. Mobile rises into the bottom edge and stays seated there.
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        drift(backgroundRef.current, -6, 6);
        drift(foregroundRef.current, 12, 2);
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        drift(backgroundRef.current, -6, 6);
        drift(foregroundRef.current, 14, -14);
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="trajetoria"
      ref={sectionRef}
      aria-labelledby="trajetoria-title"
      className="relative isolate overflow-hidden bg-[#5f5f68] pt-[clamp(4rem,10.7vw,12.8rem)] pb-[clamp(4rem,7.8vw,9.4rem)] text-white"
    >
      {/* Parallax layer 1 — background. Oversized so it can drift without exposing gaps. */}
      <div
        ref={backgroundRef}
        aria-hidden="true"
        className="absolute inset-x-0 -top-1/4 -z-20 h-[150%] will-change-transform"
      >
        <Image
          src="/refs/images/4---TRAJETORIA---Background-parallax.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Parallax layer 2 — foreground figure, anchored to the bottom of the section. */}
      <div
        ref={foregroundRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[8vw] -z-10 w-[140vw] will-change-transform lg:bottom-[-16.1vw] lg:left-[-5.5vw] lg:w-[106.7vw]"
      >
        <Image
          src="/refs/images/4---TRAJETORIA---Background-men-parallax.png"
          alt=""
          width={2048}
          height={2048}
          sizes="(min-width: 1024px) 107vw, 140vw"
          unoptimized
          className="h-auto w-full max-w-none"
        />
      </div>

      <div className="px-gutter">
        <SectionHeader
          label="Trajetória"
          ctaLabel="Conheça essa trajetória"
          ctaHref={ctaLinks.trajetoria}
          ctaVariant="dark"
        />

        <h2
          id="trajetoria-title"
          data-reveal
          className="type-h2 mt-[clamp(2.5rem,5.6vw,6.7rem)]"
        >
          <Lines
            lines={[
              "Uma trajetória para compreender a",
              "complexidade por diferentes perspectivas.",
            ]}
          />
        </h2>

        <div className="mt-[clamp(2rem,3.5vw,4.2rem)] grid gap-x-10 gap-y-10 lg:grid-cols-[45.45%_1fr]">
          {/* Name plate — on mobile it becomes the "stage" above the figure, shown last. */}
          <div className="order-2 min-h-[112vw] lg:order-1 lg:min-h-0">
            <div data-reveal className="lg:mt-[3.6vw]">
              <p className="text-[clamp(1.375rem,1.4vw,1.6875rem)] leading-[1.02] font-normal">
                <Lines lines={["Matheus", "de Souza", "Depieri"]} lineClassName="block" />
              </p>
              <p className="mt-[clamp(0.75rem,1.1vw,1.3rem)] text-[clamp(0.6875rem,0.63vw,0.75rem)] leading-[1.25] tracking-[0.08em] uppercase">
                <Lines lines={["Fundador", "Advogado", "Empresário"]} lineClassName="block" />
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="type-lead max-w-[35em] space-y-[1.2em]">
              <p data-reveal>
                <Lines
                  lineClassName="lg:block"
                  lines={[
                    <>
                      A atuação de{" "}
                      <strong className="font-bold">Matheus de Souza Depieri</strong> combina
                    </>,
                    "formação jurídica internacional, experiência em advocacia",
                    "empresarial, ambientes regulatórios, produção científica",
                    "e inovação.",
                  ]}
                />
              </p>
              <p data-reveal>
                Uma trajetória que desenvolveu a capacidade de conectar disciplinas que
                tradicionalmente são analisadas de forma isolada.
              </p>
            </div>

            <TrajectoryAccordion items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Accordion list. One panel open at a time; the first row with copy starts open. */
function TrajectoryAccordion({ items }: { items: TrajectoryItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items.find(hasPanel)?.id ?? null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const expandableIndexes = items.flatMap((item, index) => (hasPanel(item) ? [index] : []));

  const moveFocus = (fromIndex: number, key: string) => {
    const position = expandableIndexes.indexOf(fromIndex);
    if (position === -1) return;
    const last = expandableIndexes.length - 1;
    const nextPosition =
      key === "ArrowDown" ? (position + 1) % expandableIndexes.length
      : key === "ArrowUp" ? (position - 1 + expandableIndexes.length) % expandableIndexes.length
      : key === "Home" ? 0
      : last;
    const nextIndex = expandableIndexes[nextPosition];
    setOpenId(items[nextIndex].id);
    buttonRefs.current[nextIndex]?.focus({ preventScroll: true });
  };

  return (
    <ul
      data-reveal
      className="mt-[clamp(1.75rem,3.1vw,3.7rem)] flex max-w-[800px] flex-col gap-[clamp(0.4rem,0.52vw,0.625rem)] text-text-dark"
    >
      {items.map((item, index) => {
        const Icon = icons[item.icon];
        const expandable = hasPanel(item);
        const isOpen = openId === item.id;
        const panelId = `trajectory-panel-${item.id}`;
        const triggerId = `trajectory-trigger-${item.id}`;

        const header = (
          <>
            <Icon
              className="size-[clamp(1.5rem,1.7vw,2rem)] shrink-0 text-primary-dark"
              strokeWidth={1.3}
              aria-hidden="true"
            />
            <span className="text-[clamp(0.9375rem,1vw,1.1875rem)] leading-[1.3] font-bold whitespace-pre-line">
              {item.title}
            </span>
          </>
        );

        const headerClass =
          "flex min-h-[clamp(3.75rem,4.06vw,4.875rem)] w-full items-center gap-[clamp(1.25rem,2.6vw,3.1rem)] bg-gray px-[clamp(1.25rem,1.8vw,2.2rem)] py-3 text-left";

        return (
          <li key={item.id} className="bg-white">
            {expandable ? (
              <button
                ref={(node) => {
                  buttonRefs.current[index] = node;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                onKeyDown={(event) => {
                  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
                  event.preventDefault();
                  moveFocus(index, event.key);
                }}
                className={`${headerClass} cursor-pointer transition-colors duration-300 hover:bg-[#d9dbd4]`}
              >
                {header}
              </button>
            ) : (
              <div className={headerClass}>{header}</div>
            )}

            {expandable && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <TrajectoryPanel item={item} />
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function TrajectoryPanel({ item }: { item: TrajectoryItem }) {
  const hasLead = Boolean(item.highlight || item.details?.length);

  return (
    <div className="pt-[clamp(1rem,1.3vw,1.55rem)] pr-[clamp(1.25rem,2vw,2.4rem)] pb-[clamp(1.15rem,1.7vw,2rem)] pl-[clamp(3.25rem,5.7vw,6.9rem)]">
      {item.highlight ? (
        <p className="max-w-[38em] text-[clamp(1.02rem,1.15vw,1.375rem)] leading-[1.35] font-bold">
          {item.highlight}
        </p>
      ) : null}

      {item.details?.length ? (
        <BulletList items={item.details} className={item.highlight ? "mt-[0.95em]" : ""} />
      ) : null}

      {item.groups?.map((group) => (
        <div key={group.label} className={hasLead ? "mt-[1.2em]" : ""}>
          <p className="text-[clamp(0.9375rem,1.04vw,1.25rem)] leading-[1.3] font-bold">
            {group.label}
          </p>
          <BulletList items={group.items} className="mt-[0.55em]" />
        </div>
      ))}
    </div>
  );
}

function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul
      className={`list-disc space-y-[0.45em] pl-[1.2em] text-[clamp(0.9375rem,1.04vw,1.25rem)] leading-[1.38] marker:text-current ${className}`}
    >
      {items.map((line) => (
        <li key={line} className="pl-[0.2em]">
          {line}
        </li>
      ))}
    </ul>
  );
}
