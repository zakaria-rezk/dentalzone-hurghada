import type { L } from "./types";

export const site = {
  domain: "https://www.dentalzonehurghada.com",
  name: "Dental Zone",
  fullName: { ar: "Dental Zone – د. مكاريوس حشمت", en: "Dental Zone – Dr. Makarious Heshmat" },
  tagline: { ar: "د. مكاريوس حشمت • الغردقة", en: "Dr. Makarious Heshmat • Hurghada" },
  phone: { display: "01090106425", intl: "+201090106425", pretty: "+20 109 010 6425" },
  whatsapp: "201090106425",
  city: { ar: "الغردقة — طريق النصر", en: "Hurghada — Al Nasr Road" },
  maps: "https://maps.app.goo.gl/Gt4qxdE8VeGPPfPf8",
  mapsEmbed: "https://maps.google.com/maps?q=Dental%20Zone%20Hurghada%20Al%20Nasr%20Road&z=15&output=embed",
  address: {
    ar: "الغردقة - طريق النصر - أمام أبو عشرة ماركت - بجوار السويدي إليكتريك - أعلى صيدلية ميرنا - الدور الأول علوي.",
    en: "Hurghada – Al Nasr Road – In front of Abo Ashra Market – Next to El Sewedy Electric – Above Mirna Pharmacy – First Floor.",
  },
  addressLines: {
    ar: ["أمام أبو عشرة ماركت", "بجوار السويدي إليكتريك", "أعلى صيدلية ميرنا", "الدور الأول علوي"],
    en: ["In front of Abo Ashra Market", "Next to El Sewedy Electric", "Above Mirna Pharmacy", "First Floor"],
  },
  socials: [
    {
      id: "facebook",
      name: "Facebook",
      handle: "@dentalzone.hurghada",
      url: "https://www.facebook.com/share/1DrR9ap3ut/?mibextid=wwXIfr",
      note: { ar: "صفحة العيادة الرسمية", en: "Official Clinic Page" },
    },
    {
      id: "instagram",
      name: "Instagram",
      handle: "@dental_zone.drmakarios_heshmat",
      url: "https://www.instagram.com/dental_zone.drmakarios_heshmat?stkn=MXE1Y2dqcmo5djVsdw==",
      note: { ar: "يوميات وحالات قبل وبعد", en: "Daily cases & before/after" },
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@dentalzone.hurghada",
      url: "https://www.tiktok.com/@dentalzone.hurghada?_r=1&_t=ZS-9A3J4UtXU60",
      note: { ar: "فيديوهات ونصائح سريعة", en: "Quick videos & dental tips" },
    },
  ],
};

export const nav: { id: string; label: L; href: string; wide?: boolean }[] = [
  { id: "home", label: { ar: "الرئيسية", en: "Home" }, href: "#top" },
  { id: "about", label: { ar: "عن العيادة", en: "About" }, href: "#about" },
  { id: "lead", label: { ar: "د. مكاريوس", en: "Dr. Makarious" }, href: "#dr-makarious" },
  { id: "services", label: { ar: "خدماتنا", en: "Services" }, href: "#services" },
  { id: "cases", label: { ar: "قبل وبعد", en: "Before & After" }, href: "#cases" },
  { id: "videos", label: { ar: "فيديوهات", en: "Videos" }, href: "#videos", wide: true },
  { id: "team", label: { ar: "الفريق الطبي", en: "Team" }, href: "#team", wide: true },
  { id: "contact", label: { ar: "تواصل معنا", en: "Contact" }, href: "#contact" },
];

export const ui = {
  book: { ar: "احجز موعدك", en: "Book Appointment" },
  bookLong: { ar: "احجز موعد استشارتك", en: "Book Your Consultation" },
  bookService: { ar: "احجز استشارة", en: "Book a consultation" },
  whatsapp: { ar: "واتساب", en: "WhatsApp" },
  whatsappCta: { ar: "راسلنا على واتساب", en: "Message us on WhatsApp" },
  call: { ar: "اتصل الآن", en: "Call now" },
  inquire: { ar: "طلب استفسار", en: "Inquire Service" },
  close: { ar: "إغلاق", en: "Close" },
  prev: { ar: "السابق", en: "Previous" },
  next: { ar: "التالي", en: "Next" },
  all: { ar: "الكل", en: "All" },
  langSwitch: { ar: "English", en: "عربي" },
  langSwitchLabel: { ar: "التحويل إلى اللغة الإنجليزية", en: "Switch to Arabic" },
  menu: { ar: "القائمة", en: "Menu" },
  openInMaps: { ar: "فتح الموقع في خرائط جوجل", en: "Open Location in Google Maps" },
  seeService: { ar: "تفاصيل الخدمة", en: "Service details" },
  theme: { ar: "الوضع الليلي", en: "Dark mode", ru: "Тёмная тема", de: "Dunkelmodus" },
};

export const hero = {
  eyebrow: { ar: "الغردقة، البحر الأحمر، مصر", en: "Hurghada, Red Sea, Egypt" },
  kicker: { ar: "طب وجراحة وتجميل الأسنان", en: "Advanced Dental & Oral Surgery" },
  title: { ar: ["ابتسامتك", "في أيدٍ", "خبيرة"], en: ["Your Smile", "in Expert", "Hands"] },
  lead: {
    ar: "رعاية أسنان متكاملة تجمع بين الخبرة، التكنولوجيا الحديثة، والاهتمام بكل تفاصيل تجربتك.",
    en: "Comprehensive dental care combining expertise, modern technology, and meticulous attention to every detail.",
  },
  body: {
    ar: "في Dental Zone بالغردقة، نقدم رعاية أسنان متكاملة باستخدام تقنيات حديثة وفريق متخصص، مع التركيز على راحتك وجودة العلاج في كل خطوة.",
    en: "At Dental Zone Hurghada, we deliver comprehensive dental care using advanced technologies and a specialized team, prioritizing your comfort and treatment quality at every step.",
  },
  cta1: { ar: "احجز موعد استشارتك", en: "Book Your Consultation" },
  cta2: { ar: "اكتشف خدماتنا", en: "Explore Services" },
  videoCta: { ar: "فيديوهات العيادة", en: "Clinic Videos" },
  portraitName: { ar: "د. مكاريوس حشمت", en: "Dr. Makarious Heshmat" },
  portraitRole: { ar: "طبيب وجراح الفم والأسنان", en: "Oral & Dental Surgeon" },
  scroll: { ar: "مرّر", en: "Scroll" },
};

