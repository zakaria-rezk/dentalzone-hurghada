"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  CalendarX,
  Check,
  CircleOff,
  Droplet,
  Droplets,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Sun,
  Thermometer,
  Activity,
  MessageCircle,
} from "lucide-react";
import { services } from "@/lib/data";
import {
  questions,
  resultFor,
  secondReason,
  smileCheckCopy,
  type IconKey,
} from "@/lib/smile-check";
import { site, ui } from "@/lib/site";
import { t, type Lang } from "@/lib/types";

const icons: Record<IconKey, typeof Check> = {
  sun: Sun,
  check: Check,
  missing: CircleOff,
  crowded: ArrowLeftRight,
  bleed: Droplets,
  half: Droplet,
  pain: Thermometer,
  sometimes: Activity,
  recent: CalendarCheck,
  year: CalendarDays,
  long: CalendarX,
  unknown: HelpCircle,
};

const serviceTitle = (slug: string) => services.find((s) => s.slug === slug)?.title;

export default function SmileCheck({ lang, base }: { lang: Lang; base: string }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const total = questions.length;
  const q = questions[step];
  const result = done ? resultFor(answers) : null;
  const pct = done ? 100 : Math.round((step / total) * 100);

  const advance = () => {
    if (step === total - 1) setDone(true);
    else setStep((s) => s + 1);
    requestAnimationFrame(() => heading.current?.focus());
  };

  const pick = (questionId: string, answerId: string) => {
    setAnswers((a) => ({ ...a, [questionId]: answerId }));
    advance();
  };

  const back = () => {
    if (done) setDone(false);
    else setStep((s) => Math.max(0, s - 1));
    requestAnimationFrame(() => heading.current?.focus());
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setDone(false);
    requestAnimationFrame(() => heading.current?.focus());
  };

  const waHref = `https://wa.me/${site.whatsapp}`;

  return (
    <section id="smile-check" className="relative overflow-hidden bg-porcelain-2 py-16 lg:py-20">
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <div data-reveal className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span className="type-eyebrow text-ink/45">{t(smileCheckCopy.eyebrow, lang)}</span>
            </div>
            <h2 data-reveal className="mt-5 type-h2 text-ink">
              {t(smileCheckCopy.title, lang)}
            </h2>
            <p data-reveal className="mt-5 max-w-[34rem] text-[15px] leading-[1.9] text-ink/60">
              {t(smileCheckCopy.intro, lang)}
            </p>
          </div>

          <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-[2px] border border-line bg-surface">
          <div className="h-[2px] w-full bg-ink/10" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done ? total : step} aria-label={t(smileCheckCopy.eyebrow, lang)}>
            <div
              className="h-full bg-ember-500 transition-[width] duration-500 ease-out motion-reduce:transition-none"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={back}
                disabled={step === 0 && !done}
                className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[12px] font-medium text-ink/70 transition-colors hover:border-ember-500/50 hover:text-ink disabled:invisible"
              >
                <ArrowLeft className="h-3.5 w-3.5 rtl:hidden" />
                <ArrowRight className="hidden h-3.5 w-3.5 rtl:block" />
                {t(smileCheckCopy.back, lang)}
              </button>
              <span dir="ltr" className="tabular text-[12px] font-medium text-ink/40">
                {done ? `${total} / ${total}` : `${step + 1} / ${total}`}
              </span>
            </div>

            <div aria-live="polite" className="mt-6">
              {!done && q && (
                <div key={q.id}>
                  <h3
                    ref={heading}
                    tabIndex={-1}
                    className="max-w-[42rem] text-[clamp(1.25rem,2.6vw,1.7rem)] font-semibold leading-[1.5] text-ink outline-none"
                  >
                    {t(q.title, lang)}
                  </h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {q.answers.map((a) => {
                      const Icon = icons[a.icon];
                      const active = answers[q.id] === a.id;
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => pick(q.id, a.id)}
                          aria-pressed={active}
                          className={`group flex min-h-[4.5rem] items-center gap-3 rounded-[2px] border px-4 py-4 text-start transition-colors ${
                            active
                              ? "border-ember-500/60 bg-ember-500/[0.07]"
                              : "border-line bg-porcelain-2/50 hover:border-ember-500/45 hover:bg-ember-500/[0.05]"
                          }`}
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink/55 transition-colors group-hover:border-ember-500/40 group-hover:text-ember-500">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-[15px] font-medium leading-snug text-ink">
                            {t(a.label, lang)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {done && result && (
                <div>
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-ember-500" />
                    <span className="type-eyebrow text-ink/45">{t(smileCheckCopy.resultLabel, lang)}</span>
                  </div>
                  <h3
                    ref={heading}
                    tabIndex={-1}
                    className="mt-4 text-[clamp(1.35rem,3vw,2rem)] font-semibold leading-[1.35] text-ink outline-none"
                  >
                    {serviceTitle(result.lead) ? t(serviceTitle(result.lead)!, lang) : result.lead}
                  </h3>
                  <p className="mt-3 max-w-[40rem] text-[15px] leading-[1.9] text-ink/70">
                    {t(result.reason, lang)}
                  </p>

                  {result.secondary.length > 0 && (
                    <div className="mt-6 border-t border-line pt-5">
                      <span className="type-eyebrow text-ink/40">{t(smileCheckCopy.alsoLabel, lang)}</span>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {result.secondary.map((slug) => (
                          <li key={slug} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/70">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500" />
                            <span>
                              <span className="font-medium text-ink">
                                {serviceTitle(slug) ? t(serviceTitle(slug)!, lang) : slug}
                              </span>
                              <span className="text-ink/50"> — {t(secondReason[slug], lang)}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a href={`${base}#contact`} className="btn btn-ember w-full sm:w-auto">
                      {t(ui.bookLong, lang)}
                      <ArrowRight className="h-4 w-4 rtl:hidden" />
                      <ArrowLeft className="hidden h-4 w-4 rtl:block" />
                    </a>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-navy w-full sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t(ui.whatsappCta, lang)}
                    </a>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                    <p className="max-w-[34rem] text-[12px] leading-relaxed text-ink/45">
                      {t(smileCheckCopy.disclaimer, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={restart}
                      className="inline-flex items-center gap-2 text-[12px] font-medium text-ember-500 underline decoration-ember-500/40 underline-offset-4 hover:text-ember-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {t(smileCheckCopy.restart, lang)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}
