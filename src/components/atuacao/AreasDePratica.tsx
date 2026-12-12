"use client";

import { useRef } from "react";
import { Lines } from "@/components/ui/Lines";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { PracticeDiscipline } from "@/lib/types";

interface AreasDePraticaProps {
  areas: PracticeDiscipline[];
}

/** Numbered practice areas with the topic chips from the internal layout. */
export function AreasDePratica({ areas }: AreasDePraticaProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id="areas-de-pratica"
      ref={sectionRef}
      aria-labelledby="areas-de-pratica-title"
      className="bg-background-offwhite px-gutter pt-[clamp(4rem,7.2vw,8.6rem)] pb-[clamp(4.5rem,8vw,9.5rem)]"
    >
      <SectionHeader label="Áreas de prática" />

      <ol className="mt-[clamp(3rem,5.4vw,6.5rem)]">
        {areas.map((area) => (
          <li
            key={area.id}
            data-reveal
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-[clamp(0.75rem,1.6vw,1.75rem)] gap-y-6 border-t border-primary-dark/30 py-[clamp(1.75rem,2.6vw,3.15rem)] first:border-t-0 first:pt-0 lg:grid-cols-[2.5rem_minmax(13rem,22rem)_minmax(0,1fr)] lg:gap-x-[clamp(1.5rem,3vw,4.5rem)]"
          >
            <span className="type-btn pt-[0.4em] font-medium text-primary-dark tabular-nums">
              {area.number}
            </span>
            <h3
              id={`area-${area.id}`}
              className="text-[clamp(1.35rem,1.55vw,1.875rem)] leading-[1.15] font-bold text-primary-dark"
            >
              <Lines lines={area.titleLines} />
            </h3>
            <ul
              aria-labelledby={`area-${area.id}`}
              className="col-span-2 flex max-w-[42rem] flex-wrap content-start gap-3 lg:col-span-1 lg:col-start-3 lg:justify-self-end"
            >
              {area.topics.map((topic) => (
                <li
                  key={topic}
                  className="type-card-body border border-text-dark/20 px-[clamp(0.85rem,1vw,1.15rem)] py-[0.55rem]"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