export const pillars = [
  {
    id: "implants",
    icon: "implant",
    title: { ar: "خبرة في زراعة وجراحة الأسنان", en: "Expertise in Dental Implants & Surgery" },
    body: {
      ar: "تقييم دقيق وتخطيط مدروس لكل حالة، بخبرة متخصصة في زراعة وجراحة الأسنان.",
      en: "Precise evaluation and deliberate planning for every case, backed by specialized surgical expertise.",
    },
  },
  {
    id: "team",
    icon: "team",
    title: { ar: "فريق طبي متكامل", en: "Comprehensive Medical Team" },
    body: {
      ar: "تخصصات مختلفة تحت سقف واحد، من الجراحة والتجميل إلى التقويم وطب الأطفال.",
      en: "Multiple dental specialties under one roof, from surgery and aesthetics to ortho and pediatric care.",
    },
  },
  {
    id: "tech",
    icon: "cpu",
    title: { ar: "تقنيات طب الأسنان الحديثة", en: "Modern Dental Technology" },
    body: {
      ar: "تقنيات متطورة تساعد على تشخيص أدق، وتخطيط أفضل، وتجربة علاج أكثر راحة.",
      en: "Advanced technologies supporting accurate diagnosis, optimal planning, and a more comfortable experience.",
    },
  },
  {
    id: "sterile",
    icon: "shield",
    title: { ar: "معايير صارمة للتعقيم", en: "Strict Sterilization Standards" },
    body: {
      ar: "بروتوكولات دقيقة للتعقيم باستخدام أجهزة أوتوكلاف Class B قبل إعادة استخدام الأدوات.",
      en: "Rigorous sterilization protocols using Class B autoclaves before instruments are ever reused.",
    },
  },
  {
    id: "visitors",
    icon: "globe",
    title: { ar: "رعاية مريحة لزوار الغردقة", en: "Comfortable Care for Hurghada Visitors" },
    body: {
      ar: "تواصل بالعربية والإنجليزية، وتنسيق سريع ومواعيد تناسب إقامتك.",
      en: "Bilingual Arabic & English communication, rapid coordination, and schedules tailored to your stay.",
    },
  },
];

export const socialBand = {
  eyebrow: { ar: "مجتمع التوعية الطبية", en: "Medical Awareness Community" },
  title: { ar: "تابع د. مكاريوس حشمت على منصات التواصل", en: "Follow Dr. Makarious Heshmat on Social Platforms" },
  quote: {
    ar: "محتوى طبي مبسط ومحدث أسبوعياً يساعدك تفهم صحة أسنانك وطرق العناية بابتسامتك.",
    en: "Simplified weekly medical content to help you understand your dental health and care for your smile.",
  },
  visit: { ar: "زيارة الصفحة", en: "Visit Page" },
};

export const about = {
  eyebrow: { ar: "عن عيادة Dental Zone", en: "About Dental Zone" },
  title: {
    ar: "رؤيتنا: رعاية أسنان متخصصة تُبنى على الدقة والشفافية",
    en: "Our Vision: Specialized Dental Care Grounded in Precision & Trust",
  },
  intro: {
    ar: "في Dental Zone بمدينة الغردقة، بقيادة د. مكاريوس حشمت وفريقنا المتخصص، نؤمن بأن كل مريض يستحق اهتماماً فردياً واستماعاً حقيقياً لاحتياجاته، وتوفير الحلول العلاجية المناسبة بأحدث الوسائل الطبية وضوابط التعقيم الدقيقة.",
    en: "At Dental Zone in Hurghada, led by Dr. Makarious Heshmat and our specialized team, we believe every patient deserves attentive listening, customized clinical solutions, modern equipment, and uncompromising sterilization.",
  },
  badge: { ar: "معايير جودة معتمدة", en: "Verified Clinical Approach" },
  items: [
    {
      title: { ar: "خطة علاج مفصلة لكل مريض", en: "Personalized Treatment Planning" },
      body: {
        ar: "لا نعتمد حلولاً نمطية متسرعة؛ بل نبدأ بفحص إكلينيكي وتشخيص دقيق لبناء خطة علاجية تتناسب مع ظروف وحالة كل حالة.",
        en: "We avoid generic approaches; every journey begins with careful clinical examination and a plan mapped to individual health needs.",
      },
    },
    {
      title: { ar: "الاهتمام براحة المريض وهدوء الجلسة", en: "Emphasis on Patient Comfort" },
      body: {
        ar: "نحرص على خلق بيئة هادئة ومريحة تخفف من رهبة زيارة طبيب الأسنان، مع الشرح الواضح لكل خطوة علاجية.",
        en: "We cultivate a serene, respectful clinic atmosphere designed to alleviate dental anxiety with transparent guidance throughout.",
      },
    },
    {
      title: { ar: "التوازن بين صحة الفم وجمال الابتسامة", en: "Oral Health & Natural Aesthetics" },
      body: {
        ar: "الجمال الحقيقي للابتسامة ينبع من سلامة وصحة الأنسجة والأسنان؛ لذا نركز على حل المشكلة الوظيفية مع لمسات تجميلية متناسقة.",
        en: "Genuine aesthetic beauty relies upon healthy oral foundations; we harmonize functional integrity with natural-looking cosmetic refinements.",
      },
    },
    {
      title: { ar: "رعاية للمرضى المحليين وزوار الغردقة", en: "Welcoming Local & International Patients" },
      body: {
        ar: "تستقبل العيادة مرضى مجتمع الغردقة إلى جانب الزوار الدوليين القادمين من مختلف دول العالم الراغبين في رعاية موثوقة خلال فترة زيارتهم.",
        en: "Our clinic serves both our local Hurghada community and international visitors seeking dependable dental solutions during their stay.",
      },
    },
  ],
};

