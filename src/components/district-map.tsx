"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { map, site } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

type Props = { lang: Lang };

const NAVY = "#03264E";
const EMBER = "#FD780F";
const SAND = "#F3EDE3";
const PORCELAIN = "#FAF7F2";
const LINE = "rgba(3,38,78,0.5)";

/** which landmark each step lights up */
const FOCUS = [
  ["road"],
  ["market"],
  ["sewedy"],
  ["pharmacy", "clinic"],
] as const;

/** the walk: market door → across the road → clinic entrance → up to the first floor */
const ROUTE =
  "M225 566 L225 470 Q225 452 243 452 L243 452 L243 430 M243 430 L243 322";

export default function DistrictMap({ lang }: Props) {
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [len, setLen] = useState(0);
  const [marker, setMarker] = useState({ x: 225, y: 566 });
  const host = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const seen = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setReduced(true);
    const el = host.current;
    if (!el || reduce) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) seen.current = true;
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    const id = window.setInterval(() => {
      if (!seen.current || held) return;
      setStep((s) => (s + 1) % FOCUS.length);
    }, 4200);

    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [held]);

  useEffect(() => {
    const p = path.current;
    if (!p) return;
    const total = p.getTotalLength();
    setLen(total);
    const at = p.getPointAtLength(total * (reduced ? 1 : (step + 1) / FOCUS.length));
    setMarker({ x: at.x, y: at.y });
  }, [step, reduced]);

  const on = (key: string) => (FOCUS[step] as readonly string[]).includes(key);
  const op = (key: string) => (reduced || on(key) ? 1 : 0.68);

  const pick = (i: number) => {
    setStep(i);
    setHeld(true);
    window.setTimeout(() => setHeld(false), 10000);
  };

  const walked = reduced ? 1 : (step + 1) / FOCUS.length;

  return (
    <div ref={host} className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-[3px] border border-navy-800/10 bg-porcelain shadow-[0_40px_90px_-70px_rgba(3,38,78,0.75)]">
          <svg viewBox="0 0 600 800" className="h-auto w-full lg:h-[600px]" role="img" aria-label={t(map.mapAlt, lang)}>
            <defs>
              <linearGradient id="dm-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#E9DCC6" />
                <stop offset="1" stopColor={PORCELAIN} />
              </linearGradient>
              <linearGradient id="dm-asphalt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#C6B294" />
                <stop offset="1" stopColor="#B5A183" />
              </linearGradient>
              <linearGradient id="dm-glass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="1" stopColor="#EDE3D3" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="dm-warm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFF0D8" />
                <stop offset="1" stopColor="#FFE0B4" />
              </linearGradient>
              <linearGradient id="dm-awning" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={EMBER} />
                <stop offset="1" stopColor="#E0660A" />
              </linearGradient>
              <radialGradient id="dm-shoplight" cx="0.5" cy="0.1" r="0.9">
                <stop offset="0" stopColor="#FFE9C4" stopOpacity="0.95" />
                <stop offset="0.7" stopColor="#FFF6E6" stopOpacity="0.6" />
                <stop offset="1" stopColor="#FFFBF4" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="dm-glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor={EMBER} stopOpacity="0.28" />
                <stop offset="1" stopColor={EMBER} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* ---------- sky + distance ---------- */}
            <rect width="600" height="800" fill={PORCELAIN} />
            <rect width="600" height="190" fill="url(#dm-sky)" />
            <g opacity="0.5">
              <path d="M0 150h48v40H0zM64 132h30v58H64zM110 156h54v34h-54z" fill={SAND} />
              <path d="M470 140h44v50h-44zM528 150h40v40h-40zM566 128h34v62h-34z" fill={SAND} />
            </g>
            {/* distant palms */}
            <g stroke={NAVY} strokeOpacity="0.18" strokeWidth="2" fill="none">
              <path d="M44 190v-52" />
              <path d="M44 138c-14-6-24-4-30 2M44 138c14-6 24-4 30 2M44 138c-8-14-6-24 0-30M44 138c8-14 6-24 0-30" />
              <path d="M560 190v-44" />
              <path d="M560 146c-12-6-22-4-28 2M560 146c12-6 22-4 28 2M560 146c-6-12-4-22 0-28M560 146c6-12 4-22 0-28" />
            </g>

            {/* second row behind, for depth */}
            <g opacity="0.55">
              <rect x="20" y="212" width="86" height="220" fill={SAND} stroke={LINE} strokeWidth="1.4" />
              <rect x="30" y="228" width="18" height="20" fill={NAVY} fillOpacity="0.08" />
              <rect x="58" y="228" width="18" height="20" fill={NAVY} fillOpacity="0.08" />
              <rect x="30" y="264" width="18" height="20" fill={NAVY} fillOpacity="0.08" />
              <rect x="58" y="264" width="18" height="20" fill={NAVY} fillOpacity="0.08" />
              <rect x="30" y="300" width="18" height="20" fill={NAVY} fillOpacity="0.08" />
              <rect x="58" y="300" width="18" height="20" fill={NAVY} fillOpacity="0.08" />
              <rect x="20" y="352" width="86" height="80" fill="#FFFFFF" fillOpacity="0.75" stroke={LINE} strokeWidth="1.4" />
            </g>

            <g opacity="0.5">
              <ellipse cx="252" cy="432" rx="140" ry="9" fill={NAVY} fillOpacity="0.16" />
              <ellipse cx="484" cy="432" rx="86" ry="8" fill={NAVY} fillOpacity="0.14" />
              <ellipse cx="225" cy="758" rx="132" ry="9" fill={NAVY} fillOpacity="0.14" />
            </g>

            {/* ---------- the clinic building ---------- */}
            <g style={{ transition: "opacity 600ms ease" }} opacity={op("clinic")}>
              {/* body */}
              <rect x="118" y="150" width="268" height="282" fill="#FFFBF4" stroke={LINE} strokeWidth="2" />
              <rect x="118" y="150" width="268" height="282" fill="url(#dm-glass)" opacity="0.5" />
              {/* parapet + roof kit */}
              <rect x="110" y="140" width="284" height="14" rx="2" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
              <g stroke={LINE} strokeWidth="1.6" fill="#FFFFFF">
                <rect x="142" y="116" width="26" height="24" rx="3" />
                <rect x="330" y="120" width="34" height="20" rx="3" />
              </g>
              <path d="M196 140v-10h10v10" stroke={LINE} strokeWidth="1.6" fill="none" />
              {/* second floor */}
              {[142, 196, 250, 304, 340].map((x) => (
                <g key={`f2${x}`}>
                  <rect x={x} y="176" width="26" height="34" rx="2" fill={NAVY} fillOpacity="0.09" stroke={LINE} strokeWidth="1.2" />
                  <line x1={x + 13} y1="176" x2={x + 13} y2="210" stroke={LINE} strokeWidth="1" />
                </g>
              ))}
              <rect x="136" y="222" width="232" height="4" rx="2" fill={NAVY} fillOpacity="0.12" />
              {/* first floor: the clinic */}
              <rect x="126" y="232" width="252" height="92" fill="url(#dm-warm)" opacity="0.85" />
              {[142, 196, 250, 304, 348].map((x, i) => (
                <rect
                  key={`f1${x}`}
                  x={x}
                  y="248"
                  width="26"
                  height="40"
                  rx="2"
                  fill={i % 2 === 0 ? "#FFF3DF" : "#FFFFFF"}
                  fillOpacity={i % 2 === 0 ? 0.95 : 0.75}
                  stroke={LINE}
                  strokeWidth="1.2"
                />
              ))}
              {/* clinic sign board */}
              <rect x="196" y="296" width="112" height="24" rx="3" fill={NAVY} />
              <text x="252" y="312" textAnchor="middle" fontSize="13" letterSpacing="1.4" fill="#FFFFFF" fontFamily="var(--font-sans, sans-serif)">
                DENTAL ZONE
              </text>
              <g>
                <rect x="126" y="236" width="112" height="17" rx="2" fill={NAVY} fillOpacity="0.82" />
                <text x="182" y="249" textAnchor="middle" fontSize="10.5" letterSpacing="0.8" fill="#FFFFFF">
                  {t(map.floors, lang)}
                </text>
              </g>
              {on("clinic") && (
                <rect x="120" y="146" width="264" height="286" fill="none" stroke={EMBER} strokeWidth="3" rx="2" />
              )}
            </g>

            {/* ---------- Mirna Pharmacy (ground floor) ---------- */}
            <g style={{ transition: "opacity 600ms ease" }} opacity={op("pharmacy")}>
              <rect x="118" y="352" width="268" height="80" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
              <rect x="118" y="352" width="268" height="12" fill={SAND} />
              {/* shopfront glass + door */}
              <rect x="132" y="374" width="150" height="50" fill="#FFFFFF" fillOpacity="0.85" stroke={LINE} strokeWidth="1.4" />
              <line x1="207" y1="374" x2="207" y2="424" stroke={LINE} strokeWidth="1.2" />
              <rect x="296" y="374" width="34" height="50" fill={SAND} stroke={LINE} strokeWidth="1.4" />
              {/* green cross + sign */}
              <rect x="342" y="368" width="34" height="34" rx="6" fill="#2E7D5B" />
              <path d="M359 376v18M350 385h18" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round" />
              <text x="196" y="368" textAnchor="middle" fontSize="12.5" letterSpacing="0.6" fill={NAVY} fillOpacity="0.72" fontWeight="600">
                {t(map.pharmacy, lang)}
              </text>
              {on("pharmacy") && <rect x="118" y="352" width="268" height="80" fill="none" stroke={EMBER} strokeWidth="3" />}
            </g>

            {/* ---------- El Sewedy Electric ---------- */}
            <g style={{ transition: "opacity 600ms ease" }} opacity={op("sewedy")}>
              <rect x="404" y="196" width="160" height="236" fill="#FBF5EA" stroke={LINE} strokeWidth="2" />
              <rect x="398" y="186" width="172" height="12" rx="2" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
              {/* dark glass grid */}
              {[212, 258, 304, 350].map((y) => (
                <g key={`sw${y}`}>
                  <rect x="416" y={y} width="136" height="30" rx="2" fill={NAVY} fillOpacity="0.1" stroke={LINE} strokeWidth="1.2" />
                  <line x1="484" y1={y} x2="484" y2={y + 30} stroke={LINE} strokeWidth="1" />
                </g>
              ))}
              {/* sign band + bolt */}
              <rect x="404" y="196" width="160" height="0.5" />
              <path d="M482 400l-18 34h16l-6 26 24-38h-16z" fill={EMBER} fillOpacity={on("sewedy") ? 1 : 0.65} />
              <text x="484" y="386" textAnchor="middle" fontSize="14" letterSpacing="0.4" fill={NAVY} fillOpacity="0.7">
                {t(map.sewedyTop, lang)}
              </text>
              <text x="484" y="402" textAnchor="middle" fontSize="14" letterSpacing="0.4" fill={NAVY} fillOpacity="0.7">
                {t(map.sewedyBottom, lang)}
              </text>
              {on("sewedy") && <rect x="400" y="192" width="168" height="240" fill="none" stroke={EMBER} strokeWidth="3" rx="2" />}
            </g>

            {/* ---------- the road ---------- */}
            <g style={{ transition: "opacity 600ms ease" }} opacity={op("road")}>
              <rect x="0" y="432" width="600" height="98" fill="url(#dm-asphalt)" />
              <rect x="0" y="432" width="600" height="7" fill="#FFFDF8" />
              <rect x="0" y="523" width="600" height="7" fill="#FFFDF8" />
              <line x1="0" y1="481" x2="600" y2="481" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="4" strokeDasharray="26 20" />
              <text x="300" y="462" textAnchor="middle" fontSize="15" letterSpacing="3" fill={NAVY} fillOpacity="0.42">
                {t(map.road, lang)}
              </text>
              {/* a car, for scale */}
              <g stroke={LINE} strokeWidth="1.6">
                <rect x="418" y="488" width="92" height="26" rx="7" fill="#FFFFFF" />
                <path d="M436 488l10-14h40l10 14" fill="#FFFFFF" />
                <circle cx="440" cy="516" r="7" fill={NAVY} fillOpacity="0.25" />
                <circle cx="490" cy="516" r="7" fill={NAVY} fillOpacity="0.25" />
              </g>
              {/* kerb lamp */}
              <g stroke={LINE} strokeWidth="2" fill="none">
                <path d="M78 523v-64q0-8 8-8h18" />
                <circle cx="106" cy="451" r="5" fill={EMBER} stroke="none" />
              </g>
              {on("road") && <rect x="0" y="432" width="600" height="98" fill="none" stroke={EMBER} strokeWidth="3" />}
            </g>

            {/* ---------- Abo Ashra Market ---------- */}
            <g style={{ transition: "opacity 600ms ease" }} opacity={op("market")}>
              <rect x="96" y="560" width="258" height="196" fill="#FFFBF4" stroke={LINE} strokeWidth="2" />
              {/* sign */}
              <rect x="96" y="560" width="258" height="34" fill={NAVY} fillOpacity="0.9" />
              <text x="225" y="583" textAnchor="middle" fontSize="15" letterSpacing="1" fill="#FFFFFF">
                {t(map.market, lang)}
              </text>
              <text x="225" y="606" textAnchor="middle" fontSize="11.5" letterSpacing="1.6" fill={NAVY} fillOpacity="0.45">
                {t(map.marketSub, lang)}
              </text>
              {/* awning with scalloped edge */}
              <path d="M104 620h242v34H104z" fill="url(#dm-awning)" />
              {[104, 134, 164, 194, 224, 254, 284, 314].map((x) => (
                <path key={x} d={`M${x} 620h15v34h-15z`} fill="#FFFFFF" fillOpacity="0.5" />
              ))}
              {[104, 134, 164, 194, 224, 254, 284, 314].map((x) => (
                <path key={`s${x}`} d={`M${x} 654a7.5 7.5 0 0 0 15 0z`} fill="#E0660A" />
              ))}
              <rect x="116" y="654" width="218" height="90" fill="url(#dm-shoplight)" />
              {/* open front with produce */}
              <rect x="116" y="666" width="218" height="78" fill="#FBF6EE" stroke={LINE} strokeWidth="1.4" />
              {[130, 186, 242, 298].map((x) => (
                <g key={`cr${x}`}>
                  <rect x={x} y="700" width="44" height="30" rx="2" fill={SAND} stroke={LINE} strokeWidth="1.3" />
                  <circle cx={x + 12} cy="700" r="6" fill={EMBER} fillOpacity="0.85" />
                  <circle cx={x + 24} cy="698" r="6" fill="#2E7D5B" fillOpacity="0.7" />
                  <circle cx={x + 34} cy="700" r="6" fill={EMBER} fillOpacity="0.6" />
                </g>
              ))}
              <rect x="116" y="666" width="218" height="16" fill={NAVY} fillOpacity="0.06" />
              {on("market") && <rect x="96" y="560" width="258" height="196" fill="none" stroke={EMBER} strokeWidth="3" />}
            </g>

            {/* ---------- pavement + foreground ---------- */}
            <rect x="0" y="530" width="600" height="22" fill="#FFFDF8" />
            <g stroke={LINE} strokeWidth="1.2" opacity="0.5">
              {[20, 90, 160, 230, 300, 370, 440, 510, 580].map((x) => (
                <line key={x} x1={x} y1="530" x2={x - 8} y2="552" />
              ))}
            </g>
            <rect x="0" y="756" width="600" height="44" fill={SAND} opacity="0.65" />

            {/* ---------- the walk ---------- */}
            <g>
              <path
                ref={path}
                d={ROUTE}
                fill="none"
                stroke={EMBER}
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeDasharray={len ? len : undefined}
                strokeDashoffset={len ? len * (1 - walked) : 0}
                style={{ transition: "stroke-dashoffset 900ms cubic-bezier(.4,.1,.2,1)" }}
              />
              <path d={ROUTE} fill="none" stroke={EMBER} strokeOpacity="0.2" strokeWidth="9" strokeLinecap="round" strokeDasharray="2 12" />
              <path d="M243 430 L243 322" fill="none" stroke={EMBER} strokeWidth="2.6" strokeDasharray="5 6" strokeLinecap="round" />
              <circle cx="225" cy="566" r="7" fill={EMBER} />
              <g opacity={step === 0 || reduced ? 1 : 0.55} style={{ transition: "opacity 500ms ease" }}>
                <line x1="162" y1="624" x2="219" y2="573" stroke={EMBER} strokeWidth="1.6" strokeDasharray="3 4" />
                <rect x="34" y="612" width="128" height="25" rx="12.5" fill={NAVY} />
                <text x="98" y="629" textAnchor="middle" fontSize="12.5" fill="#FFFFFF" letterSpacing="0.4">
                  {t(map.youAreHere, lang)}
                </text>
              </g>
              <circle cx="225" cy="566" r="13" fill={EMBER} fillOpacity="0.18" />
              <g transform={`translate(${marker.x} ${marker.y})`} style={{ transition: "transform 900ms cubic-bezier(.4,.1,.2,1)" }}>
                <circle r="12" fill={EMBER} fillOpacity="0.16" />
                <circle r="6" fill="#FFFFFF" stroke={EMBER} strokeWidth="3" />
              </g>
              <circle cx="243" cy="322" r="5" fill={EMBER} />
            </g>

            {/* ---------- the pin ---------- */}
            <g style={{ transition: "transform 700ms cubic-bezier(.2,.8,.2,1)" }} transform={on("clinic") ? "translate(0,-8) scale(0.88)" : "scale(0.88)"} transform-origin="243 120">
              <circle cx="243" cy="118" r="46" fill="url(#dm-glow)" />
              <path d="M243 74c-19 0-34 15-34 34 0 25 34 58 34 58s34-33 34-58c0-19-15-34-34-34z" fill={EMBER} />
              <circle cx="243" cy="108" r="15" fill="#FFFFFF" />
              <path
                d="M236 101c2-3 5-4 7-4s5 1 7 4c1 2 1 5 0 8-1 4-2 7-3 9-1 2-2 2-3 0l-1-4c0-1-1-1-1 0l-1 4c-1 2-2 2-3 0-1-2-2-5-3-9-1-3-1-6 1-8z"
                fill={EMBER}
              />
            </g>

            {/* foreground palms */}
            <g stroke={NAVY} strokeOpacity="0.5" strokeWidth="3" fill="none">
              <path d="M38 800c6-40 8-70 4-96" />
              <path d="M42 704c-18-10-32-8-40 0M42 704c18-10 32-8 40 0M42 704c-10-18-8-32 0-40M42 704c10-18 8-32 0-40" />
            </g>
            <g stroke={NAVY} strokeOpacity="0.35" strokeWidth="2" fill="none">
              <path d="M566 800c-4-34-6-60-4-82" />
              <path d="M562 718c-14-8-24-6-32 0M562 718c14-8 24-6 32 0M562 718c-8-14-6-24 0-32" />
            </g>

            {/* compass */}
            <g opacity="0.45">
              <circle cx="556" cy="726" r="20" fill="#FFFFFF" fillOpacity="0.6" stroke={LINE} />
              <path d="M556 712l6 18-6-4-6 4z" fill={NAVY} fillOpacity="0.6" />
              <text x="556" y="706" textAnchor="middle" fontSize="11" fill={NAVY} fillOpacity="0.6">N</text>
            </g>
          </svg>

          <a
            href={site.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-navy-900/15 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-navy-900 shadow-[0_10px_24px_-18px_rgba(3,38,78,0.9)] backdrop-blur"
          >
            {t(map.openMaps, lang)}
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-navy-900/35">
          <span>{t(map.illustrationNote, lang)}</span>
          <span dir="ltr">Dental Zone · Hurghada</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:col-span-5">
        <ol className="space-y-2">
          {map.steps.map((s, i) => {
            const active = i === step;
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  className={`flex w-full items-start gap-3 rounded-[3px] border p-3.5 text-start transition-all duration-500 ${
                    active
                      ? "border-ember-500/50 bg-white shadow-[0_18px_40px_-30px_rgba(3,38,78,0.55)]"
                      : "border-navy-900/10 bg-white/45 hover:border-navy-900/20"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors duration-500 ${
                      active ? "bg-ember-500 text-white" : "bg-navy-900/8 text-navy-900/50"
                    }`}
                    dir="ltr"
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-[13px] font-semibold ${active ? "text-navy-900" : "text-navy-900/70"}`}>
                      {t(s.title, lang)}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-navy-900/50">{t(s.body, lang)}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="rounded-[3px] border border-navy-800/10 bg-sand/60 p-4">
          <div className="type-eyebrow text-navy-900/40">{t(map.touristTitle, lang)}</div>
          <p className="mt-2 text-[12px] leading-relaxed text-navy-900/60">{t(map.touristBody, lang)}</p>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${site.phone.intl}`}
            className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-navy-900/12 bg-white/70 px-3 py-3 text-[12px] font-semibold text-navy-900 transition-colors hover:border-navy-900/25"
          >
            <Phone className="h-3.5 w-3.5 text-ember-500" />
            {t(map.call, lang)}
          </a>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-ember-500 px-3 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-ember-600"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {t(map.whatsapp, lang)}
          </a>
        </div>
      </div>
    </div>
  );
}
