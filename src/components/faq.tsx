"use client";

import { useState } from "react";
import { MessageCircle, Plus } from "lucide-react";
import { faq } from "@/lib/data";
import { faqSection, site } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

export default function Faq({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<string | null>(faq[0].id);

  return (
    <section id="faq" className="border-t border-line/60 bg-porcelain-2/50 py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div data-reveal className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            <span className="type-eyebrow text-navy-800/50">{t(faqSection.eyebrow, lang)}</span>
          </div>
          <h2 data-reveal className="mt-5 type-h2 text-navy-900">{t(faqSection.title, lang)}</h2>
          <p data-reveal className="mt-4 type-body">{t(faqSection.intro, lang)}</p>

          <div data-reveal className="mt-8 rounded-[2px] border border-navy-800/10 bg-white/60 p-5">
            <div className="text-[13px] font-semibold text-navy-900">{t(faqSection.ctaTitle, lang)}</div>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">{t(faqSection.ctaBody, lang)}</p>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-navy mt-4 w-full !py-2.5 !text-[12px]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {t(faqSection.cta, lang)}
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-navy-800/12">
            {faq.map((item, i) => {
              const isOpen = open === item.id;
              return (
                <div key={item.id} className="border-b border-navy-800/12">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-6 py-5 text-start"
                  >
                    <span className="flex items-start gap-4">
                      <span className="tabular mt-0.5 text-[11px] font-semibold text-ember-500/70">
                        0{i + 1}
                      </span>
                      <span className="text-[14.5px] font-semibold leading-snug text-navy-900 group-hover:text-ember-600">
                        {t(item.q, lang)}
                      </span>
                    </span>
                    <Plus
                      className={`mt-0.5 h-4 w-4 shrink-0 text-navy-800/40 transition-transform duration-300 ${
                        isOpen ? "rotate-45 text-ember-500" : ""
                      }`}
                    />
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 ps-8 pe-8 text-[13px] leading-relaxed text-muted">
                        {t(item.a, lang)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
