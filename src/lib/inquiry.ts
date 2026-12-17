import type { Lang } from "./types";

export type Inquiry = {
  name: string;
  phone: string;
  service: string;
  date: string;
  message: string;
  lang: Lang;
};

export type InquiryResult =
  | { mode: "whatsapp"; href: string; text: string }
  | { mode: "endpoint"; ok: boolean; message: string };

export function buildMessage(q: Inquiry): string {
  const L = q.lang === "ar";
  const lines = [
    L ? "استفسار موعد — Dental Zone" : "Appointment inquiry — Dental Zone",
    "",
    `${L ? "الاسم" : "Name"}: ${q.name}`,
    `${L ? "الهاتف" : "Phone"}: ${q.phone}`,
    `${L ? "الخدمة" : "Service"}: ${q.service}`,
  ];
  if (q.date) lines.push(`${L ? "موعد مقترح" : "Preferred date"}: ${q.date}`);
  if (q.message) lines.push("", `${L ? "الرسالة" : "Message"}: ${q.message}`);
  return lines.join("\n");
}

export function whatsappHref(text: string): string {
  return `https://wa.me/201090106425?text=${encodeURIComponent(text)}`;
}

/**
 * Integration-ready submit layer.
 *
 * This site ships with a WhatsApp hand-off only: nothing is transmitted by the
 * page itself, the visitor presses send inside WhatsApp.
 *
 * To wire a real backend later, set NEXT_PUBLIC_INQUIRY_ENDPOINT to an endpoint
 * that accepts `Inquiry` as JSON; the form will POST there instead of (or in
 * addition to) building the WhatsApp message, and will surface a failure instead
 * of pretending the request went through.
 */
export async function submitInquiry(q: Inquiry): Promise<InquiryResult> {
  const endpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT;
  const text = buildMessage(q);

  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(q),
      });
      if (!res.ok) return { mode: "endpoint", ok: false, message: `Request failed (${res.status})` };
      return { mode: "endpoint", ok: true, message: "sent" };
    } catch {
      return { mode: "endpoint", ok: false, message: "Network error" };
    }
  }

  return { mode: "whatsapp", href: whatsappHref(text), text };
}
