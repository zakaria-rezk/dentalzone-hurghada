import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, map, site } from "@/lib/site";
import { t, ta, type Lang } from "@/lib/types";
import ContactForm from "./contact-form";
import DistrictMap from "./district-map";

export default function Contact({ lang }: { lang: Lang }) {
  return (
    <section id="contact" className="border-t border-line/60 bg-porcelain py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-navy-800/50">{t(contact.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 type-h2 text-navy-900">{t(contact.title, lang)}</h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal className="type-body">{t(contact.intro, lang)}</p>
          </div>
        </div>

        <div data-reveal className="mt-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-ember-500/60" />
            <span className="type-eyebrow text-navy-800/50">{t(map.stepsTitle, lang)}</span>
          </div>
          <DistrictMap lang={lang} />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div data-reveal className="rounded-[2px] border border-navy-800/10 bg-white/60 p-5">
              <div className="flex items-center gap-2 type-eyebrow text-navy-800/40">
                <MapPin className="h-3.5 w-3.5 text-ember-500" />
                {t(contact.addressLabel, lang)}
              </div>
              <div className="mt-3 text-[13.5px] font-semibold text-navy-900">{t(contact.addressTitle, lang)}</div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{t(site.address, lang)}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {ta(site.addressLines, lang).map((line, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-navy-800/10 px-2.5 py-1 text-[10.5px] text-navy-800/55"
                  >
                    {line}
                  </span>
                ))}
              </div>
              <a
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-navy-800 hover:text-ember-600"
              >
                {t(contact.addressLabel, lang) ? (lang === "ar" ? "فتح الموقع في خرائط جوجل" : "Open in Google Maps") : ""}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={`tel:${site.phone.intl}`}
                data-reveal
                className="group rounded-[2px] border border-navy-800/10 bg-white/60 p-5 transition-colors hover:border-ember-500/40 hover:bg-white"
              >
                <Phone className="h-4 w-4 text-ember-500" />
                <div className="mt-3 type-eyebrow text-navy-800/40">{t(contact.callLabel, lang)}</div>
                <div className="mt-1.5 text-[14px] font-semibold text-navy-900" dir="ltr">
                  {site.phone.display}
                </div>
                <div className="text-[11.5px] text-navy-800/50" dir="ltr">
                  {site.phone.pretty}
                </div>
              </a>

              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                className="group rounded-[2px] border border-navy-800/10 bg-white/60 p-5 transition-colors hover:border-ember-500/40 hover:bg-white"
              >
                <MessageCircle className="h-4 w-4 text-ember-500" />
                <div className="mt-3 type-eyebrow text-navy-800/40">{t(contact.whatsappLabel, lang)}</div>
                <div className="mt-1.5 text-[14px] font-semibold text-navy-900" dir="ltr">
                  {site.phone.pretty}
                </div>
                <div className="text-[11.5px] text-navy-800/50">{t(contact.whatsappNote, lang)}</div>
              </a>
            </div>

            <div data-reveal className="rounded-[2px] border border-navy-800/10 bg-white/60 p-5">
              <div className="flex items-center gap-2 type-eyebrow text-navy-800/40">
                <Clock className="h-3.5 w-3.5 text-ember-500" />
                {t(contact.availability, lang)}
              </div>
              <div className="mt-3 flex flex-wrap gap-4">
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
              </div>
            </div>

          </div>

          <div className="lg:col-span-7">
            <div data-reveal>
              <ContactForm lang={lang} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
