"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { gallery } from "@/lib/data";
import { gallerySection } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

export default function Gallery({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? null : (i + 1) % gallery.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="gallery" className="border-t border-line/60 bg-porcelain py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-navy-800/50">{t(gallerySection.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 type-h2 text-navy-900">{t(gallerySection.title, lang)}</h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal className="type-body">{t(gallerySection.intro, lang)}</p>
            <div data-reveal className="mt-3 text-[11px] font-medium uppercase tracking-wider text-ember-600">
              {t(gallerySection.count, lang)}
            </div>
          </div>
        </div>

        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[180px] md:grid-cols-4 lg:auto-rows-[200px]">
          {gallery.map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setOpen(i)}
              data-reveal
              data-delay={Math.min(i, 6) * 0.04}
              className={`group relative overflow-hidden rounded-[2px] bg-navy-900/5 ${
                i === 0 ? "col-span-2 row-span-2" : i === 3 ? "md:col-span-2" : ""
              }`}
              aria-label={g.alt}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-navy-950/0 transition-colors duration-500 group-hover:bg-navy-950/20" />
              <span className="absolute bottom-2 end-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-navy-900 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 className="h-3 w-3" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[110] flex flex-col bg-navy-950/96 backdrop-blur-md" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between p-4 sm:p-6">
            <span className="text-[11px] text-white/50">
              {open + 1} / {gallery.length}
            </span>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label={lang === "ar" ? "إغلاق" : "Close"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center px-4 pb-8" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-full max-h-[76vh] w-full max-w-4xl">
              <Image
                src={gallery[open].src}
                alt={gallery[open].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 pb-6" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setOpen((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length))}
              aria-label={lang === "ar" ? "السابق" : "Previous"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-white/60"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <p className="max-w-md text-center text-[11.5px] text-white/50">{gallery[open].alt}</p>
            <button
              type="button"
              onClick={() => setOpen((i) => (i === null ? null : (i + 1) % gallery.length))}
              aria-label={lang === "ar" ? "التالي" : "Next"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-white/60"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
