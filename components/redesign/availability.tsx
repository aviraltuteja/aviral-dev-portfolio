"use client";

import { useEffect, useId, useRef, useState } from "react";
import { BookOpen, Film, Music2 } from "lucide-react";
import { currently } from "@/lib/portfolio-data";

const icons = { listening: Music2, reading: BookOpen, watching: Film };

export default function Availability(): React.ReactElement {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardId = useId();

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          event.stopPropagation();
        }
      }}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={cardId}
        onClick={() => setOpen((value) => !value)}
        className="flex cursor-pointer items-center gap-2 py-2 text-xs uppercase tracking-[0.18em] text-sage/70 transition-colors hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta">
        <span className="size-2 rounded-full bg-success" aria-hidden="true" />
        Available
      </button>

      <div
        id={cardId}
        hidden={!open}
        className="absolute right-0 top-full z-10 w-72 max-w-[calc(100vw-3rem)] pt-3">
        <section
          aria-label="Currently listening, reading, and watching"
          className="rounded-sm border-2 border-sage bg-paper p-5 text-sage shadow-[6px_6px_0_0_var(--color-apricot)]">
          <dl className="divide-y divide-sage/20">
            {currently.map((item) => {
              const Icon = icons[item.kind];
              return (
                <div key={item.kind} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                  <Icon className="mt-0.5 size-4 shrink-0 text-terracotta" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-sage/70">
                      {item.label}
                    </dt>
                    <dd className="mt-1 break-words text-sm leading-relaxed">
                      {item.title || "Yet to be added"}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </section>
      </div>
    </div>
  );
}
