// ============================================================
// SK Movers – Central SEO Configuration (EN / AR / UR)
// ─────────────────────────────────────────────────────────────
// Shared across React pages (PageSeo, JsonLd) and Node scripts
// (generate-sitemap.js, prerender-meta.js).
// ============================================================

export const BASE_URL      = 'https://www.skmovers.business';
export const SITE_NAME     = 'SK Movers';
export const PHONE         = '+966547469226';
export const PHONE_DISPLAY = '+966 54 746 9226';
export const EMAIL         = 'skmovers41@gmail.com';
export const WHATSAPP_URL  = 'https://wa.me/966547469226';
export const FACEBOOK_URL  = 'https://www.facebook.com/share/19KLfzBnrE/';
export const MAPS_URL      = 'https://maps.app.goo.gl/LL1CgQrLtKbwXKFF9';
export const OG_IMAGE      = `${BASE_URL}/logo.png`;
export const LOGO_URL      = `${BASE_URL}/logo.png`;

/** Build an absolute URL for a given route path */
export const buildUrl = (path = '/') => `${BASE_URL}${path}`;

/** Service cities – referenced in JSON-LD and sitemap alike */
export const SERVICE_AREAS = [
  { name: 'Riyadh' },
  { name: 'Jeddah' },
  { name: 'Dammam' },
  { name: 'Medina' },
  { name: 'Jubail' },
  { name: 'Khobar' },
];

/** Shared OG image dimensions and alt text */
export const OG_IMAGE_META = {
  url:    OG_IMAGE,
  width:  '512',
  height: '512',
  alt:    'SK Movers – Professional Movers in Saudi Arabia',
};

/** Default fallback rating summary before live /api/reviews hydration */
export const DEFAULT_AGGREGATE_RATING = {
  ratingValue: '4.9',
  reviewCount: '5',
  bestRating: '5',
  worstRating: '1',
};

/**
 * Reusable LocalBusiness / MovingCompany JSON-LD block.
 */
export const BUSINESS_LD = {
  '@context': 'https://schema.org',
  '@type': 'MovingCompany',
  '@id': `${BASE_URL}/#business`,
  name: SITE_NAME,
  alternateName: 'شركة اس كي لنقل العفش بالرياض',
  description:
    'Professional house shifting, furniture moving, packing & storage in Riyadh by SK Movers. Safe transport & 24/7 service.',
  slogan: 'We Move With You',
  url: `${BASE_URL}/`,
  logo: `${BASE_URL}/logo.png`,
  image: `${BASE_URL}/hero-moving.jpg`,
  telephone: PHONE,
  email: EMAIL,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'King Fahd Road',
    addressLocality: 'Riyadh',
    addressRegion: 'Riyadh Province',
    addressCountry: 'SA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 24.7136,
    longitude: 46.6753,
  },
  hasMap: MAPS_URL,
  areaServed: [
    { '@type': 'City', name: 'Riyadh' },
    { '@type': 'AdministrativeArea', name: 'Riyadh Province' },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: PHONE,
    contactType: 'customer service',
    availableLanguage: ['English', 'Arabic', 'Urdu'],
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday', 'Tuesday', 'Wednesday', 'Thursday',
        'Friday', 'Saturday', 'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  },
  openingHours: 'Mo-Su 00:00-23:59',
  paymentAccepted: 'Cash, Bank Transfer',
  currenciesAccepted: 'SAR',
  sameAs: [FACEBOOK_URL, WHATSAPP_URL],
  serviceType: [
    'Furniture Moving Riyadh',
    'House Shifting Riyadh',
    'Office Relocation Riyadh',
    'Packers and Movers Riyadh',
    'Storage Services Riyadh',
    'Furniture Assembly & Disassembly',
    'Loading and Unloading Services',
    'Villa Relocation Riyadh',
    'نقل اثاث بالرياض',
    'شركة نقل عفش بالرياض',
    'دينا نقل عفش بالرياض',
    'افضل شركة نقل اثاث بالرياض',
  ],
};

