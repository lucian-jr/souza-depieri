"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  PUBLICATION_PAGE_SIZE,
  inteligenciaPosts,
  publicationFilters,
  type InteligenciaPost,
  type PublicationFilter,
} from "@/lib/data/inteligenciaPosts";

/** Filter tabs and the publication grid. Nine cards at a time. */
export function Publicacoes() {
  const [filter, setFilter] = useState<PublicationFilter>("todos");
  const [visibleCount, setVisibleCount] = useState(PUBLICATION_PAGE_SIZE);

  const filtered = useMemo(
    () =>
      filter === "todos"
        ? inteligenciaPosts
        : inteligenciaPosts.filter((post) => post.kind === filter),
    [filter],
  );
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const selectFilter = (next: PublicationFilter) => {
    setFilter(next);
    setVisibleCount(PUBLICATION_PAGE_SIZE);
  };

  return (
    <section
      id="publicacoes"
      aria-labelledby="publicacoes-title"
      className="bg-background-offwhite px-gutter py-[clamp(3.5rem,6vw,6.5rem)]"
    >
      <h2 id="publicacoes-title" className="sr-only">
        Publicações
      </h2>

      <div className="border-b border-text-dark/20">
        <div role="tablist" aria-label="Filtrar publicações" className="-mb-px flex flex-wrap gap-x-[clamp(1.25rem,2.4vw,2.75rem)] gap-y-2">
          {publicationFilters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`filtro-${item.id}`}
                aria-selected={selected}
                aria-controls="publicacoes-painel"
                onClick={() => selectFilter(item.id)}
                className={`type-btn relative pb-4 font-medium tracking-[0.12em] uppercase ${
                  selected ? "text-text-dark" : "text-text-dark/55 hover:text-text-dark"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[3px] origin-left bg-primary-dark transition-transform duration-300 ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="publicacoes-painel"
        role="tabpanel"
        aria-labelledby={`filtro-${filter}`}
        className="mt-[clamp(2rem,3.5vw,3.5rem)]"
      >
        {visible.length === 0 ? (
          <p className="type-lead">Nenhuma publicação nesta categoria.</p>
        ) : (
          <ul className="grid gap-x-[clamp(1.25rem,2vw,2.5rem)] gap-y-[clamp(2rem,3vw,3.5rem)] sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => (
              <li key={post.id}>
                <PublicationCard post={post} />
              </li>
            ))}
          </ul>
        )}

        {hasMore ? (
          <div className="mt-[clamp(2.5rem,4vw,4rem)] flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PUBLICATION_PAGE_SIZE)}
              className="type-btn inline-flex h-[clamp(3.25rem,3.18vw,3.8rem)] cursor-pointer items-center justify-center bg-primary-dark px-[clamp(1.5rem,1.67vw,2rem)] font-bold text-white transition-colors duration-300 hover:bg-text-dark"
            >
              Ver mais publicações
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function PublicationCard({ post }: { post: InteligenciaPost }) {
  return (
    <article className="group relative h-full bg-gray transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_24px_40px_-24px_rgba(36,34,35,0.45)]">
      <div className="relative overflow-hidden">
        <Image
          src={post.image}
          alt=""
          width={1672}
          height={941}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <span className="type-btn absolute top-0 left-0 flex h-[clamp(2.5rem,3.2vw,3.75rem)] items-center bg-text-dark px-[clamp(1rem,1.4vw,1.6rem)] font-bold text-white">
          {post.badge}
        </span>
      </div>

      <div className="px-[clamp(1.25rem,1.56vw,1.875rem)] pt-[clamp(1.25rem,1.8vw,2.1rem)] pb-[clamp(1.25rem,1.65vw,2rem)]">
        <p className="type-btn font-bold">{post.theme}</p>
        <h3 className="mt-[clamp(0.75rem,1.1vw,1.25rem)] text-[clamp(1.125rem,1.25vw,1.45rem)] leading-[1.25] font-normal">
          {post.title}
        </h3>
        <p className="type-card-body mt-[clamp(0.7rem,1vw,1.15rem)]">
          {post.publisher}
          <span aria-hidden="true"> · </span>
          {post.date}
        </p>
        {post.url ? (
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ler artigo “${post.title}” (abre em uma nova aba)`}
            className="type-btn mt-[clamp(0.9rem,1.35vw,1.65rem)] inline-flex items-center gap-1.5 font-bold text-primary-dark after:absolute after:inset-0 after:content-['']"
          >
            Ler artigo
            <ArrowRight
              className="size-[1em] transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </a>
        ) : (
          <p className="type-btn mt-[clamp(0.9rem,1.35vw,1.65rem)] inline-flex items-center gap-1.5 font-bold text-primary-dark">
            Ler artigo
            <ArrowRight className="size-[1em]" strokeWidth={2.2} aria-hidden="true" />
          </p>
        )}
      </div>
    </article>
  );
}
