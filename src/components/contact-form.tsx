"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle, Pencil } from "lucide-react";
import { services } from "@/lib/data";
import { form, site } from "@/lib/site";
import { t, type Lang } from "@/lib/types";
import { submitInquiry, type Inquiry } from "@/lib/inquiry";

type Errors = Partial<Record<"name" | "phone" | "message", string>>;

export default function ContactForm({ lang }: { lang: Lang }) {
  const [values, setValues] = useState({ name: "", phone: "", service: "", date: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<{ href: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er: Errors = {};
    if (values.name.trim().length < 2) er.name = t(form.errName, lang);
    const digits = values.phone.replace(/[^\d]/g, "");
    if (digits.length < 8 || digits.length > 15) er.phone = t(form.errPhone, lang);
    if (values.message.length > 600) er.message = t(form.errMessage, lang);
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    const payload: Inquiry = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      service: values.service || t(form.serviceDefault, lang),
      date: values.date,
      message: values.message.trim(),
      lang,
    };
    const res = await submitInquiry(payload);
    setBusy(false);
    if (res.mode === "whatsapp") setResult({ href: res.href, text: res.text });
  };

  const field =
    "w-full rounded-[2px] border border-navy-800/15 bg-white px-3.5 py-2.5 text-[13px] text-navy-900 outline-none transition-colors placeholder:text-navy-800/30 focus:border-ember-500";

  return (
    <div className="rounded-[2px] border border-navy-800/10 bg-white/70 p-5 sm:p-7">
      <h3 className="text-[1.05rem] font-semibold text-navy-900">{t(form.title, lang)}</h3>
      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{t(form.intro, lang)}</p>

      {!result ? (
        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-3.5">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className="mb-1 block text-[11.5px] font-medium text-navy-800/70">
                {t(form.name, lang)} <span className="text-ember-500">*</span>
              </label>
              <input
                id="cf-name"
                value={values.name}
                onChange={set("name")}
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "cf-name-err" : undefined}
                className={field}
                placeholder={lang === "ar" ? "اسمك الكامل" : "Your full name"}
              />
              {errors.name && (
                <p id="cf-name-err" className="mt-1 text-[11px] text-red-600">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="cf-phone" className="mb-1 block text-[11.5px] font-medium text-navy-800/70">
                {t(form.phone, lang)} <span className="text-ember-500">*</span>
              </label>
              <input
                id="cf-phone"
                value={values.phone}
                onChange={set("phone")}
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "cf-phone-err" : undefined}
                className={field}
                placeholder="+20 10 0000 0000"
              />
              {errors.phone && (
                <p id="cf-phone-err" className="mt-1 text-[11px] text-red-600">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="cf-service" className="mb-1 block text-[11.5px] font-medium text-navy-800/70">
              {t(form.service, lang)}
            </label>
            <select id="cf-service" value={values.service} onChange={set("service")} className={field}>
              <option value="">{`-- ${t(form.serviceDefault, lang)} --`}</option>
              {services.map((s) => (
                <option key={s.slug} value={t(s.title, lang)}>
                  {t(s.title, lang)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cf-date" className="mb-1 block text-[11.5px] font-medium text-navy-800/70">
              {t(form.date, lang)}
            </label>
            <input id="cf-date" type="date" value={values.date} onChange={set("date")} className={field} />
          </div>

          <div>
            <label htmlFor="cf-message" className="mb-1 block text-[11.5px] font-medium text-navy-800/70">
              {t(form.message, lang)}
            </label>
            <textarea
              id="cf-message"
              value={values.message}
              onChange={set("message")}
              rows={3}
              maxLength={620}
              aria-invalid={!!errors.message}
              className={`${field} resize-none`}
              placeholder={lang === "ar" ? "اكتب استفسارك باختصار" : "Tell us briefly what you need"}
            />
            {errors.message && <p className="mt-1 text-[11px] text-red-600">{errors.message}</p>}
          </div>

          <button type="submit" disabled={busy} className="btn btn-ember w-full disabled:opacity-70">
            <MessageCircle className="h-4 w-4" />
            {t(form.submit, lang)}
          </button>
          <p className="text-center text-[10.5px] leading-relaxed text-navy-800/40">{t(form.note, lang)}</p>
        </form>
      ) : (
        <div className="mt-5">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-navy-900">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ember-500/15 text-ember-600">
              <Check className="h-3.5 w-3.5" />
            </span>
            {t(form.readyTitle, lang)}
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-muted">{t(form.readyBody, lang)}</p>

          <pre
            dir="auto"
            className="mt-4 max-h-52 overflow-auto whitespace-pre-wrap rounded-[2px] border border-navy-800/10 bg-porcelain p-3 text-[12px] leading-relaxed text-navy-800/80"
          >
            {result.text}
          </pre>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={result.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ember flex-1 !py-2.5 !text-[12px]"
            >
              <MessageCircle className="h-4 w-4" />
              {t(form.openWhatsApp, lang)}
            </a>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(result.text);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1800);
                } catch {
                  setCopied(false);
                }
              }}
              className="btn btn-outline-dark !px-4 !py-2.5 !text-[12px]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? t(form.copied, lang) : t(form.copy, lang)}
            </button>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="btn btn-outline-dark !px-4 !py-2.5 !text-[12px]"
            >
              <Pencil className="h-3.5 w-3.5" />
              {t(form.edit, lang)}
            </button>
          </div>
          <p className="mt-3 text-[10.5px] leading-relaxed text-navy-800/40">{t(form.privacy, lang)}</p>
        </div>
      )}
    </div>
  );
}