/** Per-page SEO configuration — English default + Arabic (ar) + Urdu (ur) */
export const PAGES = {
  home: {
    path: '/',
    title: 'SK Movers | Best Movers and Packers in Riyadh & House Shifting',
    description:
      'Professional house shifting, furniture moving, packing & storage in Riyadh by SK Movers. Safe transport & 24/7 service. Call/WhatsApp +966 54 746 9226 for a free quote!',
    keywords:
      'best movers in riyadh, شركة نقل عفش بالرياض, house shifting riyadh, furniture moving riyadh, packers and movers riyadh, نقل اثاث بالرياض, دينا نقل عفش بالرياض, movers in riyadh',
    ar: {
      title: 'اس كي موفرز | أفضل شركة نقل عفش بالرياض مع الفك والتركيب والتغليف',
      description:
        'أفضل شركة نقل اثاث بالرياض خدمة 24 ساعة: نقل فلل وشقق ومكاتب، فك وتركيب ايكيا، تغليف احترافي ومستودعات تخزين آمنة. اتصل أو واتساب +966 54 746 9226.',
      keywords:
        'نقل عفش بالرياض, شركة نقل اثاث بالرياض, افضل شركة نقل عفش بالرياض, دينا نقل عفش بالرياض, فك وتركيب اثاث بالرياض, نقل فلل بالرياض',
    },
    ur: {
      title: 'SK Movers | ریاض میں بہترین فرنیچر موورز، ہاؤس شفٹنگ اور پیکنگ سروس',
      description:
        'ریاض اور سعودی عرب بھر میں گھر، ولا اور دفتر کی محفوظ منتقلی، پروفیشنل پیکنگ اور فرنیچر اسمبلی سروس 24/7 دستیاب ہے۔ مفت کوٹیشن کے لیے رابطہ کریں: +966 54 746 9226',
      keywords:
        'ریاض موورز, فرنیچر شفٹنگ ریاض, ہاؤس شفٹنگ سعودی عرب, پروفیشنل پیکرز اینڈ موورز ریاض, SK Movers',
    },
  },
  about: {
    path: '/about',
    title: 'About Us | Professional Packers and Movers Riyadh | SK Movers',
    description:
      'Discover SK Movers, your trusted packers and movers in Riyadh. We specialize in safe furniture moving, office relocation, and storage services across Saudi Arabia.',
    keywords:
      'about SK Movers, packers and movers Riyadh, moving company Saudi Arabia, reliable movers Riyadh, professional movers KSA, من نحن شركة نقل اثاث',
    ar: {
      title: 'من نحن | شركة اس كي موفرز لنقل العفش والأثاث بالرياض',
      description:
        'تعرف على اس كي موفرز، الشركة الرائدة في نقل الأثاث بالرياض والمملكة العربية السعودية بخبرة واسعة وفريق نجارين وفنيين محترفين على مدار الساعة.',
      keywords:
        'من نحن اس كي موفرز, شركة نقل عفش موثوقة بالرياض, افضل عمالة نقل اثاث بالرياض, خبرة نقل عفش السعودية',
    },
    ur: {
      title: 'ہمارے بارے میں | ریاض کے قابل اعتماد پروفیشنل موورز | SK Movers',
      description:
        'SK Movers ریاض میں گھر اور دفتر کی محفوظ شفٹنگ، ماہر کارپینٹرز اور معیاری پیکنگ فراہم کرنے والی قابل اعتماد کمپنی ہے۔',
      keywords:
        'SK Movers کے بارے میں, ریاض موونگ کمپنی, فرنیچر شفٹنگ ماہرین ریاض, سعودی عرب موورز',
    },
  },
  services: {
    path: '/services',
    title: 'Moving Services | House Shifting & Furniture Moving Saudi Arabia',
    description:
      'Comprehensive moving services including house shifting Riyadh, office relocation Saudi Arabia, expert packing, and secure storage services. Book SK Movers today.',
    keywords:
      'house shifting Riyadh, furniture moving Saudi Arabia, office relocation Saudi Arabia, storage services Saudi Arabia, packing services Riyadh',
    ar: {
      title: 'خدمات نقل العفش بالرياض | نقل فلل وشقق ومكاتب وتغليف وتخزين',
      description:
        'خدمات متكاملة تشمل نقل فلل بالرياض، نقل اثاث شقق ومنازل، نقل مكاتب وشركات، فك وتركيب اثاث ايكيا، وتغليف وتخزين آمن بالرياض.',
      keywords:
        'خدمات نقل العفش بالرياض, نقل فلل بالرياض, نقل مكاتب بالرياض, تغليف وتخزين الاثاث بالرياض, فك وتركيب اثاث ايكيا بالرياض',
    },
    ur: {
      title: 'موونگ سروسز | ریاض میں گھر، ولا، دفتر شفٹنگ اور اسٹوریج سروسز',
      description:
        'ریاض میں ولا شفٹنگ، اپارٹمنٹ موونگ، آفس ریلوکیشن، فرنیچر پیکنگ، اسٹوریج اور IKEA فرنیچر اسمبلی کی مکمل خدمات۔',
      keywords:
        'موونگ سروسز ریاض, ولا موونگ ریاض, آفس شفٹنگ ریاض, فرنیچر پیکنگ اور اسٹوریج ریاض',
    },
  },
  process: {
    path: '/process',
    title: 'Our Moving Process | How SK Movers Relocates in Saudi Arabia',
    description:
      'Discover SK Movers streamlined 4-step moving process: Consultation, Planning, Safe Packing & Loading, and On-Time Delivery across Saudi Arabia.',
    keywords:
      'moving process Saudi Arabia, how to move house Riyadh, relocation workflow, professional movers process KSA',
    ar: {
      title: 'خطوات نقل العفش | كيف نعمل في اس كي موفرز بالرياض',
      description:
        'تعرف على خطوات العمل الاحترافية من المعاينة المجانية والتغليف متعدد الطبقات وحتى النقل الآمن والتركيب في منزلك الجديد بالرياض.',
      keywords:
        'خطوات نقل العفش بالرياض, طريقة تغليف الاثاث, مراحل نقل الاثاث, شركة نقل منظمة بالرياض',
    },
    ur: {
      title: 'شفٹنگ کا طریقہ کار | SK Movers ریاض میں کیسے کام کرتی ہے',
      description:
        'مفت سروے اور کوٹیشن سے لے کر محفوظ پیکنگ، لوڈنگ، ٹرانسپورٹ اور نئے گھر میں فرنیچر سیٹ اپ تک ہمارا 4 مرحلوں پر مشتمل آسان عمل۔',
      keywords:
        'شفٹنگ کا طریقہ کار ریاض, گھر منتقلی کے مراحل, فرنیچر پیکنگ پروسیس سعودی عرب',
    },
  },
  serviceAreas: {
    path: '/service-areas',
    title: 'Service Areas | Movers in Saudi Arabia, Riyadh, Jeddah, Dammam',
    description:
      'SK Movers serves all major regions. We are the top movers in Saudi Arabia, providing localized house shifting in Riyadh, Jeddah, Dammam, and more.',
    keywords:
      'movers in Saudi Arabia, house shifting Riyadh, movers Jeddah, movers Dammam, local movers Saudi Arabia, relocation services KSA',
    ar: {
      title: 'مناطق الخدمة | نقل عفش أحياء الرياض وجدة والدمام والمدينة',
      description:
        'نغطي جميع أحياء شمال وشرق ووسط وجنوب الرياض بالإضافة إلى النقل بين مدن المملكة: جدة، الدمام، الخبر، الجبيل والمدينة المنورة.',
      keywords:
        'نقل عفش أحياء الرياض, نقل عفش من الرياض الى جدة, نقل عفش الدمام, مناطق خدمة نقل الاثاث السعودية',
    },
    ur: {
      title: 'سروس ایریاز | ریاض کے تمام اضلاع اور جدہ، دمام، مدینہ میں شفٹنگ',
      description:
        'SK Movers ریاض کے تمام بڑے علاقوں سمیت جدہ، دمام، مدینہ، جبیل اور الخبر میں محفوظ گھر اور دفتر شفٹنگ سروس فراہم کرتی ہے۔',
      keywords:
        'سروس ایریاز سعودی عرب, ریاض اضلاع موورز, ریاض سے جدہ شفٹنگ, دمام موورز',
    },
  },
  gallery: {
    path: '/gallery',
    title: 'Gallery | SK Movers – Furniture Moving Saudi Arabia in Action',
    description:
      'View photos of our professional team handling house shifting in Riyadh and office relocation across Saudi Arabia. See our furniture moving expertise.',
    keywords:
      'SK Movers gallery, furniture moving Saudi Arabia, house shifting Riyadh photos, professional movers pictures',
    ar: {
      title: 'معرض الأعمال | صور تغليف ونقل الأثاث بالرياض – اس كي موفرز',
      description:
        'شاهد صوراً حقيقية من أعمالنا في تغليف الكنب، فك وتركيب غرف النوم، وتجهيز الكراتين والسيارات لنقل العفش بأمان في الرياض.',
      keywords:
        'صور نقل عفش بالرياض, معرض اعمال اس كي موفرز, تغليف الاثاث بالرياض, دينا نقل عفش بالصور',
    },
    ur: {
      title: 'گیلری | ریاض میں ہماری پیکنگ اور فرنیچر شفٹنگ کی حقیقی تصاویر',
      description:
        'ریاض میں ہماری ٹیم کے کام، محفوظ فرنیچر ریپنگ، پیکنگ بکسز اور شفٹنگ پراجیکٹس کی حقیقی تصاویر دیکھیں۔',
      keywords:
        'SK Movers گیلری, ریاض فرنیچر پیکنگ تصاویر, ہاؤس شفٹنگ پروجیکٹس ریاض',
    },
  },
  whyChooseUs: {
    path: '/why-choose-us',
    title: 'Why Choose SK Movers | Top Office Relocation Saudi Arabia',
    description:
      'Why are we the best movers in Saudi Arabia? We offer 100% safe furniture moving, transparent pricing, and timely house shifting in Riyadh.',
    keywords:
      'best movers Saudi Arabia, reliable movers KSA, why choose SK Movers, packers and movers Riyadh, office relocation Saudi Arabia',
    ar: {
      title: 'لماذا تختار اس كي موفرز | ضمان أمان الأثاث وأسعار شفافة بالرياض',
      description:
        'اكتشف لماذا يفضلنا العملاء بالرياض: دقة في المواعيد، ضمان ضد الخدوش والكسر، تغليف عالي الجودة، ونجارون متخصصون بأسعار تنافسية.',
      keywords:
        'لماذا اس كي موفرز, افضل شركة نقل عفش مضمونة بالرياض, اسعار نقل العفش بالرياض, نقل اثاث مع الضمان',
    },
    ur: {
      title: 'ہمیں کیوں منتخب کریں | ریاض میں محفوظ، وقت کی پابند اور شفاف شفٹنگ',
      description:
        'SK Movers کیوں بہتر ہے؟ 100٪ محفوظ سامان کی گارنٹی، ماہر کارپینٹرز، صاف بند ٹرک اور بغیر کسی پوشیدہ چارجز کے مناسب ریٹس۔',
      keywords:
        'بہترین موورز ریاض, گارنٹیڈ فرنیچر شفٹنگ, قابل اعتماد موونگ سروس سعودی عرب',
    },
  },
  testimonials: {
    path: '/testimonials',
    title: 'Client Reviews | Trusted Movers in Saudi Arabia & Riyadh',
    description:
      'Read what our satisfied clients say about our house shifting in Riyadh and furniture moving services across Saudi Arabia. We deliver 5-star moving experiences.',
    keywords:
      'SK Movers reviews, packers and movers Riyadh reviews, moving company testimonials Saudi Arabia, best movers KSA feedback',
    ar: {
      title: 'آراء العملاء | تجارب حقيقية مع شركة اس كي موفرز لنقل العفش بالرياض',
      description:
        'اطلع على تجارب وآراء عملائنا في نقل المنازل والفلل والمكاتب في الرياض وجدة والدمام والمدينة المنورة.',
      keywords:
        'تقييمات شركة نقل عفش بالرياض, آراء عملاء اس كي موفرز, افضل شركة نقل اثاث مجربة بالرياض',
    },
    ur: {
      title: 'کلائنٹس کی آراء | ریاض اور سعودی عرب میں ہمارے مطمئن صارفین',
      description:
        'ریاض، جدہ، دمام اور مدینہ میں ہماری گھر اور دفتر شفٹنگ سروس کے بارے میں مطمئن صارفین کے حقیقی تجربات پڑھیں۔',
      keywords:
        'SK Movers ریویوز, صارفین کے تاثرات ریاض موورز, بہترین شفٹنگ سروس ریٹنگز',
    },
  },
  faq: {
    path: '/faq',
    title: 'FAQ | Moving, Packing & Storage Services Saudi Arabia',
    description:
      'Got questions about house shifting in Riyadh or office relocation in Saudi Arabia? Read our FAQ for details on pricing, packing, and storage services.',
    keywords:
      'moving FAQ Saudi Arabia, house shifting Riyadh questions, storage services Saudi Arabia FAQ, packing questions KSA',
    ar: {
      title: 'الأسئلة الشائعة | أسعار ومواعيد وتغليف نقل العفش بالرياض',
      description:
        'إجابات وافية حول تكلفة نقل الأثاث بالرياض، مواد التغليف المستخدمة، مواعيد الحجز السريعة، وخدمات الفك والتركيب والتخزين.',
      keywords:
        'اسئلة شائعة نقل عفش بالرياض, كم سعر نقل الاثاث بالرياض, هل يشمل النقل التغليف والتركيب',
    },
    ur: {
      title: 'اکثر پوچھے گئے سوالات | ریاض شفٹنگ ریٹس، پیکنگ اور اسٹوریج معلومات',
      description:
        'ریاض میں گھر یا دفتر شفٹ کرنے کے اخراجات، پیکنگ مٹیریل، پیشگی بکنگ اور فرنیچر کی حفاظت سے متعلق اہم سوالات کے جوابات۔',
      keywords:
        'شفٹنگ سوالات ریاض, گھر منتقلی کے ریٹس سعودی عرب, فرنیچر پیکنگ معلومات',
    },
  },
  contact: {
    path: '/contact',
    title: 'Contact SK Movers | Hire Packers and Movers Riyadh',
    description:
      'Contact SK Movers for a free quote on furniture moving, house shifting, and office relocation in Saudi Arabia. Call or WhatsApp us 24/7.',
    keywords:
      'contact movers Saudi Arabia, packers and movers Riyadh contact, house shifting Riyadh quote, hire movers KSA',
    ar: {
      title: 'اتصل بنا | احجز دينا نقل عفش بالرياض 24 ساعة – اس كي موفرز',
      description:
        'تواصل مع اس كي موفرز بالرياض عبر الهاتف أو الواتساب +966 54 746 9226 للحصول على معاينة مجانية وأفضل سعر لنقل الأثاث.',
      keywords:
        'رقم شركة نقل عفش بالرياض, اتصل بنا اس كي موفرز, حجز دينا نقل اثاث بالرياض, واتساب نقل عفش',
    },
    ur: {
      title: 'رابطہ کریں | ریاض میں فوری موونگ کوٹیشن اور بکنگ | SK Movers',
      description:
        'مفت سروے اور فوری کوٹیشن کے لیے ابھی کال یا واٹس ایپ کریں: +966 54 746 9226۔ 24/7 سروس دستیاب ہے۔',
      keywords:
        'رابطہ SK Movers, ریاض موورز فون نمبر, گھر شفٹنگ بکنگ واٹس ایپ',
    },
  },
  reviews: {
    path: '/reviews',
    title: 'Customer Reviews | SK Movers – Trusted Movers in Riyadh',
    description:
      'Read genuine customer reviews and ratings for SK Movers. See why we are the top-rated packers and movers in Riyadh and Saudi Arabia. Share your own experience!',
    keywords:
      'SK Movers reviews, packers and movers Riyadh reviews, moving company ratings Saudi Arabia, best movers Riyadh feedback, customer testimonials SK Movers',
    ar: {
      title: 'تقييمات العملاء | اكتب تقييمك لشركة اس كي موفرز بالرياض',
      description:
        'اقرأ تقييمات العملاء الحقيقية لخدمات نقل الأثاث بالرياض وشاركنا تجربتك مع فريق اس كي موفرز.',
      keywords:
        'تقييمات العملاء اس كي موفرز, اراء العملاء نقل عفش الرياض, تقييم شركة نقل اثاث',
    },
    ur: {
      title: 'کسٹمر ریویوز اور ریٹنگز | SK Movers ریاض کے صارفین کے تبصرے',
      description:
        'SK Movers کے ساتھ شفٹنگ کرانے والے صارفین کے حقیقی ریویوز پڑھیں اور اپنا تجربہ بھی شیئر کریں۔',
      keywords:
        'کسٹمر ریویوز SK Movers, ریاض موورز ریٹنگز, گھر شفٹنگ صارفین کے تبصرے',
    },
  },
};

export function getPageSeo(pageKey, lang = 'en') {
  const entry = PAGES[pageKey] || PAGES.home;
  if (lang === 'ar' && entry.ar) {
    return { ...entry.ar, path: entry.path };
  }
  if (lang === 'ur' && entry.ur) {
    return { ...entry.ur, path: entry.path };
  }
  return {
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    path: entry.path,
  };
}
