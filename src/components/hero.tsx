"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { hero, site } from "@/lib/site";
import { t, ta, type Lang } from "@/lib/types";
import { onReady } from "@/lib/ready";
import { heroPointer } from "@/lib/hero-scroll";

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

/** Software rasterisers cannot hold a frame rate for this scene; they get the still. */
function softwareRenderer() {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl") as WebGLRenderingContext | null;
    if (!gl) return true;
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const name = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|software|llvmpipe|basic render/i.test(name);
  } catch {
    return true;
  }
}

type Mode = "static" | "live";

function forcedMode(): Mode | null {
  const forced = new URLSearchParams(window.location.search).get("hero");
  return forced === "live" || forced === "static" ? forced : null;
}

function pickMode(): Mode {
  const forced = forcedMode();
  if (forced) return forced;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return "static";
  if ((nav.hardwareConcurrency || 8) <= 4) return "static";
  if ((nav.deviceMemory ?? 8) <= 4) return "static";
  if (!webglAvailable()) return "static";
  if (softwareRenderer()) return "static";
  return "live";
}

const DISCIPLINES: Record<string, string> = {
  ar: "زراعة · تجميل · تقويم · أطفال",
  en: "Implants · Aesthetics · Ortho · Children",
  ru: "Имплантация · Эстетика · Ортодонтия · Дети",
  de: "Implantate · Ästhetik · Kieferorthopädie · Kinder",
};

