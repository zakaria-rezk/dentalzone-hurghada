import Image from "next/image";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "./social-icons";
import { lead, site, ui } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

export default function LeadDoctor({ lang }: { lang: Lang }) {
  return (
    <section
      id="dr-makarious"
      className="relative overflow-hidden border-t border-line/60 bg-porcelain py-20 lg:py-28"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-x-6 -top-6 bottom-10 rounded-t-full border border-navy-800/10"
              />
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/media/doctors/dr-1-cut.webp"
                  alt={t(lead.name, lang)}
                  fill
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="object-contain object-bottom drop-shadow-[0_30px_60px_rgba(3,38,78,0.12)]"
                />
              </div>
              <div className="relative -mt-2 flex items-center justify-between border-t border-navy-800/10 pt-4">
                <div className="flex items-center gap-2 text-[11.5px] font-medium text-navy-800/60">
                  <BadgeCheck className="h-4 w-4 text-ember-500" />
                  {t(lead.badge, lang)}
                </div>
                <div className="flex gap-1.5">
                  <a
                    href={site.socials[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-navy-800/12 text-navy-800/70 transition-colors hover:border-navy-800 hover:text-navy-900"
                  >
                    <FacebookIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={site.socials[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-navy-800/12 text-navy-800/70 transition-colors hover:border-navy-800 hover:text-navy-900"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div data-reveal className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            <span className="type-eyebrow text-navy-800/50">{t(lead.eyebrow, lang)}</span>
          </div>

          <div data-reveal className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="type-eyebrow text-ember-500">{t(lead.roleTag, lang)}</span>
            <span className="h-px w-10 bg-ember-500/40" />
            <span className="type-eyebrow text-navy-800/40">{t(lead.director, lang)}</span>
          </div>

          <h2 data-reveal className="mt-4 type-h2 text-navy-900">
            {t(lead.name, lang)}
          </h2>

          <p data-reveal className="mt-6 max-w-[42rem] type-lead">
            {t(lead.bio, lang)}
          </p>

          <div className="mt-10 grid gap-px overflow-hidden rounded-[2px] bg-line/70 sm:grid-cols-2">
            {lead.focus.map((f, i) => (
              <div
                key={i}
                data-reveal
                data-delay={i * 0.05}
                className="group bg-porcelain p-5 transition-colors hover:bg-white"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[14px] font-semibold leading-snug text-navy-900">
                    {t(f.title, lang)}
                  </h3>
                  <span className="tabular text-[10px] font-semibold text-navy-800/25 transition-colors group-hover:text-ember-500">
                    0{i + 1}
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{t(f.note, lang)}</p>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-navy">
              {t(lead.cta1, lang)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#cases" className="btn btn-outline-dark">
              {t(lead.cta2, lang)}
            </a>
          </div>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-5">
            <span className="type-eyebrow text-navy-800/35">{t(lead.socialsLabel, lang)}</span>
            {site.socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-[12px] font-medium text-navy-800/70 hover:text-navy-900"
              >
                {s.name}
              </a>
            ))}
            <span className="ms-auto hidden text-[11px] text-navy-800/35 sm:block">
              {t(ui.openInMaps, lang) ? "" : ""}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
