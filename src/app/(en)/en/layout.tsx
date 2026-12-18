import type { Metadata } from "next";
import "@/app/globals.css";
import ThemeScript from "@/components/theme-script";
import { cairo, instrument, jakarta } from "@/lib/fonts";
import { homeMeta, dentistSchema } from "@/lib/meta";

export const metadata: Metadata = homeMeta("en");

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html data-theme="light" suppressHydrationWarning lang="en" dir="ltr" className={`${cairo.variable} ${jakarta.variable} ${instrument.variable}`}>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-porcelain antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema("en")) }}
        />
        {children}
      </body>
    </html>
  );
}
