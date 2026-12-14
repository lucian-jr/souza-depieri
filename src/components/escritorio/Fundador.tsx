"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { founderFronts, type FounderNote } from "@/lib/data/founder";

/**
 * Founder profile.
 *
 * The photograph is part of the section, not a layer that scrolls away
 * before the copy. On a phone it leads the section. On large screens it
 * fills the background behind the reading column.
 */
export function Fundador() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useScrollReveal(sectionRef);

  useGSAP(
    () => {
      const list = listRef.current;
      if (!list) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-front]", list);
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: list, start: "top 78%", once: true },
        });
        rows.forEach((row, index) => {
          const body = row.querySelector("[data-front-body]");
          const rule = row.querySelector("[data-front-rule]");
          timeline.fromTo(
            rule,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.7, ease: "power2.out" },
            index * 0.2,
          );
          timeline.fromTo(
            body,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power3.out" },
            index * 0.2,
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const toggle = (id: string) => {
    setOpen((current) => ({ ...current, [id]: !current[id] }));
    window.setTimeout(() => ScrollTrigger.refresh(), 520);
  };

  return (
    <section
      id="fundador"
      ref={sectionRef}
      aria-labelledby="fundador-title"
      className="relative bg-[#140e16] text-white"
    >
      <div className="relative h-[24rem] overflow-hidden lg:pointer-events-none lg:absolute lg:inset-0 lg:h-auto lg:overflow-visible">
        <div className="relative h-full lg:sticky lg:top-0 lg:h-dvh">
          <Image
            src="/refs/images/escritorio/fundador.jpg"
            alt="Matheus de Souza Depieri sentado em um sofá"
            fill
            quality={90}
            sizes="140vw"
            className="!inset-auto !top-0 !left-0 !h-auto !w-[140%] !max-w-none -translate-y-[33%] lg:!inset-0 lg:!h-full lg:!w-full lg:translate-y-0 lg:object-cover lg:object-[2%_62%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(20,14,22,0.18)_0%,rgba(20,14,22,0.18)_62%,#140e16_100%)] lg:bg-[linear-gradient(to_right,rgba(20,14,22,0.2)_0%,rgba(20,14,22,0.32)_30%,rgba(20,14,22,0.84)_54%,rgba(20,14,22,0.92)_100%)]"
          />
        </div>
      </div>

      <div className="relative z-10 -mt-16 px-gutter pb-[clamp(4.5rem,7.5vw,8.5rem)] lg:mt-0 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-[clamp(2rem,4vw,5rem)] lg:py-[clamp(4.5rem,7.5vw,8.5rem)]">
        <div className="min-w-0 lg:col-start-2">
        <SectionHeader label="Fundador" />

        <h2
          id="fundador-title"
          data-reveal
          className="type-h2 mt-[clamp(1.75rem,3vw,2.75rem)]"
        >
          Matheus de Souza Depieri
        </h2>

        <ol ref={listRef} className="mt-[clamp(2.25rem,4vw,3.5rem)] min-w-0">
          {founderFronts.map((front) => {
            const isOpen = Boolean(open[front.id]);
            const panelId = `fundador-panel-${front.id}`;
            const triggerId = `fundador-trigger-${front.id}`;

            return (
              <li key={front.id} data-front className="pt-8 first:pt-0">
                <div
                  data-front-body
                  className="grid gap-x-6 gap-y-3 sm:grid-cols-[7.25rem_minmax(0,1fr)]"
                >
                  <p className="pt-1 text-[0.95rem] leading-none text-primary-light">
                    {front.period}
                  </p>
                  <div className="min-w-0">
                    <h3 className="text-[clamp(0.95rem,1.05vw,1.2rem)] leading-[1.25] font-medium tracking-[0.08em] text-primary-light uppercase">
                      {front.title}
                    </h3>
                    <p className="mt-4 max-w-[40rem] text-[clamp(1rem,1.05vw,1.2rem)] leading-[1.45]">
                      {front.summary}
                    </p>
                    <p className="mt-4 max-w-[40rem] text-[clamp(0.95rem,1vw,1.1rem)] leading-[1.45] text-white/85">
                      {front.credentials}
                    </p>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(front.id)}
                      className="type-btn mt-5 cursor-pointer font-medium text-primary-light underline-offset-4 hover:underline"
                    >
                      {isOpen ? "– Ver menos" : "+ Ver mais"}
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      className={`grid motion-reduce:transition-none transition-[grid-template-rows] duration-500 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <FounderDetails details={front.details} complement={front.complement} />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  data-front-rule
                  aria-hidden="true"
                  className="mt-8 h-px origin-left bg-primary-light/80"
                />
              </li>
            );
          })}
        </ol>
        </div>
      </div>
    </section>
  );
}

function FounderDetails({
  details,
  complement,
}: {
  details: FounderNote[];
  complement?: { label: string; items: FounderNote[] };
}) {
  return (
    <div className="max-w-[40rem] pt-5 text-[clamp(0.95rem,1vw,1.1rem)] leading-[1.5] text-white/88">
      <ul className="space-y-4">
        {details.map((note) => (
          <li key={`${note.lead ?? ""}-${note.text}`}>
            {note.lead ? <span className="font-medium text-white">{note.lead}. </span> : null}
            {note.text}
          </li>
        ))}
      </ul>
      {complement ? (
        <div className="mt-6">
          <p className="font-medium tracking-[0.08em] text-primary-light uppercase">
            {complement.label}
          </p>
          <ul className="mt-3 space-y-3">
            {complement.items.map((note) => (
              <li key={`${note.lead ?? ""}-${note.text}`}>
                {note.lead ? <span className="font-medium text-white">{note.lead}. </span> : null}
                {note.text}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
