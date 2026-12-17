import type { Metadata } from "next";
import { site } from "./site";
import { langPath, type Lang } from "./types";

const OG = `${site.domain}/media/og.jpg`;

const titles: Record<Lang, string> = {
  ar: "Dental Zone | د. مكاريوس حشمت | الغردقة",
  en: "Dental Zone | Dr. Makarious Heshmat | Hurghada",
  ru: "Dental Zone | Д-р Макариус Хешмат | Хургада",
  de: "Dental Zone | Dr. Makarious Heshmat | Hurghada",
};

const descriptions: Record<Lang, string> = {
  ar: "عيادة Dental Zone بالغردقة - د. مكاريوس حشمت. رعاية متخصصة في زراعة الأسنان وتجميل الابتسامة والتقويم وطب أسنان الأطفال، لسكان الغردقة والزوار الدوليين.",
  en: "Dental Zone Clinic in Hurghada, Egypt led by Dr. Makarious Heshmat. Dental implants, cosmetic dentistry, orthodontics, and children's dentistry for local & international patients.",
  ru: "Стоматологическая клиника Dental Zone в Хургаде (Египет) под руководством д-ра Макариуса Хешмата: имплантация, эстетическая стоматология, ортодонтия и детская стоматология для жителей и гостей города.",
  de: "Zahnklinik Dental Zone in Hurghada, Ägypten, unter Leitung von Dr. Makarious Heshmat: Implantologie, ästhetische Zahnheilkunde, Kieferorthopädie und Kinderzahnheilkunde für Einheimische und Gäste.",
};

const locales: Record<Lang, string> = { ar: "ar_EG", en: "en_US", ru: "ru_RU", de: "de_DE" };

const alternates = {
  ar: "/",
  en: "/en",
  ru: "/ru",
  de: "/de",
  "x-default": "/",
};

export function homeMeta(lang: Lang): Metadata {
  const path = langPath(lang) || "/";
  return {
    metadataBase: new URL(site.domain),
    title: titles[lang],
    description: descriptions[lang],
    alternates: { canonical: path, languages: alternates },
    openGraph: {
      title: titles[lang],
      description: descriptions[lang],
      type: "website",
      siteName: "Dental Zone Hurghada",
      locale: locales[lang],
      url: path,
      images: [{ url: OG, width: 1638, height: 1638, alt: "Dental Zone — Dr. Makarious Heshmat, Hurghada" }],
    },
    twitter: { card: "summary_large_image", title: titles[lang], description: descriptions[lang], images: [OG] },
    robots: { index: true, follow: true },
    icons: { icon: "/icon.png", apple: "/icon.png" },
  };
}

export function serviceMeta(lang: Lang, slug: string, title: string, description: string): Metadata {
  const path = `${langPath(lang)}/services/${slug}`;
  return {
    metadataBase: new URL(site.domain),
    title: `${title} | Dental Zone ${lang === "ar" ? "الغردقة" : "Hurghada"}`,
    description,
    alternates: {
      canonical: path,
      languages: {
        ar: `/services/${slug}`,
        en: `/en/services/${slug}`,
        ru: `/ru/services/${slug}`,
        de: `/de/services/${slug}`,
        "x-default": `/services/${slug}`,
      },
    },
    openGraph: {
      title: `${title} | Dental Zone`,
      description,
      type: "article",
      locale: locales[lang],
      url: path,
      images: [{ url: OG, width: 1638, height: 1638, alt: title }],
    },
  };
}

export function dentistSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Dental Zone",
    alternateName: lang === "ar" ? "دينتال زون الغردقة" : "Dental Zone Hurghada",
    image: OG,
    telephone: site.phone.intl,
    url: `${site.domain}${langPath(lang)}`,
    priceRange: "$$",
    sameAs: site.socials.map((s) => s.url),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al Nasr Road, in front of Abo Ashra Market, above Mirna Pharmacy, first floor",
      addressLocality: "Hurghada",
      addressRegion: "Red Sea",
      addressCountry: "EG",
    },
    areaServed: [
      { "@type": "City", name: "Hurghada" },
      { "@type": "AdministrativeArea", name: "Red Sea Governorate" },
    ],
    founder: {
      "@type": "Person",
      name: "Dr. Makarious Heshmat",
      jobTitle: "Oral and Dental Surgeon",
      memberOf: "Egyptian Society of Dental Implantology",
    },
    medicalSpecialty: [
      "Dentistry",
      "Implant Dentistry",
      "Orthodontics",
      "Pediatric Dentistry",
      "Cosmetic Dentistry",
    ],
    availableService: [
      "Dental Implants & Oral Surgery",
      "Cosmetic Dentistry & Smile Makeovers",
      "Zirconia Crowns & Dental Restorations",
      "Composite Veneers",
      "Teeth Whitening",
      "Root Canal Treatment",
      "Orthodontics",
      "Children's Dentistry",
      "Wisdom Tooth Assessment & Care",
      "Dental Cleaning & Gum Care",
    ].map((name) => ({ "@type": "MedicalProcedure", name })),
  };
}