export const philosophy = {
  eyebrow: { ar: "فلسفة الرعاية", en: "Philosophy of Care" },
  quote: {
    ar: "هدفنا ليس مجرد تقديم علاج عابر، بل مساعدة كل مريض على فهم حالته واختيار المسار الأمثل للحفاظ على صحة أسنانه وجمال ابتسامته لسنوات طويلة بثقة وراحة.",
    en: "Our goal is not simply delivering a transient procedure, but empowering each patient with transparent clinical guidance to preserve oral health and smile aesthetics with comfort and lasting confidence.",
  },
  name: { ar: "د. مكاريوس حشمت", en: "Dr. Makarious Heshmat" },
  role: {
    ar: "طبيب وجراح الفم والأسنان وعضو الجمعية المصرية لزراعة الأسنان",
    en: "Oral and Dental Surgeon | Member of the Egyptian Society of Dental Implantology",
  },
  cta1: { ar: "احجز استشارتك الآن", en: "Schedule Consultation" },
  cta2: { ar: "استفسار عبر واتساب", en: "WhatsApp Inquiry" },
};

export const lead = {
  eyebrow: { ar: "القيادة الطبية والجراحية", en: "Clinical Leadership" },
  roleTag: { ar: "طبيب وجراح الفم والأسنان", en: "Oral & Dental Surgeon" },
  name: { ar: "د. مكاريوس حشمت", en: "Dr. Makarious Heshmat" },
  badge: { ar: "عضو الجمعية المصرية لزراعة الأسنان", en: "Egyptian Society of Dental Implantology" },
  stamp: { ar: "معايير جراحية دقيقة", en: "Certified Surgical Standards" },
  director: { ar: "المشرف العام على مركز DENTAL ZONE", en: "CLINICAL DIRECTOR AT DENTAL ZONE" },
  bio: {
    ar: "يكرّس د. مكاريوس حشمت خبرته الطبية لتقديم تجربة علاجية استثنائية تضع راحة المريض وثقته في المقام الأول؛ حيث يجمع ببراعة بين الدقة الجراحية المتقدمة واللمسة التجميلية الطبيعية في بيئة هادئة وبدون ألم. يؤمن بأن كل ابتسامة هي بصمة فريدة تستحق خطة علاج مخصصة تحافظ على الأسنان الطبيعية، وتعتمد على أجود الخامات المعتمدة عالمياً من الزيركون وحشوات النانو التجميلية، ليضمن لك نتائج متقنة تدوم لسنوات طويلة وابتسامة مشرقة تمنحك الثقة الكاملة.",
    en: "Dr. Makarious Heshmat is dedicated to delivering an exceptional, patient-centered dental experience where cutting-edge clinical precision meets gentle, pain-free aesthetic artistry. Believing that every smile is a unique signature, he designs personalized treatment plans prioritizing natural tooth preservation and utilizing world-class biocompatible zirconia and nano-composites—ensuring enduring oral health, flawless function, and a radiant smile that inspires lifelong confidence.",
  },
  focus: [
    {
      title: { ar: "زراعة الأسنان بالموتور الجراحي", en: "Guided Surgical Implantology" },
      note: { ar: "غرس دقيق وتثبيت سليم يحافظ على العظم", en: "Precise torque control & bone preservation" },
    },
    {
      title: { ar: "طرابيش وتيجان الزيركون", en: "Aesthetic Zirconia Crowns" },
      note: { ar: "شفافية ضوئية تحاكي المينا الطبيعية", en: "High biocompatibility & natural optics" },
    },
    {
      title: { ar: "تجميل الابتسامة وفينير الكومبوزيت", en: "Direct Composite Veneers" },
      note: { ar: "تعديل الفوارق وإغلاق المسافات بأقل برد", en: "Conservative minimal-prep enhancement" },
    },
    {
      title: { ar: "التأهيل الشامل وحشو العصب", en: "Restorative Endodontics" },
      note: { ar: "حماية السن الطبيعي واستعادة كفاءة المضغ", en: "Natural tooth preservation & bite balance" },
    },
  ],
  cta1: { ar: "احجز موعد استشارة مع د. مكاريوس", en: "Book Consultation with Dr. Makarious" },
  cta2: { ar: "اطّلع على نتائج الحالات", en: "View Clinical Results" },
  socialsLabel: { ar: "صفحات د. مكاريوس الرسمية:", en: "DR. MAKARIOUS OFFICIAL SOCIALS:" },
};

