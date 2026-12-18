"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { servicesSection } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

type Props = { lang: Lang; base: string };

const DETAILS: Record<string, string> = {
  ar: "تفاصيل الخدمة",
  en: "Service details",
  ru: "Подробнее",
  de: "Zur Behandlung",
};

const HINT: Record<string, string> = {
  ar: "اسحب لاستكشاف الخدمات",
  en: "Swipe to explore",
  ru: "Смахивайте",
  de: "Wischen",
};

const last = services.length - 1;

export default function ServicesRun({ lang, base }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const el = scroller.current;
    const row = el?.firstElementChild as HTMLElement | null;
    const card = row?.firstElementChild as HTMLElement | null;
    if (!el || !row || !card) return null;
    const gap = parseFloat(getComputedStyle(row).columnGap || "0") || 0;
    return { el, step: card.offsetWidth + gap };
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const sync = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const m = measure();
        if (!m) return;
        const idx = Math.max(0, Math.min(last, Math.round(Math.abs(m.el.scrollLeft) / m.step)));
        setActive((a) => (a === idx ? a : idx));
      });
    };
    el.scrollLeft = 0;
    el.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      el.removeEventListener("scroll", sync);
      cancelAnimationFrame(raf);
    };
  }, [measure]);

  const goTo = useCallback(
    (i: number) => {
      const m = measure();
      if (!m) return;
      m.el.scrollTo({ left: m.step * i, behavior: "smooth" });
    },
    [measure],
  );

  return (
    <section id="services" className="relative bg-porcelain pb-24 pt-16 sm:pt-20 lg:pb-24 lg:pt-24">
      <div className="shell flex items-end justify-between gap-4 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            <span className="type-eyebrow text-ink/45">{t(servicesSection.eyebrow, lang)}</span>
          </div>
          <h2 className="mt-2 type-h2 text-ink">{t(servicesSection.title, lang)}</h2>
        </div>
        <div className="hidden shrink-0 items-baseline gap-1.5 text-[12px] tabular-nums sm:flex" dir="ltr">
          <span className="text-ink">{String(active + 1).padStart(2, "0")}</span>
          <span className="text-ink/35">/ {String(services.length).padStart(2, "0")}</span>
        </div>
      </div>

      <div className="relative">
      <div
        ref={scroller}
        dir="ltr"
        className="relative snap-x snap-mandatory scroll-pl-5 overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max gap-4 px-5 pb-1 sm:gap-6 sm:px-8">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`${base}/services/${s.slug}`}
              dir={lang === "ar" ? "rtl" : "ltr"}
              className={`group relative flex h-[54svh] max-h-[420px] w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-sm border transition-all duration-700 ease-out sm:w-[38vw] lg:w-[27vw] ${
                i === active
                  ? "scale-100 border-navy-900/25 bg-sand opacity-100 shadow-[0_24px_60px_-40px_rgba(3,38,78,0.5)]"
                  : "scale-[0.965] border-line/60 bg-sand/40 opacity-60"
              }`}
            >
              <div className="relative h-[52%] w-full overflow-hidden">
                <Image
                  src={s.image}
                  alt={t(s.title, lang)}
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 78vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 end-3 rounded-full bg-navy-900/75 px-2 py-0.5 text-[10px] font-semibold text-white/90" dir="ltr">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4" dir={lang === "ar" ? "rtl" : "ltr"}>
                <h3 className="type-h3 text-ink">{t(s.title, lang)}</h3>
                <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-relaxed text-ink/55">{t(s.short, lang)}</p>
                <div className="mt-auto flex items-center justify-between border-t border-navy-900/10 pt-3 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ember-600">
                    {DETAILS[lang]}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-porcelain to-transparent sm:w-24" />

      <div className="shell mt-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
        <div className="flex w-full flex-1 items-center gap-1" role="tablist" aria-label={t(servicesSection.title, lang)}>
          {services.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={t(s.title, lang)}
              onClick={() => goTo(i)}
              className="group flex flex-1 items-center py-2.5"
            >
              <span
                className={`h-[3px] w-full rounded-full transition-colors duration-500 ${
                  i <= active ? "bg-ember-500" : "bg-navy-900/12 group-hover:bg-navy-900/25"
                }`}
              />
            </button>
          ))}
        </div>
        <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] text-ink/35">
          {HINT[lang]}
        </span>
      </div>
    </section>
  );
}
