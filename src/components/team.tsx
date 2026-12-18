import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { team } from "@/lib/data";
import { teamSection } from "@/lib/site";
import { t, ta, type Lang } from "@/lib/types";

export default function Team({ lang, base }: { lang: Lang; base: string }) {
  const others = team.slice(1);
  return (
    <section id="team" className="relative overflow-hidden border-t border-line/60 bg-porcelain py-14 lg:py-20">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-ink/50">{t(teamSection.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 type-h2 text-ink">
              {t(teamSection.title, lang)}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal className="type-body">
              {t(teamSection.intro, lang)}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[2px] bg-line/70 md:grid-cols-3">
          {others.map((doc, i) => (
            <article key={doc.id} className="group relative flex flex-col bg-porcelain">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy-900/[0.04]">
                <Image
                  src={doc.portrait}
                  alt={t(doc.name, lang)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="team-photo object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04101c]/88 via-[#04101c]/30 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#04101c]/55 to-transparent" />
                <span className="absolute start-4 top-4 tabular text-[11px] font-semibold text-white/70">
                  0{i + 1}
                </span>
                <span className="absolute end-4 top-4 rounded-full bg-surface/15 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                  {t(doc.roleTag, lang)}
                </span>
                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="text-[1.05rem] font-semibold text-white">{t(doc.name, lang)}</h3>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-white/65">{t(doc.title, lang)}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[12.5px] leading-relaxed text-muted">{t(doc.description, lang)}</p>
                <div className="mt-4">
                  <div className="type-eyebrow text-ink/35">{t(teamSection.focusLabel, lang)}</div>
                  <ul className="mt-2 space-y-1.5">
                    {ta(doc.focusAreas, lang).map((f, k) => (
                      <li key={k} className="flex items-start gap-2 text-[12px] leading-snug text-ink/70">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-ember-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={`${base}#contact`}
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-[11.5px] font-semibold text-ink/70 transition-colors hover:text-ember-600"
                >
                  {t(teamSection.cta, lang)} {t(doc.name, lang)}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p data-reveal className="mx-auto mt-10 max-w-3xl text-center text-[12.5px] leading-relaxed text-ink/50">
          {t(teamSection.footnote, lang)}
        </p>
      </div>
    </section>
  );
}