export const servicesSection = {
  eyebrow: { ar: "الخدمات العلاجية والتجميلية", en: "Clinical & Cosmetic Services" },
  title: { ar: "خدمات طب وجراحة وتجميل الأسنان المتخصصة", en: "Specialized Dental, Surgical & Aesthetic Treatments" },
  intro: {
    ar: "نقدم مجموعة متكاملة من الخدمات المتقدمة، مع الالتزام بالتقييم الإكلينيكي الدقيق وتحديد الإجراء المناسب لكل مريض وفقاً لاحتياجاته الفعلية.",
    en: "We provide a comprehensive range of advanced treatments, grounded in personalized diagnostics and customized clinical care tailored to your specific needs.",
  },
  categories: {
    all: { ar: "جميع الخدمات", en: "All Services" },
    surgery: { ar: "الجراحة والزراعة", en: "Surgery & Implants" },
    cosmetic: { ar: "تجميل الابتسامة", en: "Cosmetics" },
    restorative: { ar: "التركيبات والعصب", en: "Restorations" },
    orthodontics: { ar: "التقويم", en: "Orthodontics" },
    pediatric: { ar: "طب أسنان الأطفال", en: "Pediatrics" },
    preventive: { ar: "العناية واللثة", en: "Preventive Care" },
  } as Record<string, L>,
  highlightsLabel: { ar: "مميزات وإجراءات الخدمة", en: "Clinical Highlights & Protocols" },
  aboutLabel: { ar: "عن الخدمة", en: "About this treatment" },
  pageBack: { ar: "كل الخدمات", en: "All services" },
  pageCases: { ar: "حالات مرتبطة", en: "Related cases" },
  pageFaq: { ar: "أسئلة عن الخدمة", en: "Questions about this treatment" },
  pageDoctor: { ar: "الطبيب المسؤول", en: "Responsible doctor" },
  pageCta: { ar: "احجز استشارة لهذه الخدمة", en: "Book a consultation for this treatment" },
};

export const casesSection = {
  eyebrow: { ar: "نتائج واقعية من داخل العيادة", en: "Authentic Clinical Outcomes" },
  title: { ar: "قبل وبعد العلاج في Dental Zone", en: "Before & After Smile Gallery" },
  intro: {
    ar: "شاهد نتائج حقيقية لحالات علاج وتجميل الأسنان تم إنجازها بدقة سريرية متقدمة في عيادتنا بالغردقة.",
    en: "Explore verified before-and-after results for our dental cosmetic, restorative, and whitening treatments performed at our clinic in Hurghada.",
  },
  filters: {
    all: { ar: "جميع الحالات", en: "All Cases" },
    cleaning: { ar: "تنظيف الجير", en: "Teeth Cleaning" },
    implants: { ar: "زراعة الأسنان", en: "Dental Implants" },
    cosmetic: { ar: "تجميل وسمايل", en: "Cosmetic & Smile" },
    fillings: { ar: "حشوات وعلاج عصب", en: "Fillings & Root Canal" },
  } as Record<string, L>,
  before: { ar: "قبل العلاج", en: "Before" },
  after: { ar: "بعد العلاج", en: "After" },
  drag: { ar: "اسحب للمقارنة", en: "Slide to compare" },
  noteLabel: { ar: "وصف الحالة من الطبيب", en: "Doctor's Clinical Note" },
  disclaimerTitle: { ar: "إخلاء مسؤولية طبي سريري", en: "Clinical Medical Disclaimer" },
  disclaimer: {
    ar: "تختلف النتائج السريرية وفترة الشفاء من حالة لأخرى تبعاً للتشخيص الطبي، طبيعة العظم والأنسجة، والتشريح الفردي للأسنان. نلتزم بالأمانة الطبية التامة لضمان أفضل خطة علاج مناسبة لك.",
    en: "Clinical results and recovery periods vary between individual patients based on diagnostic evaluation, bone density, and dental anatomy. We uphold strict medical transparency to deliver customized care.",
  },
  cta: { ar: "احجز استشارة لمعاينة حالتك", en: "Book a Consultation for Your Smile" },
  more: { ar: "مشاهدة المزيد من الحالات", en: "See More Cases" },
  less: { ar: "عرض حالات أقل", en: "Show Fewer Cases" },
};

export const videosSection = {
  eyebrow: { ar: "فيديوهات وشروحات الأطباء", en: "Clinical Insights & Videos" },
  title: { ar: "شاهد حالات ومعلومات حقيقية من أطبائنا", en: "Watch Clinical Insights from Our Doctors" },
  intro: {
    ar: "فيديوهات توعوية وشروحات موثقة من أطباء Dental Zone تشرح خطوات العلاج وأهم النصائح للحفاظ على ابتسامتك.",
    en: "Educational videos and case breakdowns directly from Dental Zone doctors guiding your oral health journey.",
  },
  filters: {
    all: { ar: "الكل", en: "All" },
    "surgery-implants": { ar: "جراحة وزراعة الأسنان", en: "Surgery & Implants" },
    "dental-tips": { ar: "تقنيات ونصائح للأسنان", en: "Tech & Dental Tips" },
  } as Record<string, L>,
  watch: { ar: "مشاهدة الفيديو", en: "Watch Video" },
  postLabel: { ar: "منشور الطبيب", en: "Doctor's Post" },
};

export const teamSection = {
  eyebrow: { ar: "الفريق الطبي المتخصص", en: "Collaborative Specialist Team" },
  title: { ar: "نخبة من الأخصائيين المعتمدين", en: "Specialized Clinical Team" },
  intro: {
    ar: "تتكامل الرعاية في Dental Zone بوجود أخصائيين في تقويم الأسنان وطب أسنان الأطفال والحشو التجميلي لتقديم رعاية متخصصة وشاملة لكل فرد في العائلة.",
    en: "Our clinical scope is complemented by distinguished specialists in orthodontics, pediatric dentistry, and cosmetic fillings, providing dedicated multidisciplinary care under one roof.",
  },
  focusLabel: { ar: "أبرز مجالات الرعاية", en: "Clinical focus" },
  cta: { ar: "احجز استشارة مع", en: "Book consultation with" },
  footnote: {
    ar: "تتم مناقشة الحالات بشكل تكاملي بين د. مكاريوس حشمت ود. وديع حشمت ود. بيتر أشرف ود. ستيف وجيه لضمان أفضل تسلسل علاجي يبدأ بالصحة الوقائية وصولاً إلى النتيجة التجميلية النهائية.",
    en: "Complex patient cases undergo collaborative clinical review between Dr. Makarious Heshmat, Dr. Wadih Heshmat, Dr. Peter Ashraf, and Dr. Steve Wagih, ensuring a coordinated treatment sequence from foundational oral health to aesthetic harmony.",
  },
};

