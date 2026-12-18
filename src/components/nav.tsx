"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { nav, site, ui } from "@/lib/site";
import { LANGS, langLabel, langShort, t, type Lang } from "@/lib/types";
import ThemeToggle from "./theme-toggle";

type SwitcherItem = { lang: Lang; href: string };

export default function Nav({
  lang,
  base,
  switcher,
}: {
  lang: Lang;
  base: string;
  switcher: SwitcherItem[];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const alt = switcher.find((s) => s.lang === lang);

  /* Lazy media keeps growing the page after a hash jump, so correct the landing once it settles. */
  useEffect(() => {
    const settle = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      const fix = () => {
        const delta = target.getBoundingClientRect().top - 88;
        if (Math.abs(delta) > 6) window.scrollBy({ top: delta, behavior: "auto" });
      };
      window.setTimeout(fix, 450);
      window.setTimeout(fix, 1100);
      window.setTimeout(fix, 1900);
    };
    settle();
    window.addEventListener("hashchange", settle);
    return () => window.removeEventListener("hashchange", settle);
  }, []);


  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding,border-color,opacity] duration-300 ${open ? "pointer-events-none opacity-0" : ""} ${
          scrolled
            ? "border-b border-line/70 bg-porcelain/92 py-2 backdrop-blur-xl shadow-[0_1px_24px_-12px_rgba(3,38,78,0.18)]"
            : "border-b border-transparent bg-transparent py-3.5 lg:py-5"
        }`}
      >
        <div className="shell flex items-center justify-between gap-3">
          <Link href={base || "/"} aria-label={t(site.fullName, lang)} className="group flex min-w-0 items-center gap-2.5">
            <span className="relative block h-9 w-9 shrink-0 sm:h-10 sm:w-10">
              <Image
                src="/media/logo-mark.png"
                alt=""
                fill
                sizes="40px"
                className="object-contain transition-transform duration-500 group-hover:scale-105"
                priority
              />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="text-[14px] font-extrabold tracking-[0.14em] text-ink sm:text-[16px]">
                DENTAL ZONE
              </span>
              <span className="mt-1 truncate text-[9.5px] font-medium tracking-[0.04em] text-ember-600 sm:text-[10.5px]">
                {t(site.tagline, lang)}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label={lang === "ar" ? "التنقل الرئيسي" : "Primary"}>
            {nav.map((item) => (
              <a
                key={item.id}
                href={`${base}${item.href}`}
                className={`link-underline text-[12.5px] font-medium text-ink/70 transition-colors hover:text-ink ${
                  item.wide ? "hidden xl:inline-block" : ""
                }`}
              >
                {t(item.label, lang)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle label={t(ui.theme, lang)} />
            <a
              href={`tel:${site.phone.intl}`}
              className="hidden items-center gap-1.5 text-[12px] font-semibold text-ink/70 transition-colors hover:text-ink lg:flex"
              dir="ltr"
            >
              <Phone className="h-3.5 w-3.5 text-ember-500" />
              {site.phone.display}
            </a>

            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-label="Language"
                className="flex items-center gap-1 rounded-full border border-navy-900/15 px-2.5 py-1.5 text-[11px] font-semibold text-ink/80 transition-colors hover:border-navy-900/35"
              >
                {langShort[lang]}
                <ChevronDown className={`h-3 w-3 transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <>
                  <button
                    type="button"
                    aria-hidden="true"
                    tabIndex={-1}
                    onClick={() => setLangOpen(false)}
                    className="fixed inset-0 z-10 cursor-default"
                  />
                  <div className="absolute end-0 top-[calc(100%+8px)] z-20 w-40 overflow-hidden rounded-[3px] border border-line bg-surface shadow-xl">
                    {switcher.map((s) => (
                      <Link
                        key={s.lang}
                        href={s.href}
                        onClick={() => setLangOpen(false)}
                        className={`flex items-center justify-between px-3 py-2 text-[12px] transition-colors hover:bg-porcelain-2 ${
                          s.lang === lang ? "font-semibold text-ember-600" : "text-ink/75"
                        }`}
                      >
                        {langLabel[s.lang]}
                        <span className="text-[10px] text-ink/30">{langShort[s.lang]}</span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            <a href={`${base}#contact`} className="btn btn-ember hidden !px-4 !py-2 !text-[12px] sm:inline-flex">
              {t(ui.book, lang)}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t(ui.menu, lang)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-900/15 text-ink xl:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-line/60">
          <div className="h-full origin-left bg-ember-500 transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[90] bg-porcelain transition-[opacity,visibility] duration-400 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="shell flex h-full flex-col py-5">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-extrabold tracking-[0.14em] text-ink">DENTAL ZONE</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t(ui.close, lang)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/15 text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-8 flex flex-1 flex-col justify-center">
            {nav.map((item, i) => (
              <a
                key={item.id}
                href={`${base}${item.href}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line/70 py-3.5"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? "none" : "translateY(12px)",
                  transition: `opacity .45s ease ${i * 35}ms, transform .45s ease ${i * 35}ms`,
                }}
              >
                <span className="text-[22px] font-semibold text-ink">{t(item.label, lang)}</span>
                <span className="tabular text-[11px] text-ember-500">0{i + 1}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 pt-5">
            <div className="flex gap-1.5">
              {switcher.map((s) => (
                <Link
                  key={s.lang}
                  href={s.href}
                  className={`flex-1 rounded-full border py-2 text-center text-[11px] font-semibold ${
                    s.lang === lang
                      ? "border-ember-500 bg-ember-500/10 text-ember-600"
                      : "border-navy-900/15 text-ink/70"
                  }`}
                >
                  {langShort[s.lang]}
                </Link>
              ))}
            </div>
            <a href={`${base}#contact`} onClick={() => setOpen(false)} className="btn btn-ember w-full">
              {t(ui.book, lang)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="flex items-center justify-between rounded-full border border-navy-900/15 px-4 py-2.5">
              <span className="text-[12px] font-medium text-ink/70">{t(ui.theme, lang)}</span>
              <ThemeToggle label={t(ui.theme, lang)} />
            </div>
            <div className="flex gap-2">
              <a href={`tel:${site.phone.intl}`} className="btn btn-outline-dark flex-1 !py-3 !text-xs">
                <Phone className="h-3.5 w-3.5" />
                {t(ui.call, lang)}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark flex-1 !py-3 !text-xs"
              >
                {t(ui.whatsapp, lang)}
              </a>
            </div>
          </div>
        </div>
      </div>
      {alt ? null : null}
    </>
  );
}
