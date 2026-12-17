"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { markReady, prefersReduced } from "@/lib/ready";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = sessionStorage.getItem("dz-preloaded");
    if (seen || prefersReduced()) {
      setDone(true);
      markReady();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          sessionStorage.setItem("dz-preloaded", "1");
          setDone(true);
          markReady();
        },
      });

      tl.fromTo(
        "[data-pre-mark]",
        { scale: 0.82, opacity: 0, rotate: -6 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.7, ease: "expo.out" },
      )
        .fromTo(
          "[data-pre-rule]",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: "power2.inOut" },
          "-=0.55",
        )
        .fromTo(
          "[data-pre-word]",
          { yPercent: 110 },
          { yPercent: 0, duration: 0.5, stagger: 0.05, ease: "expo.out" },
          "-=0.6",
        )
        .to("[data-pre-inner]", { opacity: 0, duration: 0.3 }, "+=0.08")
        .to(
          "[data-pre-panel]",
          { yPercent: -100, duration: 0.8, ease: "expo.inOut", stagger: 0.05 },
          "-=0.15",
        )
        .set(root.current, { display: "none" });
    }, root);

    const failsafe = window.setTimeout(() => {
      sessionStorage.setItem("dz-preloaded", "1");
      setDone(true);
      markReady();
    }, 4200);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      data-pre
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-porcelain"
      aria-hidden="true"
    >
      <div className="absolute inset-0 flex">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            data-pre-panel
            className="h-full flex-1 bg-porcelain"
            style={{ borderInlineEnd: i < 3 ? "1px solid rgba(3,38,78,0.05)" : undefined }}
          />
        ))}
      </div>
      <div data-pre-inner className="relative z-10 flex flex-col items-center px-6">
        <div data-pre-mark className="relative h-16 w-16 md:h-20 md:w-20">
          <Image
            src="/media/logo-mark.png"
            alt=""
            fill
            sizes="80px"
            className="object-contain"
            priority
          />
        </div>
        <div
          data-pre-rule
          className="mt-6 h-px w-40 origin-center bg-ember-500/70 md:w-56"
        />
        <div className="mt-5 overflow-hidden">
          <div data-pre-word className="type-eyebrow text-navy-900/55">
            Dental Zone — Hurghada
          </div>
        </div>
      </div>
    </div>
  );
}