export const techSection = {
  eyebrow: { ar: "الأجهزة والتعقيم", en: "Technology & Sterilization" },
  title: { ar: "تجهيزات طبية متطورة ومعايير تعقيم دقيقة", en: "Advanced Clinical Equipment & Rigorous Sterilization" },
  intro: {
    ar: "نولي في Dental Zone اهتماماً بالغاً بسلامة المرضى ونظافة الأدوات واستخدام المعدات الجراحية الحديثة التي تضمن تحكماً دقيقاً وراحة أثناء الإجراءات العلاجية.",
    en: "At Dental Zone, patient safety, immaculate cleanliness, and modern surgical apparatus are central to ensuring precise control and peace of mind.",
  },
  items: [
    {
      tag: { ar: "دقة الجراحة والزراعة", en: "Surgical precision & control" },
      title: { ar: "الموتور الجراحي للأسنان", en: "Dental Surgical Motor" },
      body: {
        ar: "يُستخدم الموتور الجراحي لدعم الدقة والتحكم الفائق أثناء الإجراءات الجراحية المتخصصة وزراعة الأسنان، مما يتيح ضبط سرعات الحفر وعزم الدوران بدقة متناهية تتوافق مع متطلبات كل فك.",
        en: "Our clinic utilizes a dedicated dental surgical motor to provide optimal torque control and precision during specialized oral surgery and dental implant procedures, calibrated to anatomical tissue needs.",
      },
      points: {
        ar: [
          "تحكم دقيق في عزم الدوران أثناء غرس الزرعات",
          "تقليل الإجهاد الحراري على عظام الفك",
          "دعم راحة المريض وسرعة إتمام الإجراء الجراحي",
        ],
        en: [
          "Calibrated torque control during implant insertion",
          "Reduces thermal impact on surrounding jaw bone",
          "Enhances patient comfort and procedure efficiency",
        ],
      },
      supervised: { ar: "إشراف مباشر: د. مكاريوس حشمت", en: "Directly supervised by Dr. Makarious Heshmat" },
    },
    {
      tag: { ar: "السلامة والوقاية", en: "Sterilization standards" },
      title: { ar: "التعقيم بأجهزة الأوتوكلاف", en: "Class B Autoclave Sterilization" },
      body: {
        ar: "نتبع بروتوكولاً صارماً في تحضير وتعقيم الأدوات قبل كل جلسة علاجية باستخدام أجهزة الأوتوكلاف البخارية عالية الضغط والحرارة، مع تغليف الأدوات المعقمة لضمان أقصى درجات النظافة.",
        en: "We observe a strict protocol preparing and sterilizing dental instruments before every treatment session using high-pressure steam autoclaves, sealing sterile kits to maintain impeccable clinical hygiene.",
      },
      points: {
        ar: [
          "دورة تعقيم كاملة بالبخار المضغوط للأدوات المعدنية",
          "تغليف خاص للأدوات يُفتح أمام المريض مباشرة",
          "تطهير متكرر ومستمر لأسطح وغرف الكشف",
          "بروتوكول تحضير متجدد قبل كل موعد",
        ],
        en: [
          "Complete pressurized steam sterilization for instruments",
          "Individual sterile pouches opened in the patient's presence",
          "Routine clinical surface disinfection between visits",
          "Refreshed preparation before each appointment",
        ],
      },
      supervised: { ar: "دورة Class B لكل جلسة", en: "A Class B cycle for every session" },
    },
  ],
};

export const international = {
  eyebrow: { ar: "زوار الغردقة من كافة الدول", en: "International visitors to Hurghada" },
  title: { ar: "رعايتك لابتسامتك، حتى أثناء زيارتك للغردقة", en: "Quality dental care during your visit to Hurghada" },
  intro: {
    ar: "ترحب عيادة Dental Zone بالمرضى والزوار القادمين من مختلف دول العالم لقضاء عطلاتهم في الغردقة، ونوفر لهم تواصلاً سلساً واستشارات واضحة لتلبية احتياجاتهم أثناء إقامتهم.",
    en: "Dental Zone warmly welcomes international guests and tourists visiting Hurghada, providing clear bilingual communication and responsive consultation to address dental needs during your holiday.",
  },
  steps: [
    {
      title: { ar: "تواصل مع العيادة", en: "Contact the clinic" },
      body: { ar: "راسلنا مباشرة عبر الواتساب أو اتصل بنا هاتفياً باللغة العربية أو الإنجليزية.", en: "Reach out via WhatsApp or phone in English or Arabic at your convenience." },
    },
    {
      title: { ar: "شاركنا شكواك أو استفسارك", en: "Share your dental concern" },
      body: { ar: "أخبرنا عن نوع المشكلة أو الخدمة التي ترغب فيها (مثل تنظيف، فحص ألم، أو تبييض).", en: "Tell us about your symptoms or requested service (e.g. checkup, cleaning, or tooth pain)." },
    },
    {
      title: { ar: "استفسر عن المواعيد المتاحة", en: "Coordinate appointment timing" },
      body: { ar: "نساعدك في اختيار توقيت مناسب يتوافق مع جدول إقامتك ورحلتك في الغردقة.", en: "We assist you in finding an appointment slot that fits your stay in Hurghada." },
    },
    {
      title: { ar: "الوصول الميسر للعيادة", en: "Get clinic directions" },
      body: { ar: "موقعنا مميز بطريق النصر، نوفر لك لوكيشن خرائط جوجل المباشر لسهولة الوصول.", en: "Conveniently located on Al Nasr Road; we provide direct Google Maps location guidance." },
    },
  ],
  stepTag: { ar: "خطوة ميسرة وسريعة", en: "Simple & direct step" },
  ctaTitle: { ar: "هل أنت متواجد حالياً في الغردقة؟", en: "Are you currently staying in Hurghada?" },
  ctaBody: {
    ar: "راسلنا مباشرة على الواتساب للاستفسار عن أقرب موعد متاح أو الحصول على مساعدة فورية.",
    en: "Message us directly on WhatsApp to ask about earliest available slots or prompt assistance.",
  },
  cta1: { ar: "مراسلة العيادة عبر واتساب", en: "WhatsApp us now" },
  cta2: { ar: "موقع العيادة على الخريطة", en: "Directions on maps" },
};

