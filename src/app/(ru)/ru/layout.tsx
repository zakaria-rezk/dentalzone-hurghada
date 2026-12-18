import type { Metadata } from "next";
import "@/app/globals.css";
import ThemeScript from "@/components/theme-script";
import { cairo, instrument, jakarta } from "@/lib/fonts";
import { dentistSchema, homeMeta } from "@/lib/meta";
import type { Lang } from "@/lib/types";

export const metadata: Metadata = homeMeta("ru");

export default function RuLayout({ children }: { children: React.ReactNode }) {
  const lang: Lang = "ru";
  return (
    <html data-theme="light" suppressHydrationWarning lang={lang} dir="ltr" className={`${cairo.variable} ${jakarta.variable} ${instrument.variable}`}>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-porcelain antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema(lang)) }}
        />
        {children}
      </body>
    </html>
  );
}
