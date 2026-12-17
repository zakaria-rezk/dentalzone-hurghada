"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { reviews } from "@/lib/data";
import { reviewsSection, site } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

export default function Reviews({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0);
  const [showTrans, setShowTrans] = useState(false);
  const r = reviews[i];

  const go = (dir: number) => {
    setShowTrans(false);
    setI((v) => (v + dir + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="relative overflow-hidden bg-porcelain-2/70 py-20 lg:py-28">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(90% 90% at 20% 0%, #ffffff 0%, #f3ede3 60%, #f3ede3 100%)" }}
      />
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-navy-900/45">{t(reviewsSection.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 type-h2 text-navy-900">
              {t(reviewsSection.title, lang)}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal className="type-body !text-navy-900/55">
              {t(reviewsSection.intro, lang)}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="relative min-h-[19rem] sm:min-h-[16rem]">
              <Quote className="h-8 w-8 text-ember-500/60" />
              <blockquote
                key={r.id}
                className="mt-5 max-w-[38rem] text-[clamp(1rem,1.6vw,1.3rem)] font-medium leading-[1.7] text-navy-900/90"
                dir={r.quote.lang === "ar" ? "rtl" : "ltr"}
              >
                {r.quote.lang === "ar" ? r.translation.ar : r.quote.text}
              </blockquote>

              {r.quote.lang !== "ar" && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setShowTrans((v) => !v)}
                    className="text-[11.5px] font-medium text-ember-400 underline decoration-ember-500/40 underline-offset-4 hover:text-ember-300"
                  >
                    {showTrans ? t(reviewsSection.hideTranslation, lang) : t(reviewsSection.seeTranslation, lang)}
                  </button>
                  {showTrans && (
                    <p className="mt-3 max-w-[36rem] text-[13px] leading-relaxed text-navy-900/55">
                      {t(r.translation, lang)}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5">
                <div className="flex items-center gap-1">
                  {Array.from({ length: r.rating }).map((_, k) => (
                    <Star key={k} className="h-3.5 w-3.5 fill-ember-500 text-ember-500" />
                  ))}
                  <span className="ms-1.5 tabular text-[12px] font-semibold text-navy-900/80">
                    {r.rating.toFixed(1)}
                  </span>
                </div>
                <span className="text-[13px] font-semibold text-navy-900">{r.name}</span>
                <span className="text-[11.5px] text-navy-900/40">{t(r.origin, lang)}</span>
                <span className="rounded-full border border-navy-900/15 px-2.5 py-1 text-[10px] text-navy-900/55">
                  {t(r.date, lang)}
                </span>
              </div>
              <div className="mt-2 text-[11px] text-navy-900/35">
                {t(r.treatment, lang)} — {t(reviewsSection.source, lang)}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={lang === "ar" ? "السابق" : "Previous"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition-colors hover:border-ember-500"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={lang === "ar" ? "التالي" : "Next"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition-colors hover:border-ember-500"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="ms-2 flex gap-1.5">
                {reviews.map((_, k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setI(k);
                      setShowTrans(false);
                    }}
                    aria-label={`${k + 1}`}
                    className={`h-1 rounded-full transition-all ${
                      k === i ? "w-7 bg-ember-500" : "w-3 bg-navy-900/15 hover:bg-navy-900/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-px overflow-hidden rounded-[2px] bg-line">
              {reviews.map((rev, k) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => {
                    setI(k);
                    setShowTrans(false);
                  }}
                  className={`flex items-center justify-between gap-4 px-4 py-3.5 text-start transition-colors ${
                    k === i ? "bg-white" : "bg-white/50 hover:bg-white/80"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate text-[12.5px] font-semibold text-navy-900/90">{rev.name}</div>
                    <div className="truncate text-[11px] text-navy-900/40">{t(rev.treatment, lang)}</div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 text-[11px] text-navy-900/55">
                    <Star className="h-3 w-3 fill-ember-500 text-ember-500" />
                    {rev.rating.toFixed(1)}
                  </div>
                </button>
              ))}
            </div>
            <a
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[12px] font-medium text-ember-600 hover:text-ember-500"
            >
              {t(reviewsSection.share, lang)}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