export const reviewsSection = {
  eyebrow: { ar: "آراء وتجارب المرضى", en: "What our patients say" },
  title: { ar: "تجارب حقيقية وآراء مرضانا في Dental Zone", en: "Real patient reviews & trusted care" },
  intro: {
    ar: "نعتز بثقة مرضانا من داخل الغردقة ومن الزوار الدوليين، ونعرض لكم تقييماتهم الحقيقية وكلماتهم الصادقة عن تجربتهم مع د. مكاريوس حشمت.",
    en: "We cherish the trust of our local patients and international visitors, sharing their genuine reviews and honest words about their experience with Dr. Makarious Heshmat.",
  },
  share: { ar: "شاركنا تجربتك", en: "Share your experience" },
  source: { ar: "Dental Zone", en: "Dental Zone" },
  seeTranslation: { ar: "عرض الترجمة", en: "See translation" },
  hideTranslation: { ar: "إخفاء الترجمة", en: "Hide translation" },
};

export const gallerySection = {
  eyebrow: { ar: "معرض صور العيادة والحالات", en: "Clinic & cases gallery" },
  title: { ar: "جولة مصوّرة داخل Dental Zone", en: "Visual tour inside Dental Zone" },
  intro: {
    ar: "نظرة واقعية على تجهيزات العيادة المتطورة، بيئة العمل والتعقيم الفائق، وابتسامات مرضانا ونتائج العلاج المتقنة.",
    en: "A photographic look into our advanced clinic suites, sterile treatment rooms, and real clinical results in Hurghada.",
  },
  count: { ar: "10 صور موثقة", en: "10 verified photos" },
};

export const faqSection = {
  eyebrow: { ar: "الأسئلة الشائعة والمعلومات", en: "Frequently asked questions" },
  title: { ar: "كل ما تود معرفته عن Dental Zone", en: "Clear answers to your common inquiries" },
  intro: {
    ar: "إجابات واضحة ودقيقة وموثوقة حول موقع العيادة، الفريق الطبي، والخدمات المتاحة.",
    en: "Reliable, verified information concerning our Hurghada location, doctors, and patient services.",
  },
  ctaTitle: { ar: "لديك استفسار خاص بالأسعار أو مواعيد الكشف؟", en: "Have a specific inquiry about pricing or timing?" },
  ctaBody: {
    ar: "تواصل مباشرة مع فريق الاستقبال عبر الواتساب لتزويدك بكافة التفاصيل بدقة.",
    en: "Reach out directly to our front desk team on WhatsApp for prompt, tailored assistance.",
  },
  cta: { ar: "استفسر عبر الواتساب", en: "Ask on WhatsApp" },
};

export const contact = {
  eyebrow: { ar: "الموقع والتواصل", en: "Location & inquiries" },
  title: { ar: "تفضل بزيارتنا في Dental Zone بالغردقة", en: "Visit Dental Zone in Hurghada" },
  intro: {
    ar: "يسعدنا استقبال استفساراتكم وحجوزاتكم هاتفياً أو عبر الواتساب، والترحيب بكم في موقعنا الحيوي على طريق النصر.",
    en: "We welcome your appointment inquiries via WhatsApp or direct call, and look forward to welcoming you to our clinic on Al Nasr Road.",
  },
  addressLabel: { ar: "العنوان التفصيلي", en: "Verified address" },
  addressTitle: { ar: "Dental Zone – د. مكاريوس حشمت", en: "Dental Zone – Dr. Makarious Heshmat" },
  callLabel: { ar: "الاتصال الهاتفي المباشر", en: "Direct call" },
  whatsappLabel: { ar: "محادثة فورية عبر واتساب", en: "WhatsApp chat" },
  whatsappNote: { ar: "تأكيد المواعيد والاستفسارات", en: "Inquiries & booking" },
  socialLabel: { ar: "حسابات التواصل الاجتماعي الرسمية", en: "Official social channels" },
  availability: { ar: "المواعيد تُؤكد عبر واتساب أو الهاتف", en: "Appointment times are confirmed via WhatsApp or phone" },
};

