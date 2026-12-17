import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import { cases, services } from "@/lib/data";
import { casesSection, site, ui, servicesSection } from "@/lib/site";
import { LANGS, langPath, t, ta, type Lang } from "@/lib/types";
import Nav from "./nav";
import Footer from "./footer";
import MotionProvider from "./motion-provider";
import FloatingActions from "./floating-actions";

export default function ServicePage({ lang, slug }: { lang: Lang; slug: string }) {
  const base = langPath(lang);
  const switcher = LANGS.map((l) => ({ lang: l, href: `${langPath(l)}/services/${slug}` }));
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = cases.filter(
    (c) =>
      (service.category === "cosmetic" && c.category === "cosmetic") ||
      (service.category === "surgery" && c.category === "implants") ||
      (service.category === "restorative" && c.category === "fillings") ||
      (service.category === "preventive" && c.category === "cleaning"),
  );
  const others = services.filter((s) => s.slug !== slug).slice(0, 4);
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <>
      <MotionProvider />
      <Nav lang={lang} base={base} switcher={switcher} />
      <main>
        <section className="relative overflow-hidden border-b border-line/60 bg-porcelain pb-14 pt-28 lg:pb-20 lg:pt-36">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "radial-gradient(90% 80% at 88% -10%, #f6efe3 0%, #faf7f2 55%, #faf7f2 100%)" }}
          />
          <div className="shell relative">
            <Link
              href={`${base}#services`}
              className="inline-flex items-center gap-2 text-[11.5px] font-medium text-navy-900/50 transition-colors hover:text-navy-900"
            >
              <Back className="h-3.5 w-3.5" />
              {t(servicesSection.pageBack, lang)}
            </Link>

            <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="flex items-center gap-2 type-eyebrow text-navy-900/45"><span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
                  {t(servicesSection.categories[service.category], lang)}
                </span>
                <h1 className="mt-4 type-display !text-[clamp(2rem,4.2vw,3.6rem)] text-navy-900">
                  {t(service.title, lang)}
                </h1>
                <p className="mt-5 max-w-[36rem] type-lead text-navy-900/60">{t(service.short, lang)}</p>
                {service.attribution && (
                  <p className="mt-4 text-[12px] font-medium text-ember-600">{t(service.attribution, lang)}</p>
                )}
                <div className="mt-7 flex flex-wrap gap-2">
                  <a href={`${base}#contact`} className="btn btn-ember">
                    {t(servicesSection.pageCta, lang)}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t(ui.whatsapp, lang)}
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[3px] border border-navy-900/10 shadow-[0_30px_70px_-50px_rgba(3,38,78,0.6)]">
                  <Image src={service.image} alt={t(service.imageCaption, lang)} fill priority sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-porcelain py-16 lg:py-24">
          <div className="shell grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="type-h3 text-navy-900">{t(servicesSection.aboutLabel, lang)}</h2>
              <p className="mt-4 type-body">{t(service.detail, lang)}</p>

              <div className="mt-8 rounded-[2px] border border-navy-800/10 bg-white/60 p-5">
                <div className="type-eyebrow text-navy-800/40">{t(servicesSection.highlightsLabel, lang)}</div>
                <ul className="mt-3 space-y-2">
                  {ta(service.highlights, lang).map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[13px] text-navy-800/75">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-[2px] border border-navy-800/10 bg-white/60 p-5">
                <div className="type-eyebrow text-navy-800/40">{t(servicesSection.pageDoctor, lang)}</div>
                <div className="mt-2 text-[13.5px] font-semibold text-navy-900">
                  {service.attribution ? t(service.attribution, lang) : t(servicesSection.pageDoctor, lang)}
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <a href={`tel:${site.phone.intl}`} className="btn btn-navy !py-2.5 !text-[12px]">
                    <Phone className="h-3.5 w-3.5" />
                    {site.phone.display}
                  </a>
                  <a href={`${base}#contact`} className="btn btn-outline-dark !py-2.5 !text-[12px]">
                    {t(servicesSection.pageCta, lang)}
                  </a>
                </div>
              </div>

              {related.length > 0 && (
                <div className="mt-6">
                  <div className="type-eyebrow text-navy-800/40">{t(servicesSection.pageCases, lang)}</div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {related.slice(0, 2).map((c) => (
                      <Link key={c.id} href={`${base}#cases`} className="group block">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-navy-900/5">
                          <Image src={c.after} alt={t(c.title, lang)} fill sizes="240px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        </div>
                        <div className="mt-2 text-[11.5px] font-medium text-navy-800/70">{t(c.title, lang)}</div>
                        <div className="text-[10.5px] text-navy-800/40">{t(casesSection.before, lang)} / {t(casesSection.after, lang)}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <div className="type-eyebrow text-navy-800/40">{t(ui.seeService, lang)}</div>
                <ul className="mt-3 space-y-2">
                  {others.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`${base}/services/${s.slug}`}
                        className="flex items-center justify-between border-b border-navy-800/10 pb-2 text-[12.5px] text-navy-800/70 hover:text-ember-600"
                      >
                        {t(s.title, lang)}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer lang={lang} base={base} switcher={switcher} />
      <FloatingActions lang={lang} />
    </>
  );
}
