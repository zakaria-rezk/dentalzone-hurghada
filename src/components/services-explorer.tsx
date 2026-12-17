"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { services, team } from "@/lib/data";
import { servicesSection, ui } from "@/lib/site";
import { t, ta, type Lang } from "@/lib/types";

const order = ["all", "surgery", "cosmetic", "restorative", "orthodontics", "pediatric", "preventive"];

export default function ServicesExplorer({ lang, base }: { lang: Lang; base: string }) {
  const [cat, setCat] = useState("all");
  const [active, setActive] = useState(services[0].slug);

  const list = useMemo(
    () => (cat === "all" ? services : services.filter((s) => s.category === cat)),
    [cat],
  );

  const current = services.find((s) => s.slug === active) ?? services[0];
  const doctor = team.find((d) => d.id === current.doctorId) ?? team[0];
  const caseShot = current.image.includes("/cases/") ? current.image : null;

  return (
    <section id="services" className="relative overflow-hidden bg-porcelain-2/50 py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-navy-800/50">{t(servicesSection.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 max-w-[40rem] type-h2 text-navy-900">
              {t(servicesSection.title, lang)}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal className="type-body">
              {t(servicesSection.intro, lang)}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label={t(servicesSection.eyebrow, lang)}>
          {order.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={cat === key}
              onClick={() => {
                setCat(key);
                const next = key === "all" ? services[0] : services.find((s) => s.category === key);
                if (next) setActive(next.slug);
              }}
              className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                cat === key
                  ? "border-navy-800 bg-navy-800 text-white"
                  : "border-navy-800/15 text-navy-800/70 hover:border-navy-800/40 hover:text-navy-900"
              }`}
            >
              {t(servicesSection.categories[key], lang)}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="border-t border-navy-800/12">
              {list.map((s, i) => {
                const isActive = s.slug === active;
                return (
                  <div key={s.slug} className="border-b border-navy-800/10">
                    <button
                      type="button"
                      onClick={() => setActive(isActive ? "" : s.slug)}
                      aria-expanded={isActive}
                      className="group flex w-full items-center gap-4 py-4 text-start"
                    >
                      <span
                        className={`tabular w-6 shrink-0 text-[11px] font-semibold transition-colors ${
                          isActive ? "text-ember-500" : "text-navy-800/25"
                        }`}
                      >
                        {String(services.findIndex((x) => x.slug === s.slug) + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[14.5px] font-semibold leading-snug transition-colors ${
                            isActive ? "text-ember-600" : "text-navy-900 group-hover:text-ember-600"
                          }`}
                        >
                          {t(s.title, lang)}
                        </span>
                        <span className="mt-0.5 block truncate text-[11.5px] text-navy-800/45">
                          {t(servicesSection.categories[s.category], lang)}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-navy-800/30 transition-transform duration-300 lg:hidden ${
                          isActive ? "rotate-180" : ""
                        }`}
                      />
                      <ArrowUpRight
                        className={`hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block ${
                          isActive
                            ? "text-ember-500 opacity-100"
                            : "text-navy-800/30 opacity-0 group-hover:opacity-100"
                        }`}
                      />
                    </button>

                    {isActive && (
                      <div className="pb-5 lg:hidden">
                        <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-navy-900/5">
                          <Image
                            src={s.image}
                            alt={t(s.imageCaption, lang)}
                            fill
                            sizes="100vw"
                            className="object-cover"
                          />
                        </div>
                        <p className="text-[13px] leading-relaxed text-muted">{t(s.short, lang)}</p>
                        <ul className="mt-3 space-y-1.5">
                          {ta(s.highlights, lang).map((h, k) => (
                            <li key={k} className="flex items-start gap-2 text-[12.5px] text-navy-800/75">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-500" />
                              {h}
                            </li>
                          ))}
                        </ul>
                        {s.attribution && (
                          <p className="mt-3 text-[11.5px] font-medium text-navy-800/50">
                            {t(s.attribution, lang)}
                          </p>
                        )}
                        <div className="mt-4 flex gap-2">
                          <a href={`${base}#contact`} className="btn btn-navy !px-4 !py-2 !text-[11.5px]">
                            {t(ui.inquire, lang)}
                          </a>
                          <Link
                            href={`${base}/services/${s.slug}`}
                            className="btn btn-outline-dark !px-4 !py-2 !text-[11.5px]"
                          >
                            {t(ui.seeService, lang)}
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:col-span-6 lg:block xl:col-span-7">
            <div className="lg:sticky lg:top-28">
              <div key={current.slug} className="animate-[fadeUp_.5s_ease-out]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-line bg-[radial-gradient(circle_at_40%_25%,#ffffff_0%,#f4ece0_62%,#ece1d0_100%)]">
                  <Image
                    src={doctor.image}
                    alt={t(doctor.name, lang)}
                    fill
                    sizes="(max-width: 1280px) 50vw, 55vw"
                    className="object-contain object-bottom p-2"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
                    <span className="rounded-full border border-navy-900/10 bg-white/85 px-3 py-1 text-[10.5px] font-medium text-navy-900/70 backdrop-blur-sm">
                      {t(servicesSection.categories[current.category], lang)}
                    </span>
                    <span className="rounded-full bg-navy-900/85 px-2.5 py-1 text-[10px] font-medium text-white/90">
                      {t(doctor.name, lang)}
                    </span>
                  </div>
                  {caseShot && (
                    <div className="absolute bottom-4 start-4 w-[7.5rem]">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] border-2 border-white shadow-md">
                        <Image src={caseShot} alt={t(current.imageCaption, lang)} fill sizes="120px" className="object-cover" />
                      </div>
                      <div className="mt-1.5 rounded-[2px] bg-white/85 px-1.5 py-0.5 text-[9.5px] text-navy-900/60 backdrop-blur-sm">
                        {t(current.imageCaption, lang)}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="type-h3 text-navy-900">{t(current.title, lang)}</h3>
                    {current.attribution && (
                      <p className="mt-2 text-[11.5px] font-medium text-ember-600">
                        {t(current.attribution, lang)}
                      </p>
                    )}
                  </div>
                  <span className="tabular text-[11px] font-semibold text-navy-800/25">
                    {String(services.findIndex((x) => x.slug === current.slug) + 1).padStart(2, "0")}/10
                  </span>
                </div>

                <p className="mt-4 max-w-[36rem] text-[13.5px] leading-relaxed text-muted">
                  {t(current.short, lang)}
                </p>
                <p className="mt-3 max-w-[36rem] text-[13px] leading-relaxed text-navy-800/55">
                  {t(current.detail, lang)}
                </p>

                <div className="mt-5 rounded-[2px] border border-navy-800/10 bg-white/60 p-4">
                  <div className="type-eyebrow text-navy-800/40">
                    {t(servicesSection.highlightsLabel, lang)}
                  </div>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {ta(current.highlights, lang).map((h, k) => (
                      <li key={k} className="flex items-start gap-2 text-[12.5px] leading-snug text-navy-800/75">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-500" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={`${base}#contact`} className="btn btn-navy !px-5 !py-2.5 !text-[12px]">
                    {t(ui.inquire, lang)}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href={`${base}/services/${current.slug}`}
                    className="btn btn-outline-dark !px-5 !py-2.5 !text-[12px]"
                  >
                    {t(ui.seeService, lang)}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
