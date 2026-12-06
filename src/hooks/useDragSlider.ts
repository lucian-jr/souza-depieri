"use client";

import { useRef, useState } from "react";
import { gsap, Draggable, useGSAP } from "@/lib/gsap";

interface SliderControls {
  prev: () => void;
  next: () => void;
}

interface SliderState {
  canPrev: boolean;
  canNext: boolean;
}

interface UseDragSliderOptions {
  /**
   * Loops the track: after the last slide, next returns to the first (and prev
   * from the first reveals the last) without a dead end.
   *
   * The track must render each slide twice. Mark the second copy with
   * `data-loop-clone`, `aria-hidden` and `inert`, and mount it only while
   * `loopActive` is true — one extra set, and only when the viewport actually
   * overflows.
   */
  loop?: boolean;
  /** Rebuilds the slider when the number of real slides changes. */
  itemCount?: number;
}

/**
 * Horizontal draggable / clickable slider built on GSAP Draggable.
 *
 * Markup contract:
 * ```tsx
 * <div ref={viewportRef} className="overflow-hidden">
 *   <div ref={trackRef} className="relative flex w-max">
 *     <article />…
 *     {loopActive && <article data-loop-clone aria-hidden inert />}
 *   </div>
 * </div>
 * ```
 *
 * - Drag (mouse / touch) snaps to the closest slide.
 * - `prev` / `next` animate to the previous / next slide.
 * - With `loop`, both directions stay available and the track wraps on a
 *   cloned set, then rests back on the real slides (same pixels, no rewind).
 * - Recomputes bounds when the viewport or the track change size.
 * - Cleaned up by `useGSAP` (Strict Mode safe).
 */