export const form = {
  title: { ar: "أرسل استفسار موعدك", en: "Send appointment inquiry" },
  intro: {
    ar: "سيتم تجهيز رسالتك وإرسالها مباشرة إلى واتساب العيادة لتأكيد الموعد المناسب مع الفريق الطبي.",
    en: "Your request will generate a prepared WhatsApp message to coordinate directly with our team.",
  },
  name: { ar: "الاسم", en: "Name" },
  phone: { ar: "رقم الهاتف", en: "Phone number" },
  service: { ar: "الخدمة المطلوبة", en: "Service" },
  serviceDefault: { ar: "استشارة وفحص عام", en: "General consultation" },
  date: { ar: "موعد مقترح (اختياري)", en: "Preferred date (optional)" },
  message: { ar: "رسالة أو استفسار", en: "Additional message" },
  submit: { ar: "إرسال الاستفسار عبر واتساب", en: "Send via WhatsApp" },
  required: { ar: "مطلوب", en: "Required" },
  errName: { ar: "من فضلك اكتب اسمك (حرفان على الأقل).", en: "Please enter your name (at least 2 characters)." },
  errPhone: { ar: "أدخل رقم هاتف صحيح، مثال: 01090106425 أو +201090106425.", en: "Enter a valid phone number, e.g. 01090106425 or +201090106425." },
  errMessage: { ar: "الرسالة طويلة جداً (الحد 600 حرف).", en: "Message is too long (600 characters max)." },
  readyTitle: { ar: "رسالتك جاهزة", en: "Your message is ready" },
  readyBody: { ar: "راجع النص ثم اضغط الزر لفتح واتساب وإرسال الرسالة إلى فريق العيادة.", en: "Review the text, then tap the button to open WhatsApp and send it to the clinic team." },
  openWhatsApp: { ar: "فتح واتساب وإرسال", en: "Open WhatsApp & send" },
  edit: { ar: "تعديل البيانات", en: "Edit details" },
  copy: { ar: "نسخ النص", en: "Copy text" },
  copied: { ar: "تم النسخ", en: "Copied" },
  privacy: { ar: "بياناتك لا تُرسل إلى أي جهة أخرى؛ الرسالة تُفتح في واتساب العيادة فقط.", en: "Your details go nowhere else; the message opens only in the clinic's WhatsApp." },
  note: { ar: "هذا النموذج لا يرسل شيئاً تلقائياً؛ أنت من يضغط الإرسال داخل واتساب.", en: "This form sends nothing automatically; you press send inside WhatsApp." },
  steps: { ar: "بياناتك", en: "Your details" },
};

export const guide = {
  eyebrow: { ar: "دليل المريض", en: "Patient guide" },
  title: { ar: "من أول رسالة إلى متابعة ما بعد الجلسة", en: "From first message to aftercare" },
  intro: {
    ar: "خطوات واضحة قبل الزيارة وبعدها، مبنية على ما تتبعه العيادة فعلياً في كل موعد.",
    en: "Clear steps before and after your visit, built on what the clinic actually follows at every appointment.",
  },
  cards: [
    {
      id: "book",
      title: { ar: "الحجز في ثلاث خطوات", en: "Booking in three steps" },
      body: {
        ar: "أرسل رسالة واتساب أو اتصل، شاركنا شكواك أو الخدمة التي تريدها، ثم نتفق معك على أقرب موعد متاح يناسبك.",
        en: "Message on WhatsApp or call, tell us your concern or the service you want, then we agree the earliest slot that suits you.",
      },
      points: {
        ar: ["تواصل بالعربية أو الإنجليزية", "تأكيد الموعد من فريق الاستقبال", "تنسيق يناسب جدول إقامتك"],
        en: ["Arabic or English communication", "Confirmation from the front desk", "Timing that fits your stay"],
      },
    },
    {
      id: "first-visit",
      title: { ar: "ماذا يحدث في زيارتك الأولى", en: "What happens at your first visit" },
      body: {
        ar: "نبدأ بفحص إكلينيكي وتشخيص دقيق، ثم نبني خطة علاج مفصلة تناسب حالتك، مع شرح واضح لكل خطوة قبل البدء.",
        en: "We start with a clinical examination and accurate diagnosis, then build a detailed plan for your case, explaining each step before we begin.",
      },
      points: {
        ar: ["فحص إكلينيكي وتشخيص", "خطة علاج مخصصة", "شرح واضح لكل خطوة"],
        en: ["Clinical exam and diagnosis", "A plan tailored to your case", "A clear explanation of each step"],
      },
    },
    {
      id: "cost",
      title: { ar: "التكاليف وطرق الدفع", en: "Costs and payment" },
      body: {
        ar: "تُحدد خطة العلاج والتكلفة بعد الفحص الإكلينيكي، لأنها تختلف من حالة لأخرى. راسلنا على واتساب للحصول على تفاصيل دقيقة لحالتك.",
        en: "Treatment plan and cost are set after the clinical examination, because they differ from case to case. Message us on WhatsApp for details specific to your case.",
      },
      points: {
        ar: ["عرض تفصيلي بعد الفحص", "استفسار مباشر عبر واتساب", "طرق الدفع والتأمين: تواصل مع الاستقبال للتأكد"],
        en: ["A detailed quote after examination", "Direct enquiry on WhatsApp", "Payment & insurance: ask the front desk to confirm"],
      },
    },
    {
      id: "after",
      title: { ar: "بعد الجلسة", en: "After your session" },
      body: {
        ar: "يحصل كل مريض على إرشادات متابعة مخصصة تناسب الإجراء الذي أجراه، مع متابعة لسرعة الشفاء والتأكد من النتيجة.",
        en: "Every patient receives follow-up guidance matched to the procedure performed, with follow-up to support healing and confirm the result.",
      },
      points: {
        ar: ["إرشادات متابعة مخصصة", "متابعة سرعة الشفاء", "تأكيد النتيجة بعد العلاج"],
        en: ["Procedure-specific aftercare", "Healing follow-up", "Result confirmation after treatment"],
      },
    },
  ],
  emergencyTitle: { ar: "ألم حاد أو كسر في الأسنان؟", en: "Severe pain or a broken tooth?" },
  emergencyBody: {
    ar: "إذا كنت في الغردقة وتعاني من ألم أو فقدت سناً، تواصل معنا مباشرة على واتساب أو الهاتف، وسنساعدك في ترتيب أقرب موعد متاح.",
    en: "If you are in Hurghada with dental pain or a lost tooth, contact us directly on WhatsApp or phone and we will help arrange the earliest available appointment.",
  },
  emergencyCta: { ar: "تواصل الآن", en: "Contact now" },
};

