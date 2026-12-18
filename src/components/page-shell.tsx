import MotionProvider from "./motion-provider";
import Preloader from "./preloader";
import Nav from "./nav";
import Hero from "./hero";
import { About, Philosophy, Pillars, SocialBand } from "./sections-top";
import LeadDoctor from "./lead-doctor";
import ServicesRun from "./services-run";
import Cases from "./cases";
import Videos from "./videos";
import Team from "./team";
import { Area, Guide, International, Technology } from "./sections-mid";
import Reviews from "./reviews";
import SmileCheck from "./smile-check";
import Gallery from "./gallery";
import Faq from "./faq";
import Contact from "./contact";
import Footer from "./footer";
import FloatingActions from "./floating-actions";
import { LANGS, langPath, type Lang } from "@/lib/types";

export default function PageShell({ lang }: { lang: Lang }) {
  const base = langPath(lang);
  const switcher = LANGS.map((l) => ({ lang: l, href: langPath(l) || "/" }));
  return (
    <>
      <MotionProvider />
      <Preloader />
      <Nav lang={lang} base={base} switcher={switcher} />
      <main>
        <Hero lang={lang} />
        <Pillars lang={lang} />
        <About lang={lang} />
        <LeadDoctor lang={lang} />
        <Philosophy lang={lang} />
        <ServicesRun lang={lang} base={base} />
        <SmileCheck lang={lang} base={base} />
        <Cases lang={lang} />
        <Videos lang={lang} />
        <Team lang={lang} base={base} />
        <Technology lang={lang} />
        <Guide lang={lang} />
        <International lang={lang} />
        <Area lang={lang} />
        <Reviews lang={lang} />
        <SocialBand lang={lang} />
        <Gallery lang={lang} />
        <Faq lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} base={base} switcher={switcher} />
      <FloatingActions lang={lang} />
    </>
  );
}
