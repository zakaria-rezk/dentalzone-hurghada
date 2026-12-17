"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveHorizontal } from "lucide-react";
import { cases } from "@/lib/data";
import { casesSection } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

const N = cases.length;

export default function Cases({ lang }: { lang: Lang }) {
  const wrap = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    setPinned(true);
    gsap.registerPlugin(ScrollTrigger);

    const paint = (split: number) => {
      if (afterRef.current) afterRef.current.style.clipPath = `inset(0 ${100 - split}% 0 0)`;
      if (handleRef.current) handleRef.current.style.left = `${split}%`;
    };
    paint(46);

    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = Math.min(0.9999, self.progress) * N;
        const i = Math.max(0, Math.min(N - 1, Math.floor(p)));
        const local = p - i;
        const split = 6 + Math.min(1, local / 0.82) * 88;
        paint(split);
        if (i !== indexRef.current) {
          indexRef.current = i;
          setIndex(i);
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  useEffect(() => {
    infoRefs.current.forEach((el, i) => {
      if (!el) return;
      const on = i === index;
      el.style.transition = "opacity .5s ease, transform .5s cubic-bezier(.16,1,.3,1)";
      el.style.opacity = on ? "1" : "0";
      el.style.transform = on ? "none" : "translateY(10px)";
      el.style.pointerEvents = on ? "auto" : "none";
    });
  }, [index]);

  const current = cases[index];

  return (
    <section id="cases" className="relative bg-sand/60">
      <div ref={wrap} className={pinned ? "" : "hidden"} style={pinned ? { height: `${N * 64}svh` } : undefined}>
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-24 pt-14 sm:py-16">
          <div className="shell w-full">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
                  <span className="type-eyebrow text-navy-900/45">{t(casesSection.eyebrow, lang)}</span>
                </div>
                <h2 className="mt-2 type-h2 text-navy-900">{t(casesSection.title, lang)}</h2>
              </div>
              <div className="hidden shrink-0 items-baseline gap-1 text-navy-900/40 sm:flex" dir="ltr">
                <span className="type-h3 tabular-nums text-navy-900">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[12px]">/ {String(N).padStart(2, "0")}</span>
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
              {/* comparison viewer: the after layer opens itself as you scroll */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-navy-950 lg:aspect-[16/11]">
                <Image
                  src={current.before}
                  alt={`${t(casesSection.before, lang)} — ${t(current.title, lang)}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                  priority={index === 0}
                />
                <div ref={afterRef} className="absolute inset-0 will-change-[clip-path]">
                  <Image
                    src={current.after}
                    alt={`${t(casesSection.after, lang)} — ${t(current.title, lang)}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div ref={handleRef} className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white/85" style={{ left: "46%" }}>
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-lg">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-navy-900/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90">
                  {t(casesSection.after, lang)}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-navy-900/70">
                  {t(casesSection.before, lang)}
                </span>
              </div>

              {/* case copy */}
              <div className="relative min-h-[168px] lg:min-h-[220px]">
                {cases.map((c, i) => (
                  <div key={c.id} ref={(el) => { infoRefs.current[i] = el; }} className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ember-600">{t(c.tag, lang)}</div>
                    <h3 className="mt-2 type-h3 text-navy-900">{t(c.title, lang)}</h3>
                    <p className="mt-2.5 max-w-[34rem] text-[13px] leading-relaxed text-navy-900/60 sm:text-[13.5px]">{t(c.desc, lang)}</p>
                    <div className="mt-4 flex items-center gap-2 text-[11px] text-navy-900/40">
                      <MoveHorizontal className="h-3.5 w-3.5" />
                      {t(casesSection.drag, lang)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* progress ticks */}
            <div className="mt-4 flex items-center gap-1.5 sm:mt-6" aria-hidden>
              {cases.map((c, i) => (
                <span key={c.id} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= index ? "bg-ember-500" : "bg-navy-900/12"}`} />
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] leading-snug text-navy-900/35 sm:mt-4 sm:text-[11px]">
              <span className="max-w-[46rem] leading-relaxed">{t(casesSection.disclaimer, lang)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* reduced motion / no-JS fallback: the same cases, statically split */}
      <div className={pinned ? "hidden" : "block"}>
        <div className="shell py-16">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            <span className="type-eyebrow text-navy-900/45">{t(casesSection.eyebrow, lang)}</span>
          </div>
          <h2 className="mt-2 type-h2 text-navy-900">{t(casesSection.title, lang)}</h2>
          <div className="mt-8 space-y-10">
            {cases.map((c) => (
              <div key={c.id}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-navy-950">
                  <Image src={c.before} alt={t(c.title, lang)} fill sizes="100vw" className="object-cover" />
                  <div className="absolute inset-0" style={{ clipPath: "inset(0 50% 0 0)" }}>
                    <Image src={c.after} alt={t(c.title, lang)} fill sizes="100vw" className="object-cover" />
                  </div>
                </div>
                <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ember-600">{t(c.tag, lang)}</div>
                <h3 className="mt-1.5 type-h3 text-navy-900">{t(c.title, lang)}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-navy-900/60">{t(c.desc, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