export function useDragSlider<TTrack extends HTMLElement = HTMLDivElement>(
  options?: UseDragSliderOptions,
) {
  const loop = options?.loop ?? false;
  const itemCount = options?.itemCount ?? 0;

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<TTrack>(null);
  const controls = useRef<SliderControls>({ prev: () => {}, next: () => {} });
  const [state, setState] = useState<SliderState>({ canPrev: false, canNext: false });
  // Clones start mounted when a loop was requested, so the first measurement
  // can see them. They unmount if the slides already fit the viewport.
  const [loopActive, setLoopActive] = useState(loop);

  useGSAP(
    () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      const originals = () =>
        Array.from(track.children).filter(
          (child) => !(child as HTMLElement).hasAttribute("data-loop-clone"),
        ) as HTMLElement[];

      const padLeft = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;

      /** Width of the real slides, ignoring the cloned set. */
      const originalsWidth = () => {
        const slides = originals();
        if (!slides.length) return 0;
        const last = slides[slides.length - 1];
        const padRight = parseFloat(getComputedStyle(track).paddingRight) || 0;
        return last.offsetLeft + last.offsetWidth + padRight;
      };

      /**
       * Distance between a slide and its clone. Translating by this amount
       * lands on the identical frame, which is what makes the wrap invisible.
       */
      const cycleWidth = () => {
        const first = originals()[0];
        const clone = track.querySelector<HTMLElement>(":scope > [data-loop-clone]");
        if (!first || !clone) return 0;
        return clone.offsetLeft - first.offsetLeft;
      };

      const slidesOverflow = () => originalsWidth() > viewport.clientWidth + 2;

      const shouldLoop = () =>
        loop && originals().length > 1 && viewport.clientWidth > 0 && slidesOverflow();

      if (viewport.clientWidth > 0 && shouldLoop() !== loopActive) {
        setLoopActive(shouldLoop());
        return;
      }

      const looping = loop && loopActive && cycleWidth() > 1;

      /** Smallest (most negative) x the track may reach. 0 when everything fits. */
      const getMinX = () => Math.min(0, viewport.clientWidth - track.offsetWidth);
      const clampX = (x: number) => gsap.utils.clamp(getMinX(), 0, x);
      const currentX = () => Number(gsap.getProperty(track, "x")) || 0;

      /** x positions (descending, ≤ 0) that align each real slide with the left edge. */
      const slidePoints = () => {
        const pad = padLeft();
        const points = originals().map((child) => Math.round(-(child.offsetLeft - pad)));
        return Array.from(new Set(points)).sort((a, b) => b - a);
      };

      const boundedPoints = () => {
        const points = slidePoints();
        points.push(Math.round(getMinX()));
        return Array.from(new Set(points)).sort((a, b) => b - a);
      };

      /** Maps the seam (-cycle), which shows the cloned first slide, back to 0. */
      const normalizeX = (x: number, cycle: number) => {
        if (cycle <= 1) return x;
        const wrapped = gsap.utils.wrap(-cycle, 0, x);
        return Math.abs(wrapped + cycle) < 1 ? 0 : wrapped;
      };

      const nearestPoint = (x: number, cycle: number) => {
        const points = slidePoints();
        let best = points[0] ?? 0;
        let bestDist = Infinity;
        for (const point of points) {
          const candidates = cycle > 1 ? [point - cycle, point, point + cycle] : [point];
          for (const candidate of candidates) {
            const dist = Math.abs(candidate - x);
            if (dist < bestDist) {
              bestDist = dist;
              best = candidate;
            }
          }
        }
        return best;
      };

      const syncState = () => {
        const next: SliderState = looping
          ? {
              canPrev: slidePoints().length > 1,
              canNext: slidePoints().length > 1,
            }
          : { canPrev: currentX() < -2, canNext: currentX() > getMinX() + 2 };
        setState((prev) =>
          prev.canPrev === next.canPrev && prev.canNext === next.canNext ? prev : next,
        );
      };

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      /** True while a drag gesture (and the click that trails it) is in progress. */
      let isDragging = false;
      let prevPointerX = 0;
      let pointerDelta = 0;

      const [draggable] = Draggable.create(track, {
        type: "x",
        bounds: looping ? undefined : { minX: getMinX(), maxX: 0 },
        edgeResistance: looping ? 0 : 0.85,
        cursor: "grab",
        activeCursor: "grabbing",
        minimumMovement: 6,
        zIndexBoost: false,
        dragClickables: true,
        allowNativeTouchScrolling: true,
        liveSnap: looping
          ? {
              x: (value: number) => {
                const cycle = cycleWidth();
                return cycle > 1 ? gsap.utils.wrap(-cycle, 0, value) : value;
              },
            }
          : undefined,
        onPress(this: Draggable) {
          prevPointerX = this.pointerX;
          pointerDelta = 0;
        },
        onDrag(this: Draggable) {
          pointerDelta = this.pointerX - prevPointerX;
          prevPointerX = this.pointerX;
          if (!looping) syncState();
        },
        onDragStart: () => {
          isDragging = true;
        },
        onDragEnd(this: Draggable) {
          if (looping) {
            const cycle = cycleWidth();
            // Bias with the pointer, not the element's delta: wrapping the
            // track by a full cycle would otherwise look like a huge jump.
            goTo(nearestPoint(this.x + pointerDelta * 8, cycle));
            return;
          }
          const projected = clampX(this.x + this.deltaX * 10);
          goTo(gsap.utils.snap(boundedPoints(), projected));
        },
        onRelease: () => {
          window.setTimeout(() => {
            isDragging = false;
          }, 0);
        },
      });

      const blockClickAfterDrag = (event: MouseEvent) => {
        if (isDragging) {
          event.preventDefault();
          event.stopPropagation();
        }
      };
      track.addEventListener("click", blockClickAfterDrag, true);

      function goTo(x: number) {
        const cycle = cycleWidth();
        gsap.to(track, {
          x: looping ? x : clampX(x),
          duration: reduceMotion ? 0 : 0.7,
          ease: "power3.out",
          overwrite: true,
          onUpdate: () => {
            if (!looping) syncState();
          },
          onComplete: () => {
            if (looping) {
              const landed = currentX();
              const resting = normalizeX(landed, cycle);
              if (Math.abs(resting - landed) > 0.5) {
                gsap.set(track, { x: resting });
              }
            }
            draggable.update();
            syncState();
          },
        });
      }

      function step(direction: 1 | -1) {
        const points = slidePoints();
        const cycle = cycleWidth();
        if (points.length < 2 || cycle <= 1) return;

        const x = normalizeX(currentX(), cycle);
        let index = 0;
        let best = Infinity;
        points.forEach((point, pointIndex) => {
          const dist = Math.abs(point - x);
          if (dist < best) {
            best = dist;
            index = pointIndex;
          }
        });

        if (direction > 0) {
          goTo(index < points.length - 1 ? points[index + 1] : -cycle);
          return;
        }

        if (index > 0) {
          goTo(points[index - 1]);
          return;
        }

        // The frame at -cycle is the first slide. Shift there invisibly,
        // then move one card toward the last real slide.
        gsap.killTweensOf(track);
        gsap.set(track, { x: -cycle });
        draggable.update();
        goTo(points[points.length - 1]);
      }

      controls.current = looping
        ? { next: () => step(1), prev: () => step(-1) }
        : {
            next: () => {
              const x = currentX();
              const target = boundedPoints().find((point) => point < x - 2);
              goTo(target ?? getMinX());
            },
            prev: () => {
              const x = currentX();
              const target = boundedPoints()
                .filter((point) => point > x + 2)
                .pop();
              goTo(target ?? 0);
            },
          };

      const refresh = () => {
        if (viewport.clientWidth === 0) return;

        const enableLoop = shouldLoop();
        if (enableLoop !== loopActive) {
          setLoopActive(enableLoop);
          return;
        }

        if (!looping) {
          const minX = getMinX();
          draggable.applyBounds({ minX, maxX: 0 });
          if (currentX() < minX) {
            gsap.set(track, { x: minX });
            draggable.update();
          }
          if (minX >= -2) {
            draggable.disable();
          } else if (!draggable.enabled()) {
            draggable.enable();
          }
        }

        syncState();
      };

      refresh();
      const observer = new ResizeObserver(refresh);
      observer.observe(viewport);
      observer.observe(track);

      return () => {
        observer.disconnect();
        track.removeEventListener("click", blockClickAfterDrag, true);
        draggable.kill();
        gsap.killTweensOf(track);
        gsap.set(track, { clearProps: "transform" });
      };
    },
    { scope: viewportRef, dependencies: [loop, loopActive, itemCount] },
  );

  return {
    viewportRef,
    trackRef,
    prev: () => controls.current.prev(),
    next: () => controls.current.next(),
    canPrev: state.canPrev,
    canNext: state.canNext,
    loopActive,
  };
}