export default function Hero({ lang }: { lang: Lang }) {
  const stage = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [phone, setPhone] = useState(false);
  const [mode, setMode] = useState<Mode>("static");
  const [active, setActive] = useState(true);
  const [toothReady, setToothReady] = useState(false);
  const [captureDpr, setCaptureDpr] = useState(0);
  const [modelLoaded, setModelLoaded] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!forcedMode()) return;
    const v = Number(new URLSearchParams(window.location.search).get("dpr"));
    if (v >= 1 && v <= 3) setCaptureDpr(v);
  }, []);

  useEffect(() => {
    const off = onReady(() => setReady(true));
    const safety = window.setTimeout(() => setReady(true), 3200);
    return () => {
      off();
      window.clearTimeout(safety);
    };
  }, []);

  /* The text is already on screen; only then is the scene allowed to load. */
  useEffect(() => {
    if (pickMode() !== "live") return;
    let id: number;
    const go = () => {
      const v = Number(new URLSearchParams(window.location.search).get("dpr"));
      if (forcedMode() && v >= 1 && v <= 3) setCaptureDpr(v);
      setMode("live");
    };
    if (typeof window.requestIdleCallback === "function") {
      id = window.requestIdleCallback(go, { timeout: 2500 });
    } else {
      id = window.setTimeout(go, 1600);
    }
    return () => {
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(id);
      window.clearTimeout(id);
    };
  }, []);

  /* The model is in the scene but nothing draws within a second: the still takes over.
     A stalled download gets six seconds, then the still stays. */
  useEffect(() => {
    if (mode !== "live" || forcedMode()) return;
    if (toothReady) return;
    const id = window.setTimeout(() => setMode("static"), modelLoaded ? 1200 : 6000);
    return () => window.clearTimeout(id);
  }, [mode, toothReady, modelLoaded]);

  useEffect(() => {
    if (mode !== "live") return;
    const el = stage.current?.querySelector("canvas");
    if (!el) return;
    const lost = () => setMode("static");
    el.addEventListener("webglcontextlost", lost);
    return () => el.removeEventListener("webglcontextlost", lost);
  }, [mode]);

  /* If the scene cannot hold a frame rate, drop to the still rather than grind. */
  useEffect(() => {
    if (mode !== "live") return;
    if (forcedMode()) return;
    let raf = 0;
    let frames = 0;
    const t0 = performance.now();
    const tick = () => {
      frames++;
      const el = performance.now() - t0;
      if (el < 1600) {
        raf = requestAnimationFrame(tick);
      } else if (frames / (el / 1000) < 42) {
        setMode("static");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  /* Nothing renders while the hero is off screen or the tab is hidden. */
  useEffect(() => {
    const el = stage.current;
    let onScreen = true;
    const sync = () => setActive(onScreen && document.visibilityState === "visible");
    const io = el ? new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    }, { threshold: 0 }) : null;
    if (el && io) io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      heroPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      heroPointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="top" className={`relative isolate overflow-hidden bg-porcelain ${ready ? "hero-in" : ""}`}>
      <div className="relative flex min-h-[100svh] flex-col">
        {/* the doctor: original photograph as a column, bleeding off the page edge */}
        <div className="pointer-events-none absolute inset-y-0 end-0 hidden w-[28%] xl:block">
          <Image
            src="/media/doctors/dr-1-alpha.webp"
            alt={t(hero.portraitName, lang)}
            fill
            priority
            sizes="30vw"
            className="portrait-fade photo-multiply object-cover object-[50%_16%] mix-blend-multiply"
          />
          <div className="absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-porcelain via-porcelain/80 to-transparent rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-porcelain via-porcelain/70 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-porcelain/90 to-transparent" />
        </div>

        {/* the 3D stage: mobile = its own band, desktop = the space between photo and type */}
        <div
          ref={stage}
          data-hero-stage
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[36svh] min-h-[250px] sm:h-[42svh] xl:inset-x-auto xl:inset-y-0 xl:end-[28%] xl:top-auto xl:h-full xl:w-[40%]"
        >
          {phone ? (
            <div className="absolute inset-y-0 end-0 w-[64%] sm:w-[58%]">
              <Image
                src="/media/doctors/dr-1-alpha.webp"
                alt=""
                fill
                priority
                sizes="70vw"
                className="team-photo photo-multiply object-cover object-[50%_0%] mix-blend-multiply"
              />
              <div className="absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-porcelain via-porcelain/70 to-transparent rtl:bg-gradient-to-l" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-porcelain via-porcelain/80 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-porcelain via-porcelain/70 to-transparent" />
            </div>
          ) : null}

          <div data-tooth-stage className="absolute inset-0">
            <div aria-hidden className="tooth-ground absolute inset-0" />
            <Image
              src={phone ? "/media/tooth-static-m-dark.webp" : "/media/tooth-static-d-dark.webp"}
              alt=""
              fill
              priority
              unoptimized
              sizes={phone ? "100vw" : "40vw"}
              className="still-dark object-contain transition-opacity duration-500"
              style={{ opacity: mode === "live" && toothReady ? 0 : 1 }}
            />
            <Image
              src={phone ? "/media/tooth-static-m.webp" : "/media/tooth-static-d.webp"}
              alt=""
              fill
              priority
              unoptimized
              sizes={phone ? "100vw" : "40vw"}
              className="still-light object-contain transition-opacity duration-500"
              style={{ opacity: mode === "live" && toothReady ? 0 : 1 }}
            />

            {mode === "live" ? (
              <CanvasBoundary>
                <HeroCanvas
                  side={lang === "ar" ? -1 : 1}
                  transparent={phone}
                  stacked={phone}
                  active={active}
                  dpr={captureDpr || (phone ? 1.4 : 1.5)}
                  onReady={() => setToothReady(true)}
                  onModel={() => setModelLoaded(true)}
                />
              </CanvasBoundary>
            ) : null}
          </div>
        </div>

        <div className="shell relative z-10 flex w-full flex-col pb-6 pt-[calc(36svh+0.75rem)] sm:pt-[calc(42svh+0.5rem)] xl:min-h-[100svh] xl:justify-center xl:pb-28 xl:pt-32">
          <div className="xl:w-[46%] 2xl:w-[44%]">
            <div data-hero-fade style={{ ["--d" as string]: "0.05s" }} className="flex flex-wrap items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-ink/45">{t(hero.eyebrow, lang)}</span>
              <span className="hidden h-px w-8 bg-navy-900/15 sm:block" />
              <span className="type-eyebrow hidden text-ink/35 sm:block">{t(hero.kicker, lang)}</span>
            </div>

            <h1 className="mt-3 type-display text-ink sm:mt-6">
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

            <div data-hero-fade style={{ ["--d" as string]: "0.48s" }} className="mt-4 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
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
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-4 border-t border-line/90 pt-4 sm:mt-9 sm:gap-y-3 sm:pt-4 xl:w-[104%]"
            >
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-porcelain-2 xl:hidden">
                <Image src="/media/doctors/dr-1-alpha.webp" alt={t(hero.portraitName, lang)} fill sizes="40px" className="object-cover object-[50%_18%]" />
              </div>
              <div>
                <div className="text-[14.5px] font-semibold text-ink">{t(hero.portraitName, lang)}</div>
                <div className="mt-1 text-[12px] text-ink/55">{t(hero.portraitRole, lang)}</div>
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
              <span className="w-full text-[11.5px] font-medium tracking-[0.06em] text-ink/45 sm:w-auto sm:text-[10.5px] sm:uppercase sm:tracking-[0.14em] sm:text-ink/35">
                {DISCIPLINES[lang]}
              </span>
            </div>

            <p className="mt-5 text-[11.5px] leading-relaxed text-ink/45 xl:hidden">{t(site.address, lang)}</p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-line/80 bg-porcelain/85 backdrop-blur-sm xl:block">
          <div className="shell flex items-center justify-between py-3 text-[11px] text-ink/45">
            <span className="truncate">{t(site.address, lang)}</span>
            <span className="shrink-0 ps-6">
              {lang === "ar" ? "الغردقة، البحر الأحمر، مصر" : lang === "ru" ? "Хургада, Красное море, Египет" : lang === "de" ? "Hurghada, Rotes Meer, Ägypten" : "Hurghada, Red Sea, Egypt"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
