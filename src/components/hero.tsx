"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Phone } from "lucide-react";
import { hero, site } from "@/lib/site";
import { t, ta, type Lang } from "@/lib/types";
import { onReady } from "@/lib/ready";
import { heroScroll } from "@/lib/hero-scroll";

const HeroCanvas = dynamic(() => import("./hero-canvas"), { ssr: false });

/** Keeps a WebGL failure from taking the whole page down: the hero simply renders without the 3D stage. */
class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    /* no WebGL on this device: fall through to the flat hero */
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

let glProbe: boolean | null = null;

function webglAvailable() {
  if (glProbe !== null) return glProbe;
  try {
    const probe = document.createElement("canvas");
    const ctx =
      probe.getContext("webgl2") ||
      probe.getContext("webgl") ||
      (probe.getContext("experimental-webgl") as WebGLRenderingContext | null);
    glProbe = Boolean(ctx);
    (ctx as WebGLRenderingContext | null)?.getExtension("WEBGL_lose_context")?.loseContext();
    return glProbe;
  } catch {
    glProbe = false;
    return false;
  }
}

const DISCIPLINES: Record<string, string> = {
  ar: "زراعة · تجميل · تقويم · أطفال",
  en: "Implants · Aesthetics · Ortho · Children",
  ru: "Имплантация · Эстетика · Ортодонтия · Дети",
  de: "Implantate · Ästhetik · Kieferorthopädie · Kinder",
};

