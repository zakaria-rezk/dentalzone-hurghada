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
            style={{ background: "radial-gradient(90% 80% at 88% -10%, #0e2639 0%, #0a1d2e 55%, #0a1d2e 100%)" }}
          />
          <div className="shell relative">
            <Link
              href={`${base}#services`}
              className="inline-flex items-center gap-2 text-[11.5px] font-medium text-ink/50 transition-colors hover:text-ink"
            >
              <Back className="h-3.5 w-3.5" />
              {t(servicesSection.pageBack, lang)}
            </Link>

            <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="flex items-center gap-2 type-eyebrow text-ink/45"><span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
                  {t(servicesSection.categories[service.category], lang)}
                </span>
                <h1 className="mt-4 type-display !text-[clamp(2rem,4.2vw,3.6rem)] text-ink">
                  {t(service.title, lang)}
                </h1>
                <p className="mt-5 max-w-[36rem] type-lead text-ink/60">{t(service.short, lang)}</p>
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
          <div className="shell">
            <div className="max-w-[54rem]">
              <h2 className="type-h3 text-ink">{t(servicesSection.aboutLabel, lang)}</h2>
              <p className="mt-4 type-body">{t(service.detail, lang)}</p>
            </div>

            <div className="mt-10">
              <div className="type-eyebrow text-ink/40">{t(servicesSection.highlightsLabel, lang)}</div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ta(service.highlights, lang).map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-[2px] border border-line bg-surface p-4 text-[13px] leading-relaxed text-ink/80"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-500" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 grid overflow-hidden rounded-[2px] border border-line bg-surface sm:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-porcelain-2 sm:aspect-auto">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(75%_60%_at_50%_18%,#123049_0%,#0c1d2c_62%,#0a1a29_100%)]" />
                <Image
                  src="/media/doctors/dr-1-alpha.webp"
                  alt={t(servicesSection.pageDoctor, lang)}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="team-photo object-contain object-bottom"
                />
              </div>
              <div className="flex flex-col justify-center gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                <div className="min-w-0">
                  <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink/40">
                    {t(servicesSection.pageDoctor, lang)}
                  </div>
                  <div className="mt-2 text-[clamp(1.05rem,1.6vw,1.3rem)] font-semibold leading-snug text-ink">
                    {service.attribution ? t(service.attribution, lang) : t(servicesSection.pageDoctor, lang)}
                  </div>
                  <div className="mt-1.5 text-[13px] text-ink/60">{t(site.tagline, lang)}</div>
                  <a
                    href={`tel:${site.phone.intl}`}
                    className="mt-3 inline-flex items-center gap-2 text-[13px] font-medium text-ink/80 transition-colors hover:text-ember-600"
                  >
                    <Phone className="h-3.5 w-3.5 text-ember-500" />
                    <span dir="ltr" className="tabular">{site.phone.display}</span>
                  </a>
                </div>
                <a href={`${base}#contact`} className="btn btn-ember shrink-0 self-start !py-3 !text-[13px] lg:self-auto">
                  {t(servicesSection.pageCta, lang)}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-line sm:aspect-[21/9]">
              <Image
                src={service.image}
                alt={t(service.imageCaption, lang)}
                fill
                sizes="(max-width: 1024px) 100vw, 90vw"
                className="object-cover object-bottom"
              />
            </div>

            <div className="mt-12 border-t border-line pt-8">
              <div className="type-eyebrow text-ink/40">{t(ui.seeService, lang)}</div>
              <ul className="mt-4 grid gap-x-10 gap-y-1 sm:grid-cols-2">
                {others.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`${base}/services/${s.slug}`}
                      className="flex items-center justify-between border-b border-line py-3 text-[13px] text-ink/75 transition-colors hover:text-ember-600"
                    >
                      {t(s.title, lang)}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-porcelain-2 py-14 lg:py-16">
          <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="type-eyebrow text-ink/45">{t(servicesSection.pageCta, lang)}</div>
              <div className="mt-2 max-w-[30rem] text-[clamp(1.15rem,2vw,1.6rem)] font-semibold leading-snug text-ink">
                {t(service.title, lang)}
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <a href={`tel:${site.phone.intl}`} dir="ltr" className="btn btn-outline-dark !py-3">
                <Phone className="h-4 w-4" />
                {site.phone.display}
              </a>
              <a href={`${base}#contact`} className="btn btn-ember !py-3">
                {t(ui.book, lang)}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} base={base} switcher={switcher} />
      <FloatingActions lang={lang} />
    </>
  );
}
