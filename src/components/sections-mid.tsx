import Image from "next/image";
import { ArrowUpRight, Check, Clock, MapPin, MessageCircle, Phone, ShieldCheck, Syringe } from "lucide-react";
import { area, guide, international, site, techSection } from "@/lib/site";
import { t, ta, type Lang } from "@/lib/types";

export function Technology({ lang }: { lang: Lang }) {
  return (
    <section id="technology" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg,#ffffff 0%,#f7f2ea 45%,#ffffff 100%)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(3,38,78,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(3,38,78,0.05) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-navy-900/45">{t(techSection.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 max-w-[40rem] type-h2 text-navy-900">
              {t(techSection.title, lang)}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal className="type-body !text-navy-900/55">
              {t(techSection.intro, lang)}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {techSection.items.map((item, i) => {
            const Icon = i === 0 ? Syringe : ShieldCheck;
            return (
              <div
                key={i}
                data-reveal
                data-delay={i * 0.08}
                className="relative rounded-[2px] border border-line bg-porcelain/70 p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-ember-500/40 bg-white text-ember-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="type-eyebrow text-navy-900/35">{t(item.tag, lang)}</span>
                </div>
                <h3 className="mt-5 text-[1.2rem] font-semibold leading-snug text-navy-900">
                  {t(item.title, lang)}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-navy-900/55">{t(item.body, lang)}</p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {ta(item.points, lang).map((p, k) => (
                    <li key={k} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-navy-900/70">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ember-500" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 text-[11px] font-medium uppercase tracking-wider text-ember-600/90">
                  {t(item.supervised, lang)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Guide({ lang }: { lang: Lang }) {
  return (
    <section id="guide" className="border-t border-line/60 bg-porcelain py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-navy-800/50">{t(guide.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 type-h2 text-navy-900">{t(guide.title, lang)}</h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal className="type-body">{t(guide.intro, lang)}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guide.cards.map((c, i) => (
            <div
              key={c.id}
              data-reveal
              data-delay={i * 0.05}
              className="group relative flex flex-col justify-between rounded-[2px] border border-navy-800/10 bg-white/50 p-5 transition-colors hover:bg-white"
            >
              <div>
                <span className="tabular text-[11px] font-semibold text-ember-500">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-[14px] font-semibold leading-snug text-navy-900">
                  {t(c.title, lang)}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{t(c.body, lang)}</p>
              </div>
              <ul className="mt-4 space-y-1.5 border-t border-navy-800/8 pt-4">
                {ta(c.points, lang).map((p, k) => (
                  <li key={k} className="flex items-start gap-2 text-[11.5px] leading-snug text-navy-800/60">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-ember-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          data-reveal
          className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[2px] border border-ember-500/25 bg-ember-100/40 p-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ember-500/15 text-ember-600">
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <div className="text-[13px] font-semibold text-navy-900">{t(guide.emergencyTitle, lang)}</div>
              <p className="mt-1 max-w-2xl text-[12px] leading-relaxed text-navy-800/60">
                {t(guide.emergencyBody, lang)}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ember !px-4 !py-2.5 !text-[11.5px]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {t(guide.emergencyCta, lang)}
            </a>
            <a href={`tel:${site.phone.intl}`} className="btn btn-outline-dark !px-4 !py-2.5 !text-[11.5px]">
              <Phone className="h-3.5 w-3.5" />
              {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function International({ lang }: { lang: Lang }) {
  return (
    <section id="international" className="relative overflow-hidden bg-porcelain-2/60 py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-navy-800/50">{t(international.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 max-w-[34rem] type-h2 text-navy-900">
              {t(international.title, lang)}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal className="type-body">{t(international.intro, lang)}</p>
          </div>
        </div>

        <div className="relative mt-14">
          <div className="absolute inset-x-0 top-5 hidden h-px bg-navy-800/15 lg:block" />
          <div data-draw className="absolute inset-x-0 top-5 hidden h-px bg-ember-500 lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {international.steps.map((s, i) => (
              <div key={i} data-reveal data-delay={i * 0.08} className="relative">
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-navy-800/15 bg-porcelain text-[12px] font-semibold text-navy-900">
                  {i + 1}
                </div>
                <h3 className="mt-5 text-[14.5px] font-semibold text-navy-900">{t(s.title, lang)}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{t(s.body, lang)}</p>
                <span className="mt-3 inline-block rounded-full border border-navy-800/12 px-2.5 py-1 text-[10px] text-navy-800/45">
                  {t(international.stepTag, lang)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          data-reveal
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[2px] border border-line bg-porcelain-2 p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="text-[1.1rem] font-semibold text-navy-900">{t(international.ctaTitle, lang)}</h3>
            <p className="mt-1.5 max-w-xl text-[12.5px] text-muted">{t(international.ctaBody, lang)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ember !px-5 !py-2.5 !text-[12px]"
            >
              {t(international.cta1, lang)}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark !px-5 !py-2.5 !text-[12px]"
            >
              {t(international.cta2, lang)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Area({ lang }: { lang: Lang }) {
  return (
    <section id="hurghada" className="border-t border-line/60 bg-porcelain py-16 lg:py-20">
      <div className="shell grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div data-reveal className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            <span className="type-eyebrow text-navy-800/50">{t(area.eyebrow, lang)}</span>
          </div>
          <h2 data-reveal className="mt-4 max-w-[30rem] type-h3 text-navy-900">
            {t(area.title, lang)}
          </h2>
          <p data-reveal className="mt-4 max-w-[34rem] type-body">
            {t(area.body, lang)}
          </p>
          <div data-reveal className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {area.points.map((p, i) => (
              <span key={i} className="inline-flex items-center gap-2 text-[12px] font-medium text-navy-800/70">
                <MapPin className="h-3.5 w-3.5 text-ember-500" />
                {t(p, lang)}
              </span>
            ))}
          </div>
          <a
            data-reveal
            href={site.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold text-navy-800 underline decoration-ember-500/50 decoration-2 underline-offset-4 hover:text-ember-600"
          >
            {t(international.cta2, lang)}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] border border-line bg-white">
            <Image
              src="/media/gallery/g-05.webp"
              alt={lang === "ar" ? "داخل عيادة Dental Zone بالغردقة" : "Inside Dental Zone in Hurghada"}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
