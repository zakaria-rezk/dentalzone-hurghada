import Image from "next/image";
import { ArrowUpRight, Globe2, Layers, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { about, philosophy, pillars, site, socialBand } from "@/lib/site";
import { t, type Lang } from "@/lib/types";
import { BrandMark } from "./social-icons";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  implant: Stethoscope,
  team: Layers,
  cpu: Sparkles,
  shield: ShieldCheck,
  globe: Globe2,
};

export function Pillars({ lang }: { lang: Lang }) {
  return (
    <section className="relative border-b border-line/70 bg-porcelain">
      <div className="shell">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((p, i) => {
            const Icon = iconMap[p.icon] ?? Sparkles;
            return (
              <div
                key={p.id}
                data-reveal
                data-delay={i * 0.07}
                className="group relative border-line/70 py-7 sm:border-e lg:border-e last:lg:border-e-0 sm:[&:nth-child(2n)]:border-e-0 lg:[&:nth-child(2n)]:border-e lg:[&:last-child]:border-e-0"
              >
                <div className="flex items-start gap-3 px-0 sm:px-6">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-navy-800/12 bg-surface text-ink transition-colors duration-500 group-hover:border-ember-500/40 group-hover:text-ember-500">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="tabular text-[10px] font-semibold text-ember-500/80">
                        0{i + 1}
                      </span>
                      <h3 className="text-[13.5px] font-semibold leading-snug text-ink">
                        {t(p.title, lang)}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                      {t(p.body, lang)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About({ lang }: { lang: Lang }) {
  return (
    <section id="about" className="relative overflow-hidden bg-porcelain py-20 lg:py-28">
      <div className="shell grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div data-parallax-scope className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-navy-900/5">
              <div data-hero-fade />
              <Image
                src="/media/gallery/g-02.webp"
                alt={
                  lang === "ar"
                    ? "د. مكاريوس حشمت مع أحد المرضى داخل العيادة"
                    : "Dr. Makarious Heshmat with a patient at the clinic"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-transparent" />
            </div>
            <div
              data-parallax="0.07"
              className="absolute -bottom-8 start-[-1.5rem] hidden w-40 overflow-hidden rounded-[2px] border-4 border-porcelain sm:block lg:w-48"
            >
              <div className="relative aspect-square">
                <Image
                  src="/media/gallery/g-07.webp"
                  alt={lang === "ar" ? "من داخل عيادة Dental Zone" : "Inside Dental Zone clinic"}
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-10 flex items-center gap-3 sm:mt-14">
              <span className="h-px w-10 bg-ember-500" />
              <span className="type-eyebrow text-ink/45">
                {t(site.city, lang)}
              </span>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <div data-reveal className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            <span className="type-eyebrow text-ink/50">{t(about.eyebrow, lang)}</span>
          </div>
          <h2 data-reveal className="mt-5 max-w-[42rem] type-h2 text-ink">
            {t(about.title, lang)}
          </h2>
          <p data-reveal className="mt-5 max-w-[40rem] type-lead">
            {t(about.intro, lang)}
          </p>

          <div className="mt-10 divide-y divide-line/80 border-t border-line/80">
            {about.items.map((item, i) => (
              <div
                key={i}
                data-reveal
                data-delay={i * 0.05}
                className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 py-6 sm:grid-cols-[auto_1fr_auto]"
              >
                <span className="tabular pt-1 text-[11px] font-semibold text-ink/30 transition-colors group-hover:text-ember-500">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-[1.05rem] font-semibold text-ink">
                    {t(item.title, lang)}
                  </h3>
                  <p className="mt-1.5 max-w-[36rem] type-body">{t(item.body, lang)}</p>
                </div>
                <span className="col-span-2 w-fit rounded-full border border-navy-800/12 px-2.5 py-1 text-[10px] font-medium text-ink/50 sm:col-span-1 sm:self-start">
                  {t(about.badge, lang)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Philosophy({ lang }: { lang: Lang }) {
  const words = t(philosophy.quote, lang).split(" ");
  return (
    <section id="philosophy" className="relative overflow-hidden bg-porcelain-2 py-20 lg:py-28">
      <div aria-hidden className="phi-wash absolute inset-0" />
      <div aria-hidden className="absolute -start-24 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full border border-navy-900/[0.06]" />
      <div className="shell relative">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
          <span className="type-eyebrow text-ink/45">{t(philosophy.eyebrow, lang)}</span>
        </div>

        <blockquote
          data-words
          className="mt-8 max-w-[58rem] text-[clamp(1.3rem,2.7vw,2.2rem)] font-semibold leading-[1.5] tracking-tight text-ink"
        >
          <span className="text-ember-500">«</span>
          {words.map((w, i) => (
            <span key={i} data-word className="inline-block">
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
          <span className="text-ember-500">»</span>
        </blockquote>

        <div className="mt-10 flex flex-col gap-8 border-t border-line pt-7 sm:flex-row sm:items-end sm:justify-between">
          <div data-reveal>
            <div className="text-[15px] font-semibold text-ink">{t(philosophy.name, lang)}</div>
            <div className="mt-1 max-w-sm text-[12.5px] text-ink/50">{t(philosophy.role, lang)}</div>
          </div>
          <div data-reveal className="flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-ember">
              {t(philosophy.cta1, lang)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark"
            >
              {t(philosophy.cta2, lang)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SocialBand({ lang }: { lang: Lang }) {
  return (
    <section className="border-b border-line/70 bg-porcelain-2/60">
      <div className="shell grid gap-8 py-14 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            <span className="type-eyebrow text-ink/50">{t(socialBand.eyebrow, lang)}</span>
          </div>
          <h2 className="mt-3 text-[1.35rem] font-semibold leading-snug text-ink sm:text-[1.55rem]">
            {t(socialBand.title, lang)}
          </h2>
          <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
            {t(socialBand.quote, lang)}
          </p>
        </div>
        <div className="lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-3">
            {site.socials.map((s, i) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                data-delay={i * 0.06}
                className="group flex flex-row items-center gap-1 rounded-2xl border border-line/80 bg-surface p-3.5 sm:flex-col sm:items-stretch sm:gap-0 sm:p-4 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_14px_34px_-24px_rgba(3,38,78,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-porcelain active:translate-y-0"
              >
                <div className="flex items-start gap-3.5 sm:justify-between sm:gap-0">
                  <BrandMark id={s.id} />
                  <div className="min-w-0 flex-1 sm:hidden">
                    <div className="text-[15px] font-semibold text-ink">{s.name}</div>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{t(s.note, lang)}</p>
                    <div dir="ltr" className="mt-1.5 truncate text-[11px] font-medium text-ink/60">
                      {s.handle}
                    </div>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink/35 transition-colors duration-300 group-hover:border-ember-500/60 group-hover:text-ember-500">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-4 hidden sm:block">
                  <div className="text-[15px] font-semibold text-ink">{s.name}</div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{t(s.note, lang)}</p>
                </div>
                <div className="mt-auto hidden pt-4 sm:block">
                  <div className="border-t border-line/70 pt-3">
                    <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/35">
                      {t(socialBand.visit, lang)}
                    </span>
                    <div dir="ltr" className="mt-1 break-words text-[11px] font-medium text-ink/60">
                      {s.handle}
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
