import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { socialIcons } from "./social-icons";
import { footer, nav, site } from "@/lib/site";
import { services } from "@/lib/data";
import { t, type Lang } from "@/lib/types";

const iconFor = (id: string) =>
  socialIcons[id as keyof typeof socialIcons] ?? socialIcons.facebook;

export default function Footer({ lang, base, switcher }: { lang: Lang; base: string; switcher: { lang: Lang; href: string }[] }) {
  const year = 2026;
  return (
    <footer className="relative overflow-hidden bg-navy-950 pt-16 text-white">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <div className="shell">
        <div className="grid gap-10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative block h-10 w-10">
                <Image src="/media/logo-mark-light.png" alt="" fill sizes="40px" className="object-contain" />
              </span>
              <div>
                <div className="text-[15px] font-extrabold tracking-[0.16em]">DENTAL ZONE</div>
                <div className="mt-1 text-[10.5px] text-ember-400">{t(site.tagline, lang)}</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[12.5px] leading-relaxed text-white/45">{t(footer.desc, lang)}</p>

            <div className="mt-6">
              <div className="type-eyebrow text-white/30">{t(footer.socialTitle, lang)}</div>
              <div className="mt-3 flex gap-2">
                {site.socials.map((s) => {
                  const Icon = iconFor(s.id);
                  return (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-ember-500 hover:text-white"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="type-eyebrow text-white/30">{t(footer.navTitle, lang)}</div>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`${base}${n.href}`}
                    className="text-[12.5px] text-white/55 transition-colors hover:text-white"
                  >
                    {t(n.label, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="type-eyebrow text-white/30">{t(footer.servicesTitle, lang)}</div>
            <ul className="mt-4 space-y-2">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`${base}/services/${s.slug}`}
                    className="text-[12.5px] text-white/55 transition-colors hover:text-white"
                  >
                    {t(s.title, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="type-eyebrow text-white/30">{t(footer.contactTitle, lang)}</div>
            <div className="mt-4 space-y-3 text-[12.5px] text-white/55">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-500" />
                <span>{t(site.address, lang)}</span>
              </p>
              <a href={`tel:${site.phone.intl}`} className="flex items-center gap-2 hover:text-white" dir="ltr">
                <Phone className="h-3.5 w-3.5 text-ember-500" />
                {site.phone.display} / {site.phone.pretty}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white"
                dir="ltr"
              >
                <MessageCircle className="h-3.5 w-3.5 text-ember-500" />
                {site.phone.pretty}
              </a>
              <a
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-white/75 hover:text-white"
              >
                {lang === "ar" ? "الاتجاهات عبر خرائط جوجل" : "Google Maps directions"}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-[11px] text-white/35">
            © {year} Dental Zone • {lang === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </div>
          <div className="text-[11px] text-white/30">{t(footer.disclaimer, lang)}</div>
          <div className="flex gap-3">
            {switcher.map((s) => (
              <Link
                key={s.lang}
                href={s.href}
                className={`text-[11px] font-medium transition-colors hover:text-white ${
                  s.lang === lang ? "text-ember-400" : "text-white/45"
                }`}
              >
                {s.lang.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
