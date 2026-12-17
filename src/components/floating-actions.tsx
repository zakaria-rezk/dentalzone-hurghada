"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { t, type Lang } from "@/lib/types";
import { ui } from "@/lib/site";

export default function FloatingActions({ lang }: { lang: Lang }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 end-4 z-40 flex items-center gap-2 transition-all duration-500 lg:hidden [padding-bottom:env(safe-area-inset-bottom)] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a
        href={`tel:${site.phone.intl}`}
        aria-label={t(ui.call, lang)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-800/15 bg-white text-navy-900 shadow-lg"
      >
        <Phone className="h-4 w-4" />
      </a>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t(ui.whatsapp, lang)}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ember-500 text-white shadow-xl"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
