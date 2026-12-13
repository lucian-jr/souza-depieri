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
 * The photograph is the original, fade included. On large screens it stays
 * framed at the full viewport height and sticks while the list scrolls,
 * releasing when it reaches the bottom of the section.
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
      className="relative bg-[#140e16] px-gutter py-[clamp(4.5rem,7.5vw,8.5rem)] text-white"
    >
      <div className="relative -mx-[max(var(--gutter),calc((100vw-1620px)/2))] h-dvh w-screen lg:pointer-events-none lg:absolute lg:inset-0 lg:mx-0 lg:h-auto lg:w-auto">
        <div className="relative h-dvh lg:sticky lg:top-0 lg:h-dvh">
          <Image
            src="/refs/images/escritorio/fundador.jpg"
            alt="Matheus de Souza Depieri sentado em um sofá"
              fill
              quality={90}
              sizes="100vw"
              className="object-cover object-[left_62%]"
          />
        </div>
      </div>

      <div className="relative z-10 grid gap-x-[clamp(2rem,4vw,5rem)] gap-y-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
        <div className="self-start lg:col-start-1 lg:row-start-1">
          <SectionHeader label="Fundador" />
        </div>

        <h2
          id="fundador-title"
          data-reveal
          className="type-h2 self-start lg:col-start-2 lg:row-start-1"
        >
          Matheus de Souza Depieri
        </h2>

        <ol ref={listRef} className="min-w-0 self-start lg:col-start-2 lg:row-start-2">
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