export default function Hero({ lang }: { lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [phone, setPhone] = useState(false);
  const [gl, setGl] = useState(false);

  useEffect(() => {
    setGl(webglAvailable());
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const off = onReady(() => setReady(true));
    const safety = window.setTimeout(() => setReady(true), 3200);
    return () => {
      off();
      window.clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const q = gsap.utils.selector(root);
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        heroScroll.p = p;
        const wide = window.innerWidth >= 1024;
        gsap.set(q("[data-hero-text]"), {
          y: -p * (wide ? 96 : 40),
          opacity: Math.max(0, 1 - Math.max(0, p - (wide ? 0.52 : 0.12)) * (wide ? 4.2 : 3.6)),
        });
        gsap.set(q("[data-hero-photo]"), { y: p * 60 });
        gsap.set(q("[data-hero-strip]"), { opacity: 1 - p * 1.8 });
        // phones: the section needs the room the faded copy leaves behind
        if (!wide) gsap.set(q("[data-hero-canvas]"), { height: 100 + p * 95 + "%" });
      },
    });
    const onMove = (e: PointerEvent) => {
      heroScroll.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      heroScroll.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      st.kill();
    };
  }, []);

  return (
    <section id="top" ref={root} className={`relative isolate bg-porcelain ${ready ? "hero-in" : ""}`}>
      <div ref={wrap} className="relative h-[190svh] lg:h-[200svh]">
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
          {/* the doctor: original photograph as a column, bleeding off the page edge */}
          <div data-hero-photo className="pointer-events-none absolute inset-y-0 end-0 hidden w-[28%] lg:block">
            <Image
              src="/media/doctors/dr-1-alpha.webp"
              alt={t(hero.portraitName, lang)}
              fill
              priority
              sizes="30vw"
              className="object-cover object-[50%_16%] mix-blend-multiply"
            />
            <div className="absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-porcelain via-porcelain/80 to-transparent rtl:bg-gradient-to-l" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-porcelain via-porcelain/70 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-porcelain/90 to-transparent" />
          </div>

          {/* the 3D stage: mobile = its own band, desktop = the space between photo and type */}
          <div
            data-hero-stage
            className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[42svh] min-h-[270px] lg:inset-x-auto lg:inset-y-0 lg:end-[28%] lg:top-auto lg:h-full lg:w-[40%]"
          >
            {phone ? (
              <div className="absolute inset-y-0 end-0 w-[64%]">
                <Image
                  src="/media/doctors/dr-1-alpha.webp"
                  alt=""
                  fill
                  priority
                  sizes="70vw"
                  className="object-cover object-[50%_0%] mix-blend-multiply"
                />
                <div className="absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-porcelain via-porcelain/70 to-transparent rtl:bg-gradient-to-l" />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-porcelain to-transparent" />
              </div>
            ) : null}
            {gl ? (
              <div data-hero-canvas className="absolute inset-x-0 top-0 h-full">
                <CanvasBoundary>
                  <HeroCanvas side={lang === "ar" ? -1 : 1} transparent={phone} />
                </CanvasBoundary>
              </div>
            ) : null}
          </div>

          <div className="shell relative z-10 flex w-full flex-col pb-8 pt-[calc(42svh+1rem)] sm:pt-[calc(42svh+1.25rem)] lg:h-full lg:justify-center lg:pb-28 lg:pt-32">
            <div data-hero-text className="lg:w-[46%] xl:w-[44%]">
              <div data-hero-fade style={{ ["--d" as string]: "0.05s" }} className="flex flex-wrap items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
                <span className="type-eyebrow text-ink/45">{t(hero.eyebrow, lang)}</span>
                <span className="hidden h-px w-8 bg-navy-900/15 sm:block" />
                <span className="type-eyebrow hidden text-ink/35 sm:block">{t(hero.kicker, lang)}</span>
              </div>

              <h1 className="mt-4 type-display text-ink sm:mt-6">
                {ta(hero.title, lang).map((line, i) => (
                  <span key={i} className="block overflow-hidden pb-[0.04em]">
                    <span
                      data-hero-line
                      style={{ ["--d" as string]: `${0.1 + i * 0.09}s` }}
                      className={`block ${i === 2 ? "text-ember-500" : "text-ink"}`}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h1>

              <p data-hero-fade style={{ ["--d" as string]: "0.4s" }} className="mt-4 max-w-[30rem] type-lead text-ink/70 sm:mt-5">
                {t(hero.lead, lang)}
              </p>

              <div data-hero-fade style={{ ["--d" as string]: "0.48s" }} className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
                <a href="#contact" className="btn btn-ember w-full sm:w-auto">
                  {t(hero.cta1, lang)}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="#services" className="btn btn-outline-dark w-full sm:w-auto">
                  {t(hero.cta2, lang)}
                </a>
              </div>

              <div
                data-hero-fade
                style={{ ["--d" as string]: "0.56s" }}
                className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line/90 pt-4 sm:mt-9 lg:w-[104%]"
              >
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-porcelain-2 lg:hidden">
                  <Image src="/media/doctors/dr-1-alpha.webp" alt={t(hero.portraitName, lang)} fill sizes="40px" className="object-cover object-[50%_18%]" />
                </div>
                <div>
                  <div className="text-[13.5px] font-semibold text-ink">{t(hero.portraitName, lang)}</div>
                  <div className="mt-0.5 text-[11px] text-ink/50">{t(hero.portraitRole, lang)}</div>
                </div>
                <span className="hidden h-8 w-px bg-line sm:block" />
                <a
                  href={`tel:${site.phone.intl}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold text-ink/75 transition-colors hover:text-ember-600"
                >
                  <Phone className="h-3.5 w-3.5 text-ember-500" />
                  {site.phone.display}
                </a>
                <span className="hidden h-8 w-px bg-line sm:block" />
                <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink/35">
                  {DISCIPLINES[lang]}
                </span>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-ink/40 lg:hidden">{t(site.address, lang)}</p>
            </div>
          </div>

          <div data-hero-strip className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-line/80 bg-porcelain/85 backdrop-blur-sm lg:block">
            <div className="shell flex items-center justify-between py-3 text-[11px] text-ink/45">
              <span className="truncate">{t(site.address, lang)}</span>
              <span className="shrink-0 ps-6">
                {lang === "ar" ? "الغردقة، البحر الأحمر، مصر" : lang === "ru" ? "Хургада, Красное море, Египет" : lang === "de" ? "Hurghada, Rotes Meer, Ägypten" : "Hurghada, Red Sea, Egypt"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
