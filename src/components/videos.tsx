"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Play, Volume2 } from "lucide-react";
import { videos } from "@/lib/data";
import { videosSection } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

export default function Videos({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState("all");
  const [current, setCurrent] = useState(videos[0].id);
  const [playing, setPlaying] = useState(false);

  const list = useMemo(
    () => (cat === "all" ? videos : videos.filter((v) => v.category === cat)),
    [cat],
  );
  const active = videos.find((v) => v.id === current) ?? videos[0];

  return (
    <section id="videos" className="relative overflow-hidden bg-porcelain py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-ink/50">{t(videosSection.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 max-w-[38rem] type-h2 text-ink">
              {t(videosSection.title, lang)}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal className="type-body">
              {t(videosSection.intro, lang)}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {Object.keys(videosSection.filters).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCat(key)}
              className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                cat === key
                  ? "border-navy-800 bg-navy-800 text-white"
                  : "border-navy-800/15 text-ink/70 hover:border-navy-800/40 hover:text-ink"
              }`}
            >
              {t(videosSection.filters[key], lang)}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2px] bg-navy-950">
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/11]">
                {playing ? (
                  <video
                    key={active.id}
                    src={active.src}
                    poster={active.poster}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full bg-black object-contain"
                  />
                ) : (
                  <>
                    <Image
                      src={active.poster}
                      alt={t(active.title, lang)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      aria-label={t(videosSection.watch, lang)}
                      className="group absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-surface/90 text-ink shadow-xl transition-transform duration-500 group-hover:scale-110">
                        <Play className="ms-0.5 h-6 w-6 fill-current" />
                      </span>
                    </button>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-porcelain/95 p-4 backdrop-blur-sm sm:bg-transparent sm:p-6 sm:backdrop-blur-none">
                      <span className="rounded-full bg-ember-500/90 px-2.5 py-1 text-[10px] font-medium text-white">
                        {t(active.badge, lang)}
                      </span>
                      <h3 className="mt-3 max-w-[32rem] text-[14.5px] font-semibold leading-snug text-ink sm:text-[17px] sm:text-white">
                        {t(active.title, lang)}
                      </h3>
                      <p className="mt-2 max-w-[34rem] text-[12px] leading-relaxed text-ink/60 sm:text-white/65">
                        {t(active.desc, lang)}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] text-ink/45">
              <span className="inline-flex items-center gap-1.5">
                <Volume2 className="h-3.5 w-3.5" />
                {t(active.doctor, lang)}
              </span>
              <span>{t(videosSection.postLabel, lang)}: {t(active.post, lang)}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-3">
              {list.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setCurrent(v.id);
                    setPlaying(false);
                  }}
                  data-reveal
                  data-delay={i * 0.05}
                  className={`group flex items-center gap-3 rounded-[2px] border p-2.5 text-start transition-colors ${
                    v.id === active.id
                      ? "border-ember-500/50 bg-surface"
                      : "border-navy-800/10 bg-surface/40 hover:border-navy-800/25 hover:bg-surface/70"
                  }`}
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-[2px] bg-navy-900/10">
                    <Image
                      src={v.poster}
                      alt={t(v.title, lang)}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-navy-950/25">
                      <Play className="h-4 w-4 fill-white text-white" />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-ember-600">
                      {t(v.badge, lang)}
                    </span>
                    <div className="mt-1 line-clamp-2 text-[12.5px] font-semibold leading-snug text-ink">
                      {t(v.title, lang)}
                    </div>
                    <div className="mt-1 text-[11px] text-ink/45">{t(v.doctor, lang)}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