export const area = {
  eyebrow: { ar: "Dental Zone في الغردقة", en: "Dental Zone in Hurghada" },
  title: { ar: "عيادة أسنان في قلب الغردقة، لسكانها وزوارها", en: "A dental clinic in the heart of Hurghada, for residents and visitors" },
  body: {
    ar: "تقع العيادة على طريق النصر، أمام أبو عشرة ماركت وبجوار السويدي إليكتريك، أعلى صيدلية ميرنا، الدور الأول علوي. نستقبل مرضى الغردقة إلى جانب الزوار القادمين من مختلف الدول، بتواصل بالعربية والإنجليزية ومواعيد تُنسّق حول إقامتك.",
    en: "The clinic sits on Al Nasr Road, in front of Abo Ashra Market and next to El Sewedy Electric, above Mirna Pharmacy on the first floor. We welcome Hurghada residents alongside visitors from around the world, with Arabic and English communication and appointments arranged around your stay.",
  },
  points: [
    { ar: "طريق النصر، الغردقة", en: "Al Nasr Road, Hurghada" },
    { ar: "تواصل بالعربية والإنجليزية", en: "Arabic & English communication" },
    { ar: "مواعيد تُنسّق مع إقامتك", en: "Appointments around your stay" },
  ],
};

export const footer = {
  desc: {
    ar: "مركز متقدم في طب وجراحة وتجميل الأسنان بالغردقة، بقيادة د. مكاريوس حشمت ونخبة من الأطباء المتخصصين في زراعة الأسنان، التقويم، وطب أسنان الأطفال.",
    en: "Advanced dental and oral surgery clinic in Hurghada led by Dr. Makarious Heshmat and specialized colleagues in implants, orthodontics, and pediatric care.",
  },
  socialTitle: { ar: "تابعنا على مواقع التواصل", en: "Follow our socials" },
  navTitle: { ar: "روابط سريعة", en: "Navigation" },
  servicesTitle: { ar: "الخدمات العلاجية", en: "Clinical care" },
  contactTitle: { ar: "العنوان والتواصل", en: "Location & contacts" },
  rights: { ar: "© 2026 Dental Zone • جميع الحقوق محفوظة.", en: "© 2026 Dental Zone • All rights reserved." },
  disclaimer: {
    ar: "تختلف الخطة العلاجية والنتائج من حالة لأخرى حسب التقييم الطبي.",
    en: "Treatment options and results vary depending on individual clinical condition.",
  },
  langLabel: { ar: "التحويل للغة العربية", en: "Switch to English" },
};

export const map = {
  mapAlt: {
    ar: "خريطة توضيحية لموقع عيادة Dental Zone على طريق النصر بالغردقة",
    en: "Illustrated map of Dental Zone on Al Nasr Road, Hurghada",
  },
  road: { ar: "طريق النصر", en: "Al Nasr Road" },
  floors: { ar: "الدور الأول علوي", en: "First floor" },
  pharmacy: { ar: "صيدلية ميرنا", en: "Mirna Pharmacy" },
  sewedyTop: { ar: "السويدي", en: "El Sewedy" },
  sewedyBottom: { ar: "إليكتريك", en: "Electric" },
  market: { ar: "أبو عشرة ماركت", en: "Abo Ashra Market" },
  marketSub: { ar: "أمام العيادة", en: "In front" },
  illustrationNote: { ar: "رسم توضيحي — ليس بمقياس رسم", en: "Illustration — not to scale" },
  youAreHere: { ar: "أنت هنا", en: "You are here" },
  openMaps: { ar: "افتح في الخرائط", en: "Open in Maps" },
  call: { ar: "اتصل بنا", en: "Call the clinic" },
  whatsapp: { ar: "واتساب", en: "WhatsApp" },
  stepsTitle: { ar: "كيف تجدنا في أربع خطوات", en: "How to find us in four steps" },
  steps: [
    {
      title: { ar: "طريق النصر", en: "Al Nasr Road" },
      body: {
        ar: "العيادة على طريق النصر بالغردقة — هذا هو الشارع الذي تبحث عنه أولاً.",
        en: "The clinic sits on Al Nasr Road in Hurghada, the street you look for first.",
      },
    },
    {
      title: { ar: "أبو عشرة ماركت أمامك", en: "Abo Ashra Market in front" },
      body: {
        ar: "السوق في الجهة المقابلة تماماً — استخدمه كعلامة الوصول.",
        en: "The market stands directly opposite, so use it as your arrival marker.",
      },
    },
    {
      title: { ar: "السويدي إليكتريك بجوارنا", en: "El Sewedy Electric next door" },
      body: {
        ar: "مبنى العيادة ملاصق للسويدي إليكتريك، بنفس الواجهة.",
        en: "The clinic building is right next to El Sewedy Electric, on the same frontage.",
      },
    },
    {
      title: { ar: "أعلى صيدلية ميرنا", en: "Above Mirna Pharmacy" },
      body: {
        ar: "ادخل من مدخل صيدلية ميرنا واصعد للدور الأول علوي.",
        en: "Enter by Mirna Pharmacy and come up to the first floor.",
      },
    },
  ],
  touristTitle: { ar: "قادم من المطار أو من فندقك؟", en: "Coming from the airport or your hotel?" },
  touristBody: {
    ar: "أعطِ السائق علامة واحدة: طريق النصر، أمام أبو عشرة ماركت. احفظ رابط الخريطة قبل الانطلاق.",
    en: "Give the driver one landmark: Al Nasr Road, in front of Abo Ashra Market. Save the map link before you set off.",
  },
};
