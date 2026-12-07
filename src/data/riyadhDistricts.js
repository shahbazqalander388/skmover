/**
 * Riyadh Districts Structured Dataset for Programmatic Local SEO (EN / AR / UR)
 *
 * Enriched with unique majorRoads, nearbyLandmarks, propertyFocus, and localMovingTips
 * across all 18 districts to provide distinct hyper-local value in English, Arabic, and Urdu.
 */

export const RIYADH_ZONES = [
  'North Riyadh',
  'East Riyadh',
  'Central & West',
  'South Riyadh',
];

export const RIYADH_DISTRICTS = [
  // ── North Riyadh ──────────────────────────────────────────
  {
    slug: 'movers-in-al-malqa-riyadh',
    nameEn: 'Al Malqa',
    nameAr: 'حي الملقا',
    nameUr: 'الملقا',
    zone: 'North Riyadh',
    geo: { lat: 24.8028, lng: 46.6111 },
    postalCode: '13521',
    metaTitle: 'Movers in Al Malqa Riyadh | نقل عفش حي الملقا | SK Movers',
    metaDesc:
      'Specialized villa & apartment movers in Al Malqa, Riyadh along King Salman & Anas Ibn Malik Roads. 30-min truck dispatch, carpentry & packing. Call +966 54 746 9226!',
    dispatchTime: '30-40 min',
    highlights: ['Luxury Villa Shifting', 'High-End Furniture Dismantling', 'Heavy-Duty Bubble Wrap'],
    landmarks: ['King Salman Road', 'Anas Ibn Malik Road'],
    seo: {
      ar: {
        title: 'نقل عفش حي الملقا الرياض | نقل فلل وشقق حي الملقا | اس كي موفرز',
        description:
          'أفضل شركة نقل اثاث في حي الملقا شمال الرياض بالقرب من طريق أنس بن مالك وطريق الملك سلمان: نقل فلل راقية، فك وتركيب مطابخ وغرف نوم. اتصل +966 54 746 9226.',
        keywords: 'نقل عفش حي الملقا, شركة نقل اثاث حي الملقا الرياض, دينا نقل عفش الملقا',
      },
      ur: {
        title: 'الملقا ریاض میں موورز اینڈ پیکرز | ولا اور گھر شفٹنگ | SK Movers',
        description:
          'شمالی ریاض کے علاقے الملقا میں شاہ سلمان روڈ اور انس بن مالک روڈ کے قریب تیز اور محفوظ ولا و اپارٹمنٹ شفٹنگ۔ رابطہ: +966 54 746 9226',
        keywords: 'الملقا موورز ریاض, الملقا فرنیچر شفٹنگ, شمالی ریاض موورز',
      },
    },
    majorRoads: {
      en: ['King Salman Road (Exit 4/5)', 'Anas Ibn Malik Road', 'Al Khair Road', 'King Fahd Road North'],
      ar: ['طريق الملك سلمان (مخرج 4 و 5)', 'طريق أنس بن مالك', 'طريق الخير', 'طريق الملك فهد شمال'],
      ur: ['شاہ سلمان روڈ (ایگزٹ 4/5)', 'انس بن مالک روڈ', 'الخیر روڈ', 'شاہ فہد روڈ نارتھ'],
    },
    nearbyLandmarks: {
      en: ['Riyadh Park Mall (10 min)', 'The Boulevard North Axis', 'Al Malqa Residential Compounds', 'SAR Metro Park & Ride North'],
      ar: ['الرياض بارك مول (10 دقائق)', 'محور بوليفارد شمال', 'المجمعات السكنية بحي الملقا', 'محطة حافلات ومترو الشمال'],
      ur: ['ریاض پارک مال (10 منٹ)', 'بولیوارڈ نارتھ', 'الملقا رہائشی کمپاؤنڈز', 'شمالی میٹرو لنک'],
    },
    propertyFocus: {
      en: 'Al Malqa is dominated by newly built modern duplexes, gated luxury villas, and upscale apartment blocks with wide internal streets and basement garages. Moves here frequently involve oversized marble dining tables, multi-panel sliding wardrobes, outdoor majlis lounges, and delicate smart-home fixtures.',
      ar: 'يتميز حي الملقا بالفلل الدوبلكس الحديثة والمجمعات السكنية الراقية والشوارع الواسعة ذات المداخل المخصصة. تتطلب عمليات النقل هنا عناية فائقة بطاولات الرخام الكبيرة، الدواليب السحاب، المجالس الخارجية، والأجهزة الذكية.',
      ur: 'الملقا میں جدید ڈوپلیکس ولاز، گیٹڈ کمپاؤنڈز اور کشادہ گلیوں والے اپارٹمنٹس زیادہ ہیں۔ یہاں کی شفٹنگ میں بڑے ماربل ڈائننگ ٹیبلز، سلائیڈنگ الماریوں اور آؤٹ ڈور مجالس کی خصوصی حفاظت ضروری ہوتی ہے۔',
    },
    localMovingTips: {
      en: [
        'Book morning slots (8:00 AM–11:00 AM) to avoid evening restaurant & Boulevard traffic near Anas Ibn Malik Road.',
        'Notify gated compound security 24 hours ahead for truck entry permits and loading dock clearance.',
        'Use triple-layer foam corners for marble islands and outdoor pergola seating common in Al Malqa villas.',
      ],
      ar: [
        'يفضل حجز موعد النقل صباحاً (8 إلى 11 صباحاً) لتفادي ازدحام المساء على طريق أنس بن مالك.',
        'قم بإبلاغ أمن المجمع السكني قبل 24 ساعة لإصدار تصريح دخول شاحنة الدينا.',
        'نوصي باستخدام حاميات زوايا ثلاثية الطبقات لطاولات الرخام وجلسات الحدائق الشائعة في فلل الملقا.',
      ],
      ur: [
        'انس بن مالک روڈ کے شام کے رش سے بچنے کے لیے صبح 8 تا 11 بجے کا سلاٹس بک کریں۔',
        'گیٹڈ کمپاؤنڈ سیکیورٹی کو 24 گھنٹے قبل ٹرک انٹری پرمٹ کے لیے آگاہ کریں۔',
        'الملقا کے ولاز میں موجود ماربل اور گارڈن فرنیچر کے لیے ٹرپل لیئر کارنر گارڈز لازمی استعمال کریں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-yasmin-riyadh',
    nameEn: 'Al Yasmin',
    nameAr: 'حي الياسمين',
    nameUr: 'الیاسمین',
    zone: 'North Riyadh',
    geo: { lat: 24.8236, lng: 46.6433 },
    postalCode: '13322',
    metaTitle: 'Movers in Al Yasmin Riyadh | نقل عفش حي الياسمين | SK Movers',
    metaDesc:
      'Trusted home & villa movers in Al Yasmin, Riyadh near Abu Bakr As-Siddiq & Al Thumamah Roads. Carpentry, bubble packing & clean enclosed trucks. Call +966 54 746 9226.',
    dispatchTime: '30-45 min',
    highlights: ['Residential House Moving', 'Bedroom & Kitchen Assembly', 'Clean Enclosed Trucks'],
    landmarks: ['Abu Bakr As-Siddiq Road', 'Al Thumamah Road'],
    seo: {
      ar: {
        title: 'نقل عفش حي الياسمين الرياض | شركة نقل اثاث حي الياسمين | اس كي موفرز',
        description:
          'خدمات نقل عفش متكاملة في حي الياسمين بالرياض قرب طريق أبو بكر الصديق والثمامة: نقل فلل وشقق العائلات مع فك وتركيب وتغليف مضمون.',
        keywords: 'نقل عفش حي الياسمين, شركة نقل اثاث حي الياسمين, دينا نقل عفش الياسمين الرياض',
      },
      ur: {
        title: 'الیاسمین ریاض میں فرنیچر موورز | فیملی ہاؤس شفٹنگ | SK Movers',
        description:
          'الیاسمین ریاض میں ابوبکر صدیق روڈ اور الثمامہ روڈ کے قریب محفوظ فیملی گھر اور ولا شفٹنگ، کچن و بیڈروم اسمبلی کے ساتھ۔',
        keywords: 'الیاسمین موورز ریاض, الیاسمین ہاؤس شفٹنگ, ریاض پیکرز',
      },
    },
    majorRoads: {
      en: ['Abu Bakr As-Siddiq Road (Exit 6)', 'Al Thumamah Road', 'Anas Ibn Malik Road East', 'King Abdulaziz Road'],
      ar: ['طريق أبو بكر الصديق (مخرج 6)', 'طريق الثمامة', 'طريق أنس بن مالك شرق', 'طريق الملك عبدالعزيز'],
      ur: ['ابوبکر صدیق روڈ (ایگزٹ 6)', 'الثمامہ روڈ', 'انس بن مالک روڈ ایسٹ', 'کنگ عبدالعزیز روڈ'],
    },
    nearbyLandmarks: {
      en: ['Yasmin Plaza', 'Al Othaim & Danube North Hubs', 'King Salman Oasis District', 'Princess Nourah University Corridor'],
      ar: ['ياسمين بلازا', 'أسواق الدانوب والعثيم الشمال', 'واحة الملك سلمان', 'محور جامعة الأميرة نورة'],
      ur: ['یاسمین پلازہ', 'ڈینیوب و العثیم نارتھ', 'کنگ سلمان اویسس', 'پرنسس نورہ یونیورسٹی کوریڈور'],
    },
    propertyFocus: {
      en: 'Al Yasmin blends quiet family villa rows with mid-rise residential apartment buildings close to international schools. Street widths allow easy 4.5-meter Dina truck parking right at villa gates, while apartment blocks require coordinated shared-courtyard timing.',
      ar: 'يجمع حي الياسمين بين صفوف الفلل العائلية الهادئة والعمارات السكنية متوسطة الارتفاع قرب المدارس العالمية، مما يسهل وقوف شاحنات الدينا أمام بوابات الفلل مع تنسيق مواعيد التحميل في العمائر.',
      ur: 'الیاسمین میں پرسکون فیملی ولاز اور انٹرنیشنل اسکولوں کے قریب درمیانے درجے کی رہائشی عمارتیں شامل ہیں۔ یہاں ولا گیٹس پر ٹرک پارکنگ آسان ہے جبکہ اپارٹمنٹس میں صحن کی لوڈنگ ٹائمنگ ترتیب دی جاتی ہے۔',
    },
    localMovingTips: {
      en: [
        'Avoid 7:00 AM–8:00 AM and 1:30 PM school drop-off/pickup windows near Al Yasmin international school streets.',
        'Disassemble heavy modular kitchen cabinets and built-in hoods before loading onto padded Dina racks.',
        'Label children’s room cartons separately so beds can be reassembled first on arrival day.',
      ],
      ar: [
        'تجنب فترات الذروة المدرسية (7–8 صباحاً و 1:30 ظهراً) في الشوارع الداخلية القريبة من المدارس.',
        'فك دواليب المطبخ والشفاطات بعناية قبل التحميل للحفاظ على الرخام والمفصلات.',
        'ترقيم كراتين غرف الأطفال لتركيب الأسرة أولاً فور الوصول للمنزل الجديد.',
      ],
      ur: [
        'اسکول اوقات (صبح 7–8 اور دوپہر 1:30) کے رش سے ہٹ کر لوڈنگ شیڈول رکھیں۔',
        'ماڈیولر کچن کیبنٹس کو ماہر کارپینٹر سے کھلوا کر ببل ریپ میں منتقل کریں۔',
        'بچوں کے کمروں کے کارٹنز الگ لیبل کریں تاکہ نئے گھر میں بیڈز سب سے پہلے لگائے جا سکیں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-narjis-riyadh',
    nameEn: 'Al Narjis',
    nameAr: 'حي النرجس',
    nameUr: 'النرجس',
    zone: 'North Riyadh',
    geo: { lat: 24.8462, lng: 46.6782 },
    postalCode: '13324',
    metaTitle: 'Movers in Al Narjis Riyadh | نقل اثاث حي النرجس | SK Movers',
    metaDesc:
      'New-build villa & home movers in Al Narjis, Riyadh near Othman Ibn Affan & King Salman Roads. Scratch-free floor protection & fast setup. Call +966 54 746 9226.',
    dispatchTime: '30-45 min',
    highlights: ['New Villa Shifting', 'Fragile Item Protection', 'Fast Local Dispatch'],
    landmarks: ['Othman Ibn Affan Road', 'King Salman Road'],
    seo: {
      ar: {
        title: 'نقل اثاث حي النرجس الرياض | نقل عفش الفلل الجديدة | اس كي موفرز',
        description:
          'شركة نقل عفش بحي النرجس شمال الرياض قرب طريق عثمان بن عفان وطريق الملك سلمان: حماية الأرضيات الجديدة، تركيب غرف ايكيا وتغليف متكامل.',
        keywords: 'نقل اثاث حي النرجس, نقل عفش حي النرجس الرياض, شركة نقل عفش النرجس',
      },
      ur: {
        title: 'النرجس ریاض میں نئے ولا اور گھر شفٹنگ سروس | SK Movers',
        description:
          'النرجس ریاض میں عثمان بن عفان روڈ اور شاہ سلمان روڈ کے قریب نئے گھروں اور ولاز کی محفوظ شفٹنگ، فرش پروٹیکشن اور فرنیچر اسمبلی۔',
        keywords: 'النرجس موورز ریاض, النرجس ولا شفٹنگ, نارتھ ریاض موورز',
      },
    },
    majorRoads: {
      en: ['Othman Ibn Affan Road', 'King Salman Road', 'Al Rihab Road', 'Airport Highway Link'],
      ar: ['طريق عثمان بن عفان', 'طريق الملك سلمان', 'طريق الرحاب', 'محور طريق المطار'],
      ur: ['عثمان بن عفان روڈ', 'شاہ سلمان روڈ', 'الرحاب روڈ', 'ایئرپورٹ ہائی وے لنک'],
    },
    nearbyLandmarks: {
      en: ['King Khalid International Airport Corridor', 'ROSEN / Modern North Projects', 'Al Narjis Central Park Zones', 'PNU North Gate'],
      ar: ['محور مطار الملك خالد الدولي', 'مشاريع شمال الرياض السكنية الحديثة', 'حدائق حي النرجس', 'البوابة الشمالية لجامعة نورة'],
      ur: ['کنگ خالد ایئرپورٹ کوریڈور', 'جدید نارتھ ریاض ہاؤسنگ پراجیکٹس', 'النرجس پارک زونز', 'PNU نارتھ گیٹ'],
    },
    propertyFocus: {
      en: 'One of Riyadh’s fastest-growing villa and townhouse districts featuring brand-new porcelain floors, multi-level smart townhouses, and ongoing neighborhood construction. Protecting freshly painted walls and polished marble stairs during move-in is our top priority here.',
      ar: 'يعد حي النرجس من أسرع أحياء شمال الرياض نمواً بفلله الحديثة ومنازل التاون هاوس ذات الأرضيات البورسلان والسلالم الرخامية الجديدة، لذا نولي اهتماماً مضاعفاً لحماية الجدران والأرضيات أثناء الإدخال.',
      ur: 'النرجس تیزی سے آباد ہونے والا علاقہ ہے جہاں نئے پورسلین فرش، ٹاؤن ہاؤسز اور جدید ولاز زیادہ ہیں۔ یہاں نئی دیواروں اور ماربل سیڑھیوں کو خراش سے بچانے کے لیے خصوصی احتیاط برتی جاتی ہے۔',
    },
    localMovingTips: {
      en: [
        'Use padded corner guards and floor runners on newly handed-over porcelain tiles and fresh gypsum walls.',
        'Plan alternate truck entry routes around active residential construction blocks in northern Al Narjis.',
        'Pair house moving with brand-new IKEA/Abyat box assembly if moving into a newly purchased villa.',
      ],
      ar: [
        'استخدم أغطية حماية للأرضيات والزوايا للحفاظ على البورسلان والدهانات الجديدة عند استلام الفيلا.',
        'اختر مداخل الشوارع الممهدة للشاحنات بعيداً عن مواقع الإنشاءات في شمال الحي.',
        'ادمج خدمة النقل مع تركيب أثاث ايكيا وأبيات الجديد لتجهيز الفيلا في يوم واحد.',
      ],
      ur: [
        'نئے ولا میں سامان لاتے وقت فرش رنرز اور وال کارنر گارڈز کا استعمال کروائیں۔',
        'شمالی النرجس کی زیرِ تعمیر گلیوں سے بچ کر پکے راستے ٹرک کے لیے منتخب کریں۔',
        'نئے خریدے گئے IKEA یا ابیات فرنیچر کی اسمبلی بھی شفٹنگ کے ساتھ ہی بک کریں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-sahafa-riyadh',
    nameEn: 'Al Sahafa',
    nameAr: 'حي الصحافة',
    nameUr: 'الصحافہ',
    zone: 'North Riyadh',
    geo: { lat: 24.7953, lng: 46.6496 },
    postalCode: '13321',
    metaTitle: 'Movers in Al Sahafa Riyadh | نقل عفش حي الصحافة | SK Movers',
    metaDesc:
      '25-min dispatch apartment & office movers in Al Sahafa, Riyadh along Olaya Street & King Fahd Road. Careful elevator loading & carpentry. Call +966 54 746 9226!',
    dispatchTime: '25-35 min',
    highlights: ['Family Apartment Moving', 'Furniture Reassembly', 'Same-Day Shifting'],
    landmarks: ['Olaya Street', 'King Fahd Road'],
    seo: {
      ar: {
        title: 'نقل عفش حي الصحافة الرياض | نقل شقق ومكاتب الصحافة | اس كي موفرز',
        description:
          'أسرع دينا نقل عفش في حي الصحافة بالرياض على طريق الملك فهد وشارع العليا: وصول خلال 25 دقيقة لنقل الشقق والمكاتب مع التغليف والتركيب.',
        keywords: 'نقل عفش حي الصحافة, دينا نقل عفش الصحافة الرياض, شركة نقل اثاث حي الصحافة',
      },
      ur: {
        title: 'الصحافہ ریاض میں تیز اپارٹمنٹ اور آفس موورز | SK Movers',
        description:
          'الصحافہ ریاض میں اولیا اسٹریٹ اور شاہ فہد روڈ کے قریب 25 منٹ میں ٹرک ڈسپیچ، فیملی اپارٹمنٹ و آفس شفٹنگ اور کارپینٹری۔',
        keywords: 'الصحافہ موورز ریاض, الصحافہ اپارٹمنٹ شفٹنگ, ریاض موونگ سروس',
      },
    },
    majorRoads: {
      en: ['King Fahd Road (Exit 4)', 'Olaya Street North', 'Al Thumamah Road West', 'Anas Ibn Malik South Border'],
      ar: ['طريق الملك فهد (مخرج 4)', 'شارع العليا شمال', 'طريق الثمامة غرب', 'تقاطع أنس بن مالك'],
      ur: ['شاہ فہد روڈ (ایگزٹ 4)', 'اولیا اسٹریٹ نارتھ', 'الثمامہ روڈ ویسٹ', 'انس بن مالک بارڈر'],
    },
    nearbyLandmarks: {
      en: ['Saudi Press Agency / Media Hub', 'Al Sahafa Metro Station Corridor', 'Yasmin & Sahafa Business Strips', 'Al Nakheel / Olaya Access'],
      ar: ['حي الإعلام ووكالة الأنباء', 'محور محطة مترو الصحافة', 'المكاتب التجارية بشارع العليا', 'سريع الملك فهد'],
      ur: ['سعودی پریس ایجنسی ہب', 'الصحافہ میٹرو کوریڈور', 'اولیا کمرشل اسٹرپ', 'شاہ فہد ایکسپریس لنک'],
    },
    propertyFocus: {
      en: 'Al Sahafa has dense modern apartment buildings, serviced family residences, and boutique commercial offices flanking Olaya Street and King Fahd Road. Limited street-side parking makes compact loading and quick elevator cycles essential.',
      ar: 'يضم حي الصحافة كثافة عالية من العمائر السكنية الحديثة والشقق المخدومة والمكاتب التجارية المطلة على شارع العليا وطريق الملك فهد، مما يتطلب سرعة في التحميل وتنظيماً دقيقاً لاستخدام المصاعد.',
      ur: 'الصحافہ میں اولیا اسٹریٹ اور شاہ فہد روڈ کے ساتھ جدید اپارٹمنٹ بلڈنگز اور دفاتر بڑی تعداد میں ہیں۔ پارکنگ محدود ہونے کی وجہ سے تیز لوڈنگ اور لفٹ کوآرڈینیشن نہایت اہم ہے۔',
    },
    localMovingTips: {
      en: [
        'Reserve your apartment building’s service elevator window in advance when moving along Olaya Street.',
        'Schedule mid-morning or early-afternoon loading to bypass King Fahd Road rush-hour congestion.',
        'Use compact wardrobe boxes and shrink-wrapped stacks to maximize each elevator trip.',
      ],
      ar: [
        'احجز مصعد الخدمة بالعمارة مسبقاً عند النقل في الشقق المطلة على شارع العليا.',
        'يفضل التحميل منتصف الصباح أو بعد الظهر لتفادي ذروة طريق الملك فهد.',
        'استخدم كراتين الملابس المعلقة وتغليف القطع المجمعة لتقليل عدد رحلات المصعد.',
      ],
      ur: [
        'اولیا اسٹریٹ کے اپارٹمنٹس میں سروس لفٹ کا وقت پہلے سے ریزرو کروائیں۔',
        'شاہ فہد روڈ کے ٹریفک رش سے بچنے کے لیے صبح دیر یا دوپہر کا وقت منتخب کریں۔',
        'لفٹ کے چکر کم کرنے کے لیے کپڑوں کے وارڈروب کارٹنز اور مضبوط پیکنگ بنڈلز استعمال کریں۔',
      ],
    },
  },
  {
    slug: 'movers-in-hittin-riyadh',
    nameEn: 'Hittin',
    nameAr: 'حي حطين',
    nameUr: 'حطین',
    zone: 'North Riyadh',
    geo: { lat: 24.7645, lng: 46.6025 },
    postalCode: '13516',
    metaTitle: 'Movers in Hittin Riyadh | نقل اثاث حي حطين | SK Movers',
    metaDesc:
      'White-glove villa & luxury home movers in Hittin, Riyadh near Boulevard City & Northern Ring Road. Custom crating for antiques & chandeliers. Call +966 54 746 9226.',
    dispatchTime: '30-40 min',
    highlights: ['Prestige Villa Relocation', 'Custom Crating for Antiques', 'Professional Moving Supervisors'],
    landmarks: ['Riyadh Boulevard', 'Northern Ring Branch Road'],
    seo: {
      ar: {
        title: 'نقل اثاث حي حطين الرياض | نقل فلل وقصور حي حطين | اس كي موفرز',
        description:
          'خدمة نقل اثاث فاخرة في حي حطين الرياض قرب بوليفارد سيتي والدائري الشمالي: تغليف خاص للتحف، اللوحات الفنية، المجالس الفاخرة والفلل الكبيرة.',
        keywords: 'نقل اثاث حي حطين, نقل عفش حي حطين الرياض, شركة نقل فلل حطين',
      },
      ur: {
        title: 'حطین ریاض میں لگژری ولا موورز | وائٹ گلو پیکنگ | SK Movers',
        description:
          'بولیوارڈ سٹی اور ناردرن رنگ روڈ کے قریب حطین ریاض میں لگژری ولاز، قیمتی آرٹ ورک اور فرنیچر کی محفوظ وائٹ گلو شفٹنگ۔',
        keywords: 'حطین موورز ریاض, حطین ولا شفٹنگ, لگژری فرنیچر موورز ریاض',
      },
    },
    majorRoads: {
      en: ['Northern Ring Road (Exit 2)', 'Prince Turki Al Awwal Road', 'King Khalid Road', 'Al Urubah / Hittin Link'],
      ar: ['الطريق الدائري الشمالي (مخرج 2)', 'طريق الأمير تركي الأول', 'طريق الملك خالد', 'محور حي حطين'],
      ur: ['ناردرن رنگ روڈ (ایگزٹ 2)', 'پرنس ترکی الاول روڈ', 'شاہ خالد روڈ', 'حطین لنک روڈ'],
    },
    nearbyLandmarks: {
      en: ['Boulevard Riyadh City & Boulevard World', 'Riyadh Park', 'Diriyah Gate Border', 'Hittin Plaza'],
      ar: ['بوليفارد رياض سيتي وبوليفارد وورلد', 'الرياض بارك', 'حدود بوابة الدرعية', 'حطين بلازا'],
      ur: ['بولیوارڈ ریاض سٹی و ورلڈ', 'ریاض پارک', 'درعیہ گیٹ بارڈر', 'حطین پلازہ'],
    },
    propertyFocus: {
      en: 'Hittin is one of Riyadh’s premier prestige districts, famous for architectural villas, high-ceiling palaces, designer showpieces, large mirrors, and luxury residential compounds bordering Boulevard City and Diriyah.',
      ar: 'يُعد حي حطين من أرقى أحياء الرياض السكنية، ويشتهر بالفلل الفاخرة والأسقف العالية، اللوحات الفنية الضخمة، المرايا المزخرفة، والمجمعات القريبة من البوليفارد والدرعية.',
      ur: 'حطین ریاض کے پوش ترین علاقوں میں سے ہے جہاں لگژری آرکیٹیکچرل ولاز، اونچی چھتیں، قیمتی شیشے، آرٹ پیسز اور بولیوارڈ کے قریب کمپاؤنڈز واقع ہیں۔',
    },
    localMovingTips: {
      en: [
        'Schedule daytime moves (8:00 AM–3:00 PM) before evening Boulevard City & event traffic surges on Prince Turki Al Awwal.',
        'Request custom wooden/cardboard crating for oversized framed artwork, chandeliers, and Italian marble consoles.',
        'Assign a dedicated supervisor when coordinating multi-truck palace or compound moves.',
      ],
      ar: [
        'حدد موعد النقل نهاراً (8 صباحاً – 3 عصراً) قبل بدء ازدحام فعاليات البوليفارد على طريق تركي الأول.',
        'اطلب تغليفاً خاصاً بالكرتون المقوى والفقاعات للوحات الكبيرة والكونسول الرخامي والثريات.',
        'تنسيق مشرف ميداني عند نقل الفلل الكبيرة التي تتطلب أكثر من شاحنة دينا.',
      ],
      ur: [
        'پرنس ترکی الاول پر بولیوارڈ کے شام کے ایونٹ ٹریفک سے بچنے کے لیے دن کا وقت (8 تا 3) رکھیں۔',
        'بڑے آرٹ فریمز، فانوس اور اطالوی ماربل کے لیے خصوصی کارٹن کریٹنگ کروائیں۔',
        'ایک سے زیادہ ٹرک والی بڑی شفٹنگ کے لیے سپروائزر کوآرڈینیشن ضرور شامل کریں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-aqiq-riyadh',
    nameEn: 'Al Aqiq',
    nameAr: 'حي العقيق',
    nameUr: 'العقیق',
    zone: 'North Riyadh',
    geo: { lat: 24.7749, lng: 46.6384 },
    postalCode: '13515',
    metaTitle: 'Movers in Al Aqiq Riyadh | نقل عفش حي العقيق | SK Movers',
    metaDesc:
      '25-min dispatch home & KAFD-area corporate movers in Al Aqiq, Riyadh. Tower apartment & executive office relocation with full packing. Call +966 54 746 9226!',
    dispatchTime: '25-35 min',
    highlights: ['KAFD Area Shifting', 'Corporate & Home Moving', 'Certified Movers'],
    landmarks: ['King Abdullah Financial District (KAFD)', 'Prince Mohammed Ibn Abdulaziz Road'],
    seo: {
      ar: {
        title: 'نقل عفش حي العقيق الرياض | نقل شقق ومكاتب قرب كافد KAFD | اس كي موفرز',
        description:
          'شركة نقل عفش في حي العقيق بالرياض بجوار مركز الملك عبدالله المالي (كافد): نقل مكاتب الشركات والشقق التنفيذية بسرعة وأمان خلال 25 دقيقة.',
        keywords: 'نقل عفش حي العقيق, نقل مكاتب كافد KAFD الرياض, شركة نقل اثاث العقيق',
      },
      ur: {
        title: 'العقیق اور KAFD ریاض میں موورز | کارپوریٹ و ہوم شفٹنگ | SK Movers',
        description:
          'کنگ عبداللہ فنانشل ڈسٹرکٹ (KAFD) کے ساتھ العقیق ریاض میں دفاتر، ایگزیکٹو اپارٹمنٹس اور گھروں کی 25 منٹ میں تیز اور محفوظ شفٹنگ۔',
        keywords: 'العقیق موورز ریاض, KAFD آفس شفٹنگ, العقیق اپارٹمنٹ موونگ',
      },
    },
    majorRoads: {
      en: ['King Fahd Road (KAFD Exits 3/4)', 'Northern Ring Road', 'Al Imam Saud Ibn Faisal Road', 'Al Thumamah West'],
      ar: ['طريق الملك فهد (مخارج كافد 3 و 4)', 'الطريق الدائري الشمالي', 'طريق الإمام سعود بن فيصل', 'تقاطع الثمامة'],
      ur: ['شاہ فہد روڈ (KAFD ایگزٹ 3/4)', 'ناردرن رنگ روڈ', 'امام سعود بن فیصل روڈ', 'الثمامہ ویسٹ'],
    },
    nearbyLandmarks: {
      en: ['King Abdullah Financial District (KAFD)', 'KAFD Metro Hub', 'Riyadh Park', 'Al Aqiq Towers & Business Parks'],
      ar: ['مركز الملك عبدالله المالي (كافد)', 'محطة مترو كافد الرئيسية', 'الرياض بارك', 'أبراج ومجمعات العقيق التجارية'],
      ur: ['کنگ عبداللہ فنانشل ڈسٹرکٹ (KAFD)', 'KAFD میٹرو اسٹیشن', 'ریاض پارک', 'العقیق بزنس ٹاورز'],
    },
    propertyFocus: {
      en: 'Bordering KAFD, Al Aqiq hosts executive apartments, modern business offices, and residential family villas. Tower residences and commercial suites near KAFD frequently require loading-bay booking, service-elevator padding, and weekend office schedules.',
      ar: 'يقع حي العقيق ملاصقاً لكافد ويضم شققاً تنفيذية، مكاتب شركات حديثة، وفللاً سكنية. تتطلب الأبراج السكنية والتجارية تنسيق أرصفة التحميل وحماية مصاعد الخدمة.',
      ur: 'KAFD کے ساتھ واقع العقیق میں ایگزیکٹو اپارٹمنٹس، جدید دفاتر اور فیملی ولاز شامل ہیں۔ یہاں ٹاورز میں لوڈنگ بے بکنگ اور سروس لفٹ پروٹیکشن بنیادی ضرورت ہے۔',
    },
    localMovingTips: {
      en: [
        'Arrange tower management loading-bay approval 48 hours ahead for KAFD-adjacent residences and offices.',
        'Use Friday–Saturday schedules for office moves to bypass peak weekday King Fahd Road corporate traffic.',
        'Pack dual-monitor workstations and electronics in anti-static cushioned cartons.',
      ],
      ar: [
        'احصل على موافقة إدارة البرج لرصيف التحميل قبل 48 ساعة في الأبراج القريبة من كافد.',
        'جدول نقل المكاتب يومي الجمعة والسبت لتجنب ذروة الدوام على طريق الملك فهد.',
        'استخدم كراتين مبطنة ومحمية للشاشات وأجهزة العمل المكتبية.',
      ],
      ur: [
        'KAFD کے قریبی ٹاورز میں لوڈنگ بے کی منظوری 48 گھنٹے پہلے حاصل کریں۔',
        'دفاتر کی شفٹنگ جمعہ یا ہفتہ کو رکھیں تاکہ ورک ڈیز کا ٹریفک متاثر نہ کرے۔',
        'مانیٹرز اور کمپیوٹرز کو علیحدہ ببل کشنڈ کارٹنز میں پیک کروائیں۔',
      ],
    },
  },

  // ── East Riyadh ───────────────────────────────────────────
  {
    slug: 'movers-in-al-rawdah-riyadh',
    nameEn: 'Al Rawdah',
    nameAr: 'حي الروضة',
    nameUr: 'الروضہ',
    zone: 'East Riyadh',
    geo: { lat: 24.7578, lng: 46.7725 },
    postalCode: '13211',
    metaTitle: 'Movers in Al Rawdah Riyadh | نقل اثاث حي الروضة | SK Movers',
    metaDesc:
      'Family home & villa movers in Al Rawdah, East Riyadh near Khurais Road & Eastern Ring. Glassware packing, bedroom assembly & fair rates. Call +966 54 746 9226.',
    dispatchTime: '30-40 min',
    highlights: ['Family Compound Moves', 'Careful Packing of Glassware', 'Affordable Local Rates'],
    landmarks: ['Khurais Road', 'Hassan Ibn Ali Street'],
    seo: {
      ar: {
        title: 'نقل اثاث حي الروضة الرياض | شركة نقل عفش شرق الرياض | اس كي موفرز',
        description:
          'شركة نقل عفش في حي الروضة شرق الرياض قرب طريق خريص والدائري الشرقي: نقل منازل العائلات والفلل مع تغليف الزجاج وفك وتركيب كامل بأسعار مناسبة.',
        keywords: 'نقل اثاث حي الروضة, نقل عفش حي الروضة الرياض, دينا نقل عفش شرق الرياض',
      },
      ur: {
        title: 'الروضہ مشرقی ریاض میں فیملی موورز | ہاؤس شفٹنگ | SK Movers',
        description:
          'مشرقی ریاض کے علاقے الروضہ میں خریص روڈ کے قریب فیملی گھروں اور کمپاؤنڈز کی محفوظ اور مناسب ریٹس پر شفٹنگ۔',
        keywords: 'الروضہ موورز ریاض, مشرقی ریاض ہاؤس شفٹنگ, فرنیچر موورز',
      },
    },
    majorRoads: {
      en: ['Khurais Road (Exit 26/27)', 'Eastern Ring Road (Exit 11/12)', 'Abdurrahman Al Ghafiqi Street', 'Hassan Ibn Ali Street'],
      ar: ['طريق خريص (مخرج 26 و 27)', 'الطريق الدائري الشرقي (مخرج 11 و 12)', 'شارع عبدالرحمن الغافقي', 'شارع حسن بن علي'],
      ur: ['خریص روڈ (ایگزٹ 26/27)', 'ایسٹرن رنگ روڈ (ایگزٹ 11/12)', 'عبدالرحمن الغافقی اسٹریٹ', 'حسن بن علی اسٹریٹ'],
    },
    nearbyLandmarks: {
      en: ['Al Rawdah Park', 'Khurais Mall', 'King Abdulaziz Public Library East', 'Saudi Electricity / East Business Hub'],
      ar: ['حديقة الروضة', 'خريص مول', 'مكتبة الملك عبدالعزيز العامة', 'مراكز الخدمات التجارية بشرق الرياض'],
      ur: ['الروضہ پارک', 'خریص مال', 'کنگ عبدالعزیز پبلک لائبریری', 'ایسٹ ریاض بزنس سینٹر'],
    },
    propertyFocus: {
      en: 'Established East Riyadh neighborhood known for spacious multi-generational family villas, traditional wooden furniture, and mature tree-lined streets connecting Khurais Road and Eastern Ring.',
      ar: 'يُعد حي الروضة من أحياء شرق الرياض العريقة، ويتميز بالفلل العائلية الواسعة، الأثاث الخشبي الثقيل، والشوارع الهادئة المتصلة بطريق خريص والدائري الشرقي.',
      ur: 'الروضہ مشرقی ریاض کا معروف خاندانی علاقہ ہے جہاں کشادہ فیملی ولاز، مضبوط لکڑی کا فرنیچر اور خریص و ایسٹرن رنگ روڈ سے منسلک پرسکون گلیاں ہیں۔',
    },
    localMovingTips: {
      en: [
        'Use thick quilted blankets and corner straps for solid wood buffets and heavy classic dining sets common in Al Rawdah homes.',
        'Avoid Khurais Road & Eastern Ring Exit 11–12 bottlenecks between 4:30 PM and 7:30 PM.',
        'Separate fragile dining glassware into double-walled dish-pack cartons.',
      ],
      ar: [
        'استخدم البطانيات المبطنة لحماية الأثاث الخشبي الكلاسيكي والبوفيهات الثقيلة في منازل الروضة.',
        'تجنب أوقات الزحام عند مخارج خريص والدائري الشرقي 11 و12 من 4:30 حتى 7:30 مساءً.',
        'تعبئة أطقم الضيافة والزجاجيات في كراتين مزدوجة الجدران ومقسمة داخلياً.',
      ],
      ur: [
        'الروضہ کے گھروں کے بھاری لکڑی کے فرنیچر اور بوفے سیٹس کے لیے گدے دار کمبل اور اسٹریپس استعمال کریں۔',
        'خریص اور ایگزٹ 11–12 کے شام 4:30 تا 7:30 کے رش سے بچیں۔',
        'کانچ اور شیشے کے برتنوں کو ڈبل وال کارٹنز میں الگ پیک کروائیں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-yarmouk-riyadh',
    nameEn: 'Al Yarmouk',
    nameAr: 'حي اليرموك',
    nameUr: 'الیرموک',
    zone: 'East Riyadh',
    geo: { lat: 24.8091, lng: 46.7865 },
    postalCode: '13243',
    metaTitle: 'Movers in Al Yarmouk Riyadh | نقل عفش حي اليرموك | SK Movers',
    metaDesc:
      'Reliable movers in Al Yarmouk, East Riyadh near Dammam Branch Road & Al Sahaba Street. Spacious Dina trucks, kitchen assembly & quick dispatch. Call +966 54 746 9226.',
    dispatchTime: '30-45 min',
    highlights: ['Spacious Dina Trucks', 'Apartment Shifting', 'Kitchen Cabinet Assembly'],
    landmarks: ['Dammam Branch Road', 'Al Sahaba Street'],
    seo: {
      ar: {
        title: 'نقل عفش حي اليرموك الرياض | دينا نقل اثاث اليرموك | اس كي موفرز',
        description:
          'أفضل شركة نقل عفش في حي اليرموك شرق الرياض قرب طريق الدمام وشارع الصحابة: دينا واسعة، فك وتركيب المطابخ، ونقل شقق وفلل بأسعار ممتازة.',
        keywords: 'نقل عفش حي اليرموك, دينا نقل عفش اليرموك الرياض, شركة نقل اثاث اليرموك',
      },
      ur: {
        title: 'الیرموک مشرقی ریاض میں موورز | دمام روڈ و اپارٹمنٹ شفٹنگ | SK Movers',
        description:
          'الیرموک ریاض میں دمام برانچ روڈ اور الصحابہ اسٹریٹ کے قریب کشادہ ٹرکوں کے ساتھ گھر، اپارٹمنٹ اور کچن اسمبلی سروس۔',
        keywords: 'الیرموک موورز ریاض, الیرموک ہاؤس شفٹنگ, مشرقی ریاض ٹرک سروس',
      },
    },
    majorRoads: {
      en: ['Dammam Branch Road (Exit 8/9)', 'Al Sahaba Street', 'Sheikh Jaber Al Ahmad Al Sabah Road', 'Al Thumamah East'],
      ar: ['طريق الدمام الفرعي (مخرج 8 و 9)', 'شارع الصحابة', 'طريق الشيخ جابر الصباح', 'امتداد الثمامة شرق'],
      ur: ['دمام برانچ روڈ (ایگزٹ 8/9)', 'الصحابہ اسٹریٹ', 'شیخ جابر الصباح روڈ', 'الثمامہ ایسٹ'],
    },
    nearbyLandmarks: {
      en: ['Atyaf Mall Al Yarmouk', 'Imam University East Corridor', 'Dammam Highway Commercial Strip', 'King Abdullah International Gardens Link'],
      ar: ['أطياف مول اليرموك', 'محور جامعة الإمام شرق', 'المراكز التجارية بطريق الدمام', 'امتداد طريق الشيخ جابر'],
      ur: ['اطیاف مال الیرموک', 'امام یونیورسٹی ایسٹ کوریڈور', 'دمام ہائی وے کمرشل اسٹرپ', 'شیخ جابر ایکسپریس لنک'],
    },
    propertyFocus: {
      en: 'Al Yarmouk combines popular family apartment buildings near Atyaf Mall and Al Sahaba Street with newer duplex residential blocks stretching toward Sheikh Jaber Road, making it a busy East-to-North and intercity Dammam relocation hub.',
      ar: 'يجمع حي اليرموك بين الشقق العائلية المزدحمة قرب أطياف مول وشارع الصحابة والفلل الدوبلكس الحديثة باتجاه طريق الشيخ جابر، ويعد نقطة انطلاق رئيسية للنقل نحو شمال الرياض والدمام.',
      ur: 'الیرموک میں اطیاف مال اور الصحابہ اسٹریٹ کے قریب فیملی اپارٹمنٹس اور شیخ جابر روڈ کی طرف نئے ڈوپلیکس گھر شامل ہیں۔ یہ مشرقی ریاض سے دمام اور نارتھ ریاض شفٹنگ کا اہم مرکز ہے۔',
    },
    localMovingTips: {
      en: [
        'Use direct Dammam Highway Exit 8 access when relocating between Al Yarmouk and Dammam/Khobar.',
        'Allow extra time for kitchen dismantling and countertop crating in duplex rental units.',
        'Keep curbside clearance open for 6-meter enclosed Dina trucks on busy Al Sahaba commercial streets.',
      ],
      ar: [
        'استفد من القرب المباشر لطريق الدمام مخرج 8 عند الانتقال إلى المنطقة الشرقية أو شمال الرياض.',
        'تأكد من قياس مساحات المطبخ عند نقل الدواليب الجاهزة بين شقق الدوبلكس.',
        'احجز موقفاً أمام العمارة عند التحميل من الشوارع التجارية القريبة من شارع الصحابة.',
      ],
      ur: [
        'دمام یا الخبر شفٹ ہوتے وقت ایگزٹ 8 دمام ہائی وے کا براہ راست راستہ فائدہ مند رہتا ہے۔',
        'ڈوپلیکس اپارٹمنٹس میں کچن کیبنٹس منتقل کرتے وقت سائز کی پیمائش ضرور چیک کریں۔',
        'الصحابہ اسٹریٹ کی مصروف گلیوں میں ٹرک پارکنگ کے لیے پہلے سے جگہ خالی رکھیں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-munsiyah-riyadh',
    nameEn: 'Al Munsiyah',
    nameAr: 'حي المونسية',
    nameUr: 'المونسیہ',
    zone: 'East Riyadh',
    geo: { lat: 24.8389, lng: 46.7588 },
    postalCode: '13253',
    metaTitle: 'Movers in Al Munsiyah Riyadh | نقل اثاث حي المونسية | SK Movers',
    metaDesc:
      '24/7 duplex & villa movers in Al Munsiyah, Riyadh along Al Thumamah & Sheikh Hassan Road. Carton packing, carpentry & fast dispatch. Call +966 54 746 9226!',
    dispatchTime: '30-45 min',
    highlights: ['Duplex & Villa Moving', 'Carton Packaging', 'Reliable 24/7 Crew'],
    landmarks: ['Al Thumamah Road', 'Sheikh Hassan Ibn Hussein Ibn Ali Road'],
    seo: {
      ar: {
        title: 'نقل اثاث حي المونسية الرياض | نقل فلل ودوبلكس المونسية | اس كي موفرز',
        description:
          'شركة نقل اثاث في حي المونسية بالرياض على طريق الثمامة وطريق الشيخ حسن بن حسين: نقل فلل الدوبلكس والشقق مع كراتين وتغليف شامل 24 ساعة.',
        keywords: 'نقل اثاث حي المونسية, نقل عفش المونسية الرياض, دينا نقل عفش المونسية',
      },
      ur: {
        title: 'المونسیہ ریاض میں موورز | ڈوپلیکس ولا اور اپارٹمنٹ شفٹنگ | SK Movers',
        description:
          'المونسیہ ریاض میں الثمامہ روڈ اور شیخ حسن روڈ کے قریب 24/7 ڈوپلیکس ولا و فلیٹ شفٹنگ، کارٹن پیکنگ اور فرنیچر اسمبلی۔',
        keywords: 'المونسیہ موورز ریاض, المونسیہ ولا شفٹنگ, ایسٹ ریاض موورز',
      },
    },
    majorRoads: {
      en: ['Al Thumamah Road', 'Sheikh Hassan Ibn Hussein Ibn Ali Road', 'Dammam Highway North Link', 'King Abdullah Road East'],
      ar: ['طريق الثمامة', 'طريق الشيخ حسن بن حسين بن علي', 'امتداد طريق الدمام', 'طريق الملك عبدالله شرق'],
      ur: ['الثمامہ روڈ', 'شیخ حسن بن حسین روڈ', 'دمام ہائی وے لنک', 'کنگ عبداللہ روڈ ایسٹ'],
    },
    nearbyLandmarks: {
      en: ['Roshan Front / Expo Link', 'Al Munsiyah Residential Compounds', 'Al Janadriyah Road Junction', 'Sabya & East Shopping Strips'],
      ar: ['قرب واجهة روشن ومعارض الرياض', 'مجمعات المونسية السكنية', 'تقاطع طريق الجنادرية', 'الأسواق الحديثة بحي المونسية'],
      ur: ['روشن فرنٹ لنک', 'المونسیہ رہائشی کمپاؤنڈز', 'الجنادریہ روڈ جنکشن', 'المونسیہ شاپنگ اسٹرپ'],
    },
    propertyFocus: {
      en: 'Al Munsiyah features fast-expanding gated housing compounds, contemporary townhouses, and family duplex villas where stairs are narrow and bedrooms sit across two or three upper floors.',
      ar: 'يتميز حي المونسية بمجمعاته السكنية المتوسعة ومنازل التاون هاوس وفلل الدوبلكس العائلية التي تتطلب مهارة في تنزيل الغرف من الأدوار العلوية.',
      ur: 'المونسیہ میں تیزی سے آباد ہونے والے رہائشی کمپاؤنڈز، جدید ٹاؤن ہاؤسز اور کثیر المنزلہ ڈوپلیکس ولاز موجود ہیں جہاں اوپر کی منزلوں سے فرنیچر اتارنے میں مہارت درکار ہوتی ہے۔',
    },
    localMovingTips: {
      en: [
        'Dismantle king-size headboards and sliding closets completely before navigating narrow townhouse stair turns.',
        'Coordinate compound gate pass numbers in advance if moving into Roshan or neighboring gated developments.',
        'Schedule morning moves on weekdays to clear Al Thumamah roundabouts comfortably.',
      ],
      ar: [
        'فك هياكل الأسرة الكبيرة والدواليب قبل إنزالها عبر سلالم منازل الدوبلكس والتاون هاوس.',
        'جهز تصريح الدخول المسبق لمجمعات المونسية السكنية لتفادي أي تأخير عند البوابة.',
        'يفضل التحرك صباحاً لتجنب الازدحام عند دوارات طريق الثمامة.',
      ],
      ur: [
        'ٹاؤن ہاؤسز کی تنگ سیڑھیوں سے گزارنے سے پہلے بڑے بیڈز اور الماریاں مکمل طور پر کھلوا لیں۔',
        'کمپاؤنڈ گیٹ پاس نمبر پہلے سے تیار رکھیں تاکہ ٹرک گیٹ پر نہ رکے۔',
        'الثمامہ روڈ کے راؤنڈ اباؤٹ رش سے بچنے کے لیے صبح سویرے شفٹنگ شروع کریں۔',
      ],
    },
  },
  {
    slug: 'movers-in-qurtubah-riyadh',
    nameEn: 'Qurtubah',
    nameAr: 'حي قرطبة',
    nameUr: 'قرطبہ',
    zone: 'East Riyadh',
    geo: { lat: 24.8152, lng: 46.7368 },
    postalCode: '13244',
    metaTitle: 'Movers in Qurtubah Riyadh | نقل عفش حي قرطبة | SK Movers',
    metaDesc:
      'Corporate & residential movers in Qurtubah, Riyadh near SABIC HQ, Airport Road & Business Gate. Fast dispatch, IT & furniture assembly. Call +966 54 746 9226!',
    dispatchTime: '30-40 min',
    highlights: ['Business Bay & Residence Shifting', 'Curtain & AC Installation Support', 'Safe Loading'],
    landmarks: ['SABIC Headquarters', 'Airport Road'],
    seo: {
      ar: {
        title: 'نقل عفش حي قرطبة الرياض | نقل منازل ومكاتب حي قرطبة | اس كي موفرز',
        description:
          'شركة نقل عفش في حي قرطبة بالرياض قرب مقر سابك وبوابة الأعمال وطريق المطار: نقل شقق ومنازل ومكاتب مع فك وتركيب الستائر والأثاث.',
        keywords: 'نقل عفش حي قرطبة, شركة نقل اثاث قرطبة الرياض, دينا نقل عفش قرطبة',
      },
      ur: {
        title: 'قرطبہ ریاض میں موورز | سابک اور ایئرپورٹ روڈ شفٹنگ | SK Movers',
        description:
          'قرطبہ ریاض میں SABIC ہیڈکوارٹر، بزنس گیٹ اور ایئرپورٹ روڈ کے قریب محفوظ گھر، فلیٹ اور آفس شفٹنگ۔ رابطہ: +966 54 746 9226',
        keywords: 'قرطبہ موورز ریاض, قرطبہ ہاؤس شفٹنگ, ایئرپورٹ روڈ موورز',
      },
    },
    majorRoads: {
      en: ['Airport Road (King Khalid Hwy)', 'Northern Ring Road East (Exit 8)', 'Al Thumamah Road', 'Said Ibn Zaid Street'],
      ar: ['طريق المطار (مطار الملك خالد)', 'الدائري الشمالي شرق (مخرج 8)', 'طريق الثمامة', 'شارع سعيد بن زيد'],
      ur: ['ایئرپورٹ روڈ', 'ناردرن رنگ روڈ ایسٹ (ایگزٹ 8)', 'الثمامہ روڈ', 'سعید بن زید اسٹریٹ'],
    },
    nearbyLandmarks: {
      en: ['SABIC Headquarters', 'Business Gate & Granada Business Hub', 'Roshan Front Mall', 'Princess Nourah Metro Link'],
      ar: ['مقر شركة سابك الرئيسي', 'بوابة الأعمال وغرناطة للأعمال', 'واجهة روشن', 'محور مترو جامعة الأميرة نورة'],
      ur: ['SABIC ہیڈکوارٹرز', 'بزنس گیٹ اور غرناطہ بزنس ہب', 'روشن فرنٹ مال', 'ایئرپورٹ میٹرو لنک'],
    },
    propertyFocus: {
      en: 'Strategically placed near SABIC HQ, Business Gate, and Airport Road, Qurtubah houses executive apartments, expat family villas, and corporate office suites demanding punctual scheduling and clean white-glove packing.',
      ar: 'يتميز حي قرطبة بموقعه الاستراتيجي قرب سابك وبوابة الأعمال وطريق المطار، ويضم شققاً تنفيذية، فلل عائلات، ومكاتب شركات تتطلب التزاماً دقيقاً بالمواعيد.',
      ur: 'سابک، بزنس گیٹ اور ایئرپورٹ روڈ کے قریب ہونے کی وجہ سے قرطبہ میں ایگزیکٹو اپارٹمنٹس، فیملی ولاز اور کارپوریٹ دفاتر شامل ہیں جہاں وقت کی پابندی نہایت اہم ہے۔',
    },
    localMovingTips: {
      en: [
        'Avoid morning Airport Road & Business Gate Exit 8 peak congestion (7:30 AM–9:00 AM) for faster transit.',
        'Pack electronics and work-from-home dual monitors in dedicated padded boxes.',
        'Request curtain rod & wall-mounted TV bracket removal during initial carpentry disassembly.',
      ],
      ar: [
        'تجنب ذروة طريق المطار ومخرج 8 الصباحية (7:30 إلى 9 صباحاً) لسرعة وصول الشاحنة.',
        'تغليف شاشات العمل وأجهزة المكاتب المنزلية في كراتين مبطنة خاصة.',
        'اطلب فك وإعادة تركيب الستائر وحوامل الشاشات ضمن قائمة النجارة المسبقة.',
      ],
      ur: [
        'ایئرپورٹ روڈ اور ایگزٹ 8 کے صبح 7:30 تا 9 بجے کے رش سے ہٹ کر ٹرک ٹائمنگ رکھیں۔',
        'ورک فرام ہوم کمپیوٹرز اور مانیٹرز کو علیحدہ ببل پیکڈ بکسز میں رکھوائیں۔',
        'کارپینٹری ٹیم سے پردوں اور ٹی وی بریکٹس کی فِٹنگ پہلے سے کنفرم کر لیں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-hamra-riyadh',
    nameEn: 'Al Hamra',
    nameAr: 'حي الحمراء',
    nameUr: 'الحمراء',
    zone: 'East Riyadh',
    geo: { lat: 24.7786, lng: 46.7548 },
    postalCode: '13215',
    metaTitle: 'Movers in Al Hamra Riyadh | نقل اثاث حي الحمراء | SK Movers',
    metaDesc:
      '25-min dispatch home & villa movers in Al Hamra, Riyadh near Al Hamra Mall & Eastern Ring Road. Electronics cushioning & carpentry. Call +966 54 746 9226!',
    dispatchTime: '25-35 min',
    highlights: ['Residential & Villa Moving', 'Electronics Cushioning', 'Skilled Carpenter Service'],
    landmarks: ['Eastern Ring Road', 'Al Hamra Mall'],
    seo: {
      ar: {
        title: 'نقل اثاث حي الحمراء الرياض | نقل فلل وشقق حي الحمراء | اس كي موفرز',
        description:
          'أفضل شركة نقل عفش في حي الحمراء شرق الرياض قرب الحمراء مول والدائري الشرقي: وصول خلال 25 دقيقة لنقل الفلل والشقق والأجهزة الإلكترونية.',
        keywords: 'نقل اثاث حي الحمراء, نقل عفش حي الحمراء الرياض, دينا نقل عفش الحمراء',
      },
      ur: {
        title: 'الحمراء ریاض میں موورز | الحمراء مال کے قریب ہاؤس شفٹنگ | SK Movers',
        description:
          'الحمراء ریاض میں ایسٹرن رنگ روڈ اور الحمراء مال کے قریب 25 منٹ میں گھر، ولا اور الیکٹرانکس کی محفوظ شفٹنگ۔',
        keywords: 'الحمراء موورز ریاض, الحمراء ہاؤس شفٹنگ, ایسٹ ریاض موورز',
      },
    },
    majorRoads: {
      en: ['Eastern Ring Road (Exit 10)', 'King Abdullah Road East', 'Al Hasan Ibn Hussein Road', 'Khalid Ibn Al Walid Street'],
      ar: ['الطريق الدائري الشرقي (مخرج 10)', 'طريق الملك عبدالله شرق', 'شارع الحسن بن حسين', 'شارع خالد بن الوليد'],
      ur: ['ایسٹرن رنگ روڈ (ایگزٹ 10)', 'کنگ عبداللہ روڈ ایسٹ', 'الحسن بن حسین اسٹریٹ', 'خالد بن الولید اسٹریٹ'],
    },
    nearbyLandmarks: {
      en: ['Al Hamra Mall', 'Granada Mall (5 min)', 'King Abdullah Metro Interchange', 'Al Hamra Residential Gardens'],
      ar: ['الحمراء مول', 'غرناطة مول (5 دقائق)', 'تقاطع مترو طريق الملك عبدالله', 'حدائق حي الحمراء'],
      ur: ['الحمراء مال', 'غرناطہ مال (5 منٹ)', 'کنگ عبداللہ میٹرو انٹرچینج', 'الحمراء پارکس'],
    },
    propertyFocus: {
      en: 'Al Hamra offers direct Eastern Ring Exit 10 access and features well-established family villas, renovated apartments, and major retail corridors around Al Hamra and Granada Malls.',
      ar: 'يتميز حي الحمراء بسهولة الوصول عبر مخرج 10 للدائري الشرقي، ويضم فللاً عائلية مستقرة وشققاً مجددة قريبة من الحمراء مول وغرناطة مول.',
      ur: 'الحمراء ایسٹرن رنگ روڈ ایگزٹ 10 پر واقع ہے جہاں کشادہ فیملی ولاز، جدید اپارٹمنٹس اور الحمراء و غرناطہ مال کے قریب رہائشی علاقے شامل ہیں۔',
    },
    localMovingTips: {
      en: [
        'Use bubble wrap + upright TV cartons for large OLED screens and home theater systems.',
        'Avoid Thursday/Friday evening mall traffic around Eastern Ring Exit 10 and Khalid Ibn Al Walid Street.',
        'Wrap refrigerators upright with thick blankets and allow settling time after plug-in.',
      ],
      ar: [
        'استخدم كراتين مخصصة عمودية للشاشات الكبيرة وأنظمة الصوت المنزلية.',
        'يفضل تجنب مساء الخميس والجمعة حول الحمراء مول ومخرج 10 لسهولة حركة الشاحنة.',
        'نقل الثلاجات بوضع رأسي آمن وتغليفها ببطانيات سميكة لحمايتها.',
      ],
      ur: [
        'بڑی ایل ای ڈی اسکرینز اور ہوم تھیٹر کے لیے ببل ریپ اور سیدھے کارٹنز استعمال کریں۔',
        'جمعرات اور جمعہ کی شام الحمراء مال کے رش سے ہٹ کر شفٹنگ کا وقت طے کریں۔',
        'فریج کو سیدھی حالت میں کمبل اور اسٹریپس سے باندھ کر منتقل کروائیں۔',
      ],
    },
  },

  // ── Central & West ────────────────────────────────────────
  {
    slug: 'movers-in-al-olaya-riyadh',
    nameEn: 'Al Olaya',
    nameAr: 'حي العليا',
    nameUr: 'العُلیا / اولیا',
    zone: 'Central & West',
    geo: { lat: 24.7087, lng: 46.6806 },
    postalCode: '12211',
    metaTitle: 'Movers in Al Olaya Riyadh | نقل عفش حي العليا | SK Movers',
    metaDesc:
      '20-min dispatch office & tower apartment movers in Al Olaya, Riyadh near Kingdom Centre & Al Faisaliah. Weekend/night commercial & IT moves. Call +966 54 746 9226!',
    dispatchTime: '20-30 min',
    highlights: ['Commercial Office Relocation', 'High-Rise Tower Apartment Moves', 'Express City Dispatch'],
    landmarks: ['Kingdom Centre', 'Al Faisaliah Tower', 'Olaya Street'],
    seo: {
      ar: {
        title: 'نقل عفش حي العليا الرياض | نقل مكاتب وشقق الأبراج بالعليا | اس كي موفرز',
        description:
          'أسرع شركة نقل عفش ومكاتب في حي العليا الرياض قرب برج المملكة والفيصلية: وصول خلال 20 دقيقة، نقل ليلي للشركات وشقق الأبراج مع حماية المصاعد.',
        keywords: 'نقل عفش حي العليا, نقل مكاتب حي العليا الرياض, شركة نقل اثاث العليا',
      },
      ur: {
        title: 'اولیا ریاض میں موورز | آفس، ٹاور اور اپارٹمنٹ شفٹنگ | SK Movers',
        description:
          'کنگڈم سینٹر اور الفیصلیہ ٹاور کے قریب اولیا ریاض میں 20 منٹ میں تیز ٹرک ڈسپیچ، ہائی رائز اپارٹمنٹس اور کارپوریٹ دفاتر کی محفوظ منتقلی۔',
        keywords: 'اولیا موورز ریاض, اولیا آفس شفٹنگ, کنگڈم ٹاور موورز',
      },
    },
    majorRoads: {
      en: ['Olaya Street', 'King Fahd Road Central', 'Tahlia Street (Prince Mohammed Ibn Abdulaziz)', 'Makkah Al Mukarramah Road'],
      ar: ['شارع العليا العام', 'طريق الملك فهد وسط الرياض', 'شارع التحلية', 'طريق مكة المكرمة'],
      ur: ['اولیا اسٹریٹ', 'شاہ فہد روڈ سینٹرل', 'التحلیہ اسٹریٹ', 'مکہ المکرمہ روڈ'],
    },
    nearbyLandmarks: {
      en: ['Kingdom Centre Tower', 'Al Faisaliah Tower', 'Centria Mall & Tahlia Hub', 'Olaya Metro Hub'],
      ar: ['برج المملكة', 'برج الفيصلية', 'سنتريا مول وشارع التحلية', 'محطة مترو العليا'],
      ur: ['کنگڈم سینٹر ٹاور', 'الفیصلیہ ٹاور', 'سینٹریا مال اور التحلیہ', 'اولیا میٹرو اسٹیشن'],
    },
    propertyFocus: {
      en: 'Riyadh’s commercial and high-rise heartland around Kingdom Centre, Al Faisaliah, and Tahlia Street. Relocations here frequently involve tower service elevators, narrow rear loading bays, glass conference tables, and IT server racks.',
      ar: 'قلب الرياض التجاري والمالي حول برج المملكة والفيصلية والتحلية. تعتمد عمليات النقل هنا على تنسيق مصاعد الخدمة الخلفية، حماية الزجاج المكتبي، ونقل خزائن السيرفرات والأجهزة.',
      ur: 'اولیا ریاض کا مرکزی تجارتی و ہائی رائز مرکز ہے جہاں کنگڈم سینٹر اور الفیصلیہ کے ارد گرد بلند ٹاورز اور دفاتر ہیں۔ یہاں سروس لفٹ، عقبی لوڈنگ بے اور آئی ٹی آلات کی حفاظت بنیادی ضرورت ہے۔',
    },
    localMovingTips: {
      en: [
        'Schedule corporate office and tower moves after 6:00 PM or on Friday/Saturday to bypass Olaya & Tahlia rush hours.',
        'Obtain tower loading-bay and service-elevator permissions from building security 24–48 hours early.',
        'Protect marble tower lobbies with hardboard floor sheets and padded hand-truck tires.',
      ],
      ar: [
        'يفضل تنفيذ نقل المكاتب والأبراج بعد السادسة مساءً أو يومي الجمعة والسبت لتفادي زحام العليا والتحلية.',
        'تنسيق تصريح التحميل ومصعد الخدمة مع إدارة البرج قبل يومين.',
        'استخدام ألواح حماية الأرضيات وعربات مطاطية مبطنة في مداخل الأبراج الرخامية.',
      ],
      ur: [
        'اولیا اور التحلیہ کے رش سے بچنے کے لیے دفتر یا ٹاور شفٹنگ شام 6 بجے کے بعد یا ویک اینڈ پر رکھیں۔',
        'ٹاور مینجمنٹ سے سروس لفٹ اور لوڈنگ بے کا پرمٹ 1–2 دن پہلے حاصل کریں۔',
        'ماربل لابی کی حفاظت کے لیے ربر ٹائر ٹرالی اور فلور پروٹیکشن لازمی استعمال کروائیں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-sulaimaniyah-riyadh',
    nameEn: 'Al Sulaimaniyah',
    nameAr: 'حي السليمانية',
    nameUr: 'السلیمانیہ',
    zone: 'Central & West',
    geo: { lat: 24.6975, lng: 46.7025 },
    postalCode: '12243',
    metaTitle: 'Movers in Al Sulaimaniyah Riyadh | نقل اثاث حي السليمانية | SK Movers',
    metaDesc:
      'Central Riyadh movers in Al Sulaimaniyah near Makkah & King Abdulaziz Roads. Antique care, weekend flexibility & fast dispatch. Call +966 54 746 9226!',
    dispatchTime: '25-35 min',
    highlights: ['Central Riyadh Shifting', 'Careful Antique Handling', 'Flexible Weekend Moves'],
    landmarks: ['Makkah Al Mukarramah Road', 'King Abdulaziz Road'],
    seo: {
      ar: {
        title: 'نقل عفش حي السليمانية الرياض | شركة نقل اثاث وسط الرياض | اس كي موفرز',
        description:
          'شركة نقل عفش بحي السليمانية وسط الرياض قرب طريق مكة وطريق الملك عبدالعزيز: عناية خاصة بالتحف والأثاث الكلاسيكي ونقل شقق ومكاتب مرن.',
        keywords: 'نقل عفش حي السليمانية, شركة نقل اثاث السليمانية الرياض, دينا نقل عفش وسط الرياض',
      },
      ur: {
        title: 'السلیمانیہ وسط ریاض میں موورز | اینٹیک و ہوم شفٹنگ | SK Movers',
        description:
          'السلیمانیہ ریاض میں مکہ روڈ اور کنگ عبدالعزیز روڈ کے قریب گھروں، اپارٹمنٹس اور قیمتی فرنیچر کی 25 منٹ میں محفوظ شفٹنگ۔',
        keywords: 'السلیمانیہ موورز ریاض, وسط ریاض ہاؤس شفٹنگ, فرنیچر پیکنگ ریاض',
      },
    },
    majorRoads: {
      en: ['Makkah Al Mukarramah Road (Khurais West)', 'King Abdulaziz Road', 'Prince Sultan Ibn Abdulaziz Street (Thalatheen)', 'Dabab Street'],
      ar: ['طريق مكة المكرمة', 'طريق الملك عبدالعزيز', 'شارع الأمير سلطان (الثلاثين)', 'شارع الضباب'],
      ur: ['مکہ المکرمہ روڈ', 'کنگ عبدالعزیز روڈ', 'پرنس سلطان (الثلاثین) اسٹریٹ', 'الضباب اسٹریٹ'],
    },
    nearbyLandmarks: {
      en: ['King Salman Science Oasis / Central Hubs', 'Thalatheen Street Dining & Clinics', 'Al Sulaimaniyah Metro Links', 'Military Hospital Corridor'],
      ar: ['شارع الثلاثين بالسليمانية', 'المجمعات الطبية والمطاعم', 'محور طريق الضباب', 'محطات النقل وسط الرياض'],
      ur: ['الثلاثین اسٹریٹ', 'میڈیکل کلینکس و کمرشل ہب', 'الضباب کوریڈور', 'سینٹرل میٹرو لنکس'],
    },
    propertyFocus: {
      en: 'Central Riyadh residential & boutique commercial district mixing classic family villas, low-rise apartments, medical clinics, and heritage solid-wood furnishings along Thalatheen and Dabab Streets.',
      ar: 'حي مركزي يجمع بين الفلل العائلية العريقة، العمائر السكنية، العيادات والمكاتب على شارع الثلاثين والضباب مع أثاث خشبي وتحف تحتاج لعناية خاصة.',
      ur: 'السلیمانیہ وسط ریاض کا قدیم و جدید ملا جلا علاقہ ہے جہاں فیملی ولاز، اپارٹمنٹس، کلینکس اور مضبوط لکڑی کا فرنیچر الثلاثین اور الضباب اسٹریٹ کے ساتھ واقع ہے۔',
    },
    localMovingTips: {
      en: [
        'Use mid-sized enclosed trucks for tighter residential side streets off Thalatheen Street.',
        'Wrap antique mirrors, curio cabinets, and solid wood pieces in thick felt moving pads.',
        'Avoid evening restaurant congestion on Prince Sultan Street when booking truck departure.',
      ],
      ar: [
        'يفضل استخدام شاحنات دينا مناسبة الحجم للشوارع الجانبية المتفرعة من شارع الثلاثين.',
        'تغليف المرايا والتحف والأخشاب الكلاسيكية ببطانيات لباد سميكة لمنع أي احتكاك.',
        'تجنب فترات المساء المزدحمة حول مطاعم شارع الثلاثين عند تحرك الشاحنة.',
      ],
      ur: [
        'الثلاثین اسٹریٹ کی تنگ رہائشی گلیوں کے لیے مناسب سائز کا بند ٹرک منتخب کریں۔',
        'پرانے آئینوں، شو کیس اور لکڑی کے قیمتی فرنیچر کو موٹے کمبلوں میں ریپ کروائیں۔',
        'شام کے ریسٹورنٹ رش سے بچنے کے لیے صبح یا دوپہر کی شفٹنگ بک کریں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-malaz-riyadh',
    nameEn: 'Al Malaz',
    nameAr: 'حي الملز',
    nameUr: 'الملز',
    zone: 'Central & West',
    geo: { lat: 24.6644, lng: 46.7327 },
    postalCode: '12831',
    metaTitle: 'Movers in Al Malaz Riyadh | نقل عفش حي الملز | SK Movers',
    metaDesc:
      'Affordable apartment, family home & office movers in Al Malaz, Riyadh near King Abdullah Park & Al Malaz Stadium. Fast dispatch & full carpentry. Call +966 54 746 9226!',
    dispatchTime: '25-35 min',
    highlights: ['Historic District Knowledge', 'Government & Residential Moving', 'Budget-Friendly Rates'],
    landmarks: ['Al Malaz Stadium', 'King Abdullah Park'],
    seo: {
      ar: {
        title: 'نقل عفش حي الملز الرياض | أرخص وأفضل شركة نقل أثاث بالملز | اس كي موفرز',
        description:
          'خدمات نقل عفش اقتصادية وسريعة في حي الملز وسط الرياض قرب حديقة الملك عبدالله واستاد الملز: نقل شقق ومكاتب حكومية مع فك وتركيب كامل.',
        keywords: 'نقل عفش حي الملز, شركة نقل اثاث الملز الرياض, دينا نقل عفش الملز',
      },
      ur: {
        title: 'الملز ریاض میں سستے اور قابل اعتماد موورز | SK Movers',
        description:
          'کنگ عبداللہ پارک اور الملز اسٹیڈیم کے قریب الملز ریاض میں اپارٹمنٹس، فیملی گھروں اور دفاتر کی کم قیمت اور تیز شفٹنگ۔',
        keywords: 'الملز موورز ریاض, الملز ہاؤس شفٹنگ, سستے موورز ریاض',
      },
    },
    majorRoads: {
      en: ['Salah Al Din Al Ayyubi Road (Sitteen Street)', 'Al Ihsa Street', 'Makkah Al Mukarramah Road South', 'Omar Ibn Al Khattab Road'],
      ar: ['طريق صلاح الدين الأيوبي (الستين)', 'شارع الإحساء', 'طريق مكة جنوباً', 'طريق عمر بن الخطاب'],
      ur: ['صلاح الدین الایوبی (الستین) روڈ', 'الاحساء اسٹریٹ', 'مکہ روڈ ساؤتھ', 'عمر بن الخطاب روڈ'],
    },
    nearbyLandmarks: {
      en: ['King Abdullah Park', 'Prince Faisal Bin Fahd Stadium (Al Malaz)', 'Riyadh Zoo', 'Ministry & Government Offices Corridor'],
      ar: ['حديقة الملك عبدالله', 'استاد الأمير فيصل بن فهد بالملز', 'حديقة الحيوان بالرياض', 'مجمعات الدوائر الحكومية'],
      ur: ['کنگ عبداللہ پارک', 'الملز اسٹیڈیم', 'ریاض چڑیا گھر', 'سرکاری دفاتر کا علاقہ'],
    },
    propertyFocus: {
      en: 'Historic central Riyadh hub featuring multi-story walk-up apartments, older wide villas, expat family quarters, and government offices where stairwell maneuvering and budget-friendly full packing packages shine.',
      ar: 'حي تاريخي وسط الرياض يضم عمائر سكنية متعددة الأدوار (بعضها بدون مصاعد)، فلل واسعة، ومقرات حكومية، مما يتطلب عمالة مدربة على السلالم وباقات اقتصادية مرنة.',
      ur: 'الملز وسط ریاض کا تاریخی رہائشی و دفتری مرکز ہے جہاں کثیر المنزلہ اپارٹمنٹس (بعض بغیر لفٹ)، پرانے ولاز اور سرکاری دفاتر واقع ہیں۔ یہاں سیڑھیوں سے محفوظ منتقلی اور مناسب پیکجز اہم ہیں۔',
    },
    localMovingTips: {
      en: [
        'Mention apartment floor level without elevator upfront so our team brings extra stair-carry straps and movers.',
        'Plan around weekend visitor traffic near King Abdullah Park and Riyadh Zoo.',
        'Use heavy-duty corrugated cartons for archives and books in older building walk-ups.',
      ],
      ar: [
        'أبلغنا مسبقاً بعدد الأدوار في حال عدم وجود مصعد لتوفير عمالة إضافية وأحزمة حمل للسلالم.',
        'تجنب أوقات ذروة الزوار نهاية الأسبوع قرب حديقة الملك عبدالله وحديقة الحيوان.',
        'استخدم كراتين مقواة مزدوجة للكتب والملفات في العمائر متعددة الأدوار.',
      ],
      ur: [
        'اگر بلڈنگ میں لفٹ نہ ہو تو بکنگ کے وقت فلور نمبر بتائیں تاکہ اضافی عملہ اور اسٹریپس لائے جائیں۔',
        'ویک اینڈ پر کنگ عبداللہ پارک اور چڑیا گھر کے رش کے مطابق ٹرک روٹ منتخب کریں۔',
        'کتابوں اور فائلوں کے لیے مضبوط ڈبل وال کارٹن بکسز استعمال کریں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-nakheel-riyadh',
    nameEn: 'Al Nakheel',
    nameAr: 'حي النخيل',
    nameUr: 'النخیل',
    zone: 'Central & West',
    geo: { lat: 24.7471, lng: 46.6341 },
    postalCode: '12384',
    metaTitle: 'Movers in Al Nakheel Riyadh | نقل اثاث حي النخيل | SK Movers',
    metaDesc:
      'Executive villa & faculty housing movers in Al Nakheel, Riyadh near King Saud University & Northern Ring. Full box packing & carpentry. Call +966 54 746 9226!',
    dispatchTime: '25-35 min',
    highlights: ['KSU & Diplomatic Edge Shifting', 'Executive Villa Moving', 'Premium Packing Boxes'],
    landmarks: ['King Saud University (KSU)', 'Northern Ring Road'],
    seo: {
      ar: {
        title: 'نقل عفش حي النخيل الرياض | نقل فلل النخيل وجامعة الملك سعود | اس كي موفرز',
        description:
          'شركة نقل عفش بحي النخيل الرياض قرب جامعة الملك سعود والحي الدبلوماسي والدائري الشمالي: نقل فلل تنفيذية وشقق مع تغليف وصناديق متينة.',
        keywords: 'نقل عفش حي النخيل, نقل اثاث النخيل الرياض, موفرز جامعة الملك سعود',
      },
      ur: {
        title: 'النخیل ریاض میں موورز | کنگ سعود یونیورسٹی و ولا شفٹنگ | SK Movers',
        description:
          'کنگ سعود یونیورسٹی اور ناردرن رنگ روڈ کے قریب النخیل ریاض میں ایگزیکٹو ولاز، فیملی گھروں اور کتابوں/فرنیچر کی محفوظ شفٹنگ۔',
        keywords: 'النخیل موورز ریاض, کنگ سعود یونیورسٹی موورز, ایگزیکٹو ولا شفٹنگ',
      },
    },
    majorRoads: {
      en: ['Northern Ring Road (Exit 2/3)', 'King Khalid Road', 'Imam Saud Ibn Abdulaziz Road', 'Prince Turki Al Awwal Road'],
      ar: ['الطريق الدائري الشمالي (مخرج 2 و 3)', 'طريق الملك خالد', 'طريق الإمام سعود بن عبدالعزيز', 'طريق الأمير تركي الأول'],
      ur: ['ناردرن رنگ روڈ (ایگزٹ 2/3)', 'شاہ خالد روڈ', 'امام سعود بن عبدالعزیز روڈ', 'پرنس ترکی الاول روڈ'],
    },
    nearbyLandmarks: {
      en: ['King Saud University (KSU)', 'Digital City (Riyadh)', 'Diplomatic Quarter Link', 'U Walk Riyadh'],
      ar: ['جامعة الملك سعود', 'المدينة الرقمية (Digital City)', 'محور الحي الدبلوماسي', 'يو ووك الرياض (U Walk)'],
      ur: ['کنگ سعود یونیورسٹی (KSU)', 'ڈیجیٹل سٹی ریاض', 'ڈپلومیٹک کوارٹر لنک', 'U Walk ریاض'],
    },
    propertyFocus: {
      en: 'Bordering King Saud University and Digital City, Al Nakheel is home to executive villas, academic residences, and diplomat-area homes with substantial home libraries, study desks, and refined dining furniture.',
      ar: 'يقع حي النخيل بجوار جامعة الملك سعود والمدينة الرقمية، ويضم فللاً تنفيذية ومساكن أكاديميين غنية بالمكتبات المنزلية، مكاتب الدراسة، وغرف السفرة الراقية.',
      ur: 'کنگ سعود یونیورسٹی اور ڈیجیٹل سٹی کے ساتھ النخیل میں ایگزیکٹو ولاز اور اکیڈمک رہائش گاہیں واقع ہیں جن میں گھریلو لائبریریاں، اسٹڈی ڈیسک اور نفیس فرنیچر زیادہ ہوتا ہے۔',
    },
    localMovingTips: {
      en: [
        'Use small-to-medium double-walled book boxes for heavy academic libraries so cartons remain liftable.',
        'Avoid morning university entry rush on Prince Turki Al Awwal and King Khalid Road.',
        'Book standalone wrapping for framed certificates, artwork, and wooden study bookcases.',
      ],
      ar: [
        'استخدم كراتين صغيرة ومتوسطة مزدوجة للكتب والمراجع الثقيلة لتسهيل حملها دون تمزق.',
        'تجنب ذروة دخول طلاب جامعة الملك سعود صباحاً على طريق تركي الأول والملك خالد.',
        'احرص على تغليف المكتبات الخشبية واللوحات الزجاجية بطبقات فقاعية واقية.',
      ],
      ur: [
        'بھاری کتابوں اور لائبریری کے لیے چھوٹے ڈبل وال کارٹنز استعمال کریں تاکہ وزن آسانی سے اٹھایا جا سکے۔',
        'صبح یونیورسٹی رش کے وقت پرنس ترکی الاول اور شاہ خالد روڈ سے گریز کریں۔',
        'لکڑی کے بک کیسز اور فریم شدہ اسناد کے لیے ببل ریپ پیکنگ کروائیں۔',
      ],
    },
  },
  {
    slug: 'movers-in-laban-riyadh',
    nameEn: 'Dhahrat Laban',
    nameAr: 'حي ظهرة لبن',
    nameUr: 'ظہرہ لبن',
    zone: 'Central & West',
    geo: { lat: 24.6367, lng: 46.5492 },
    postalCode: '12563',
    metaTitle: 'Movers in Dhahrat Laban Riyadh | نقل عفش حي ظهرة لبن | SK Movers',
    metaDesc:
      'Experienced West Riyadh movers in Dhahrat Laban along Western Ring & Najm Al Din Road. Multi-floor stairs & large household packing. Call +966 54 746 9226!',
    dispatchTime: '30-45 min',
    highlights: ['West Valley Relocation', 'Multi-Floor Stair Handling', 'Large Household Packing'],
    landmarks: ['Western Ring Road', 'Wadi Hanifah Views'],
    seo: {
      ar: {
        title: 'نقل عفش حي ظهرة لبن الرياض | شركة نقل اثاث ظهرة لبن | اس كي موفرز',
        description:
          'أفضل دينا نقل عفش في حي ظهرة لبن غرب الرياض على طريق نجم الدين الأيوبي والدائري الغربي: نقل شقق وفلل كبيرة، فك وتركيب كامل بأفضل الأسعار.',
        keywords: 'نقل عفش حي ظهرة لبن, دينا نقل عفش لبن الرياض, شركة نقل اثاث ظهرة لبن',
      },
      ur: {
        title: 'ظہرہ لبن مغربی ریاض میں موورز | گھر اور فلیٹ شفٹنگ | SK Movers',
        description:
          'ویسٹرن رنگ روڈ کے قریب ظہرہ لبن ریاض میں کشادہ گھروں، کثیر المنزلہ فلیٹس اور پورے گھریلو سامان کی محفوظ شفٹنگ۔',
        keywords: 'ظہرہ لبن موورز ریاض, مغربی ریاض ہاؤس شفٹنگ, فرنیچر موورز',
      },
    },
    majorRoads: {
      en: ['Western Ring Road (Exit 33/34)', 'Najm Al Din Al Ayyubi Road', 'Al Shafa / Wadi Hanifah Bridge', 'Jeddah Expressway West Link'],
      ar: ['الطريق الدائري الغربي (مخرج 33 و 34)', 'طريق نجم الدين الأيوبي', 'جسر وادي حنيفة', 'امتداد طريق جدة السريع'],
      ur: ['ویسٹرن رنگ روڈ (ایگزٹ 33/34)', 'نجم الدین الایوبی روڈ', 'وادی حنیفہ برج', 'جدہ ایکسپریس وے لنک'],
    },
    nearbyLandmarks: {
      en: ['Al Taif & Najm Al Din Commercial Streets', 'Wadi Hanifah Overlook', 'Hanging Bridge (Al Mualaq)', 'West Riyadh Family Parks'],
      ar: ['شارع الطائف ونجم الدين', 'إطلالة وادي حنيفة', 'الجسر المعلق', 'حدائق غرب الرياض'],
      ur: ['طائف اور نجم الدین اسٹریٹس', 'وادی حنیفہ ویو', 'ہینگنگ برج (المعلق)', 'ویسٹ ریاض فیملی پارکس'],
    },
    propertyFocus: {
      en: 'Located across Wadi Hanifah via the Hanging Bridge, Dhahrat Laban features sloped residential avenues, large extended-family apartments, and multi-floor villas requiring strong brakes/chocks and seasoned stair-carrying teams.',
      ar: 'يقع حي ظهرة لبن غرب وادي حنيفة بعد الجسر المعلق، ويتميز بالشوارع المنحدرة والفلل والشقق العائلية الكبيرة التي تتطلب خبرة في تثبيت الشاحنات وحمل الأثاث عبر الأدوار.',
      ur: 'ہینگنگ برج کے پار وادی حنیفہ کے مغرب میں واقع ظہرہ لبن میں ڈھلوان گلیاں، بڑے خاندانی فلیٹس اور کثیر المنزلہ گھر ہیں جہاں تجربہ کار لوڈنگ عملے کی ضرورت ہوتی ہے۔',
    },
    localMovingTips: {
      en: [
        'Allow 10–15 minutes extra dispatch margin around Hanging Bridge (Al Mualaq) bottleneck during evening rush hours.',
        'Park trucks on flat curb stretches and use wheel chocks when loading on sloped Dhahrat Laban avenues.',
        'Pack heavy kitchen appliances and water coolers with bottom-reinforced cartons.',
      ],
      ar: [
        'راعِ أوقات ذروة الجسر المعلق (المساء) عند تحديد موعد تحرك الشاحنة من وإلى ظهرة لبن.',
        'تثبيت عجلات الدينا على المقاطع المستوية من الشوارع المنحدرة قبل بدء التنزيل.',
        'استخدام كراتين مقواة القاعدة للأجهزة والأدوات الثقيلة.',
      ],
      ur: [
        'ہینگنگ برج (المعلق) کے شام کے ٹریفک رش سے بچنے کے لیے صبح یا دوپہر کا وقت منتخب کریں۔',
        'ڈھلوان گلیوں میں ٹرک ہموار جگہ پر کھڑا کر کے وہیل چوکس لازمی لگوائیں۔',
        'بھاری کچن اپلائنسز کے لیے مضبوط بیس والے کارٹنز استعمال کریں۔',
      ],
    },
  },

  // ── South Riyadh ──────────────────────────────────────────
  {
    slug: 'movers-in-al-shifa-riyadh',
    nameEn: 'Al Shifa',
    nameAr: 'حي الشفا',
    nameUr: 'الشفا',
    zone: 'South Riyadh',
    geo: { lat: 24.5684, lng: 46.7061 },
    postalCode: '14713',
    metaTitle: 'Movers in Al Shifa Riyadh | نقل عفش حي الشفا | SK Movers',
    metaDesc:
      'Affordable South Riyadh movers in Al Shifa along Dirab & Southern Ring Roads. Household, appliance & furniture shifting with free estimates. Call +966 54 746 9226!',
    dispatchTime: '30-40 min',
    highlights: ['South Riyadh Truck Fleet', 'Household & Appliance Shifting', 'Unbeatable Value'],
    landmarks: ['Southern Ring Road', 'Dirab Road'],
    seo: {
      ar: {
        title: 'نقل عفش حي الشفا الرياض | أرخص دينا نقل اثاث بالشفا | اس كي موفرز',
        description:
          'شركة نقل عفش في حي الشفا جنوب الرياض قرب طريق ديراب والدائري الجنوبي: أسعار اقتصادية، تغليف، فك وتركيب، وشاحنات مجهزة على مدار الساعة.',
        keywords: 'نقل عفش حي الشفا, دينا نقل عفش الشفا الرياض, شركة نقل اثاث جنوب الرياض',
      },
      ur: {
        title: 'الشفا جنوبی ریاض میں موورز | سستی اور محفوظ ہاؤس شفٹنگ | SK Movers',
        description:
          'دیراب روڈ اور سدرن رنگ روڈ کے قریب الشفا ریاض میں گھریلو سامان، فریج، اے سی اور فرنیچر کی مناسب قیمت پر محفوظ منتقلی۔',
        keywords: 'الشفا موورز ریاض, جنوبی ریاض ہاؤس شفٹنگ, سستے پیکرز ریاض',
      },
    },
    majorRoads: {
      en: ['Dirab Road', 'Southern Ring Road (Exit 22/24)', 'Al Imam Muslim Street', 'Ibn Taymiyyah Road'],
      ar: ['طريق ديراب', 'الطريق الدائري الجنوبي (مخرج 22 و 24)', 'شارع الإمام مسلم', 'طريق ابن تيمية'],
      ur: ['دیراب روڈ', 'سدرن رنگ روڈ (ایگزٹ 22/24)', 'امام مسلم اسٹریٹ', 'ابن تیمیہ روڈ'],
    },
    nearbyLandmarks: {
      en: ['Al Shifa Central Commercial Markets', 'Dirab Motor & Logistics Corridor', 'Al Shifa Park', 'Imam Muslim Furniture Markets'],
      ar: ['الأسواق المركزية بحي الشفا', 'محور طريق ديراب', 'حديقة الشفا', 'معارض الأثاث بشارع الإمام مسلم'],
      ur: ['الشفا سینٹرل مارکیٹس', 'دیراب روڈ کوریڈور', 'الشفا پارک', 'امام مسلم فرنیچر مارکیٹ'],
    },
    propertyFocus: {
      en: 'A major South Riyadh residential hub along Dirab Road with spacious traditional family homes, ground-floor apartments, and active local furniture showrooms—ideal for cost-effective single-truck and multi-appliance relocations.',
      ar: 'يعد حي الشفا مركزاً سكنياً كبيراً جنوب الرياض على طريق ديراب، ويضم منازل عائلية واسعة وشققاً أرضية ومعارض أثاث، مع باقات نقل اقتصادية تناسب جميع الميزانيات.',
      ur: 'دیراب روڈ کے ساتھ الشفا جنوبی ریاض کا بڑا رہائشی علاقہ ہے جہاں کشادہ خاندانی گھر، گراؤنڈ فلور فلیٹس اور مقامی فرنیچر مارکیٹس موجود ہیں اور یہاں کم خرچ و محفوظ پیکجز بے حد مقبول ہیں۔',
    },
    localMovingTips: {
      en: [
        'Disconnect split ACs, refrigerators, and water heaters cleanly before truck arrival or request our technician support.',
        'Schedule morning departures when moving north from Al Shifa toward Olaya or Al Malqa to save highway time.',
        'Bundle mattresses and blankets in sealed plastic covers against South Riyadh wind dust.',
      ],
      ar: [
        'قم بفصل المكيفات السبليت والسخانات والثلاجات مسبقاً أو اطلب فني الفك والتركيب مع الفريق.',
        'يفضل الانطلاق صباحاً عند النقل من الشفا إلى شمال الرياض لاختصار وقت الطريق الدائري.',
        'تغليف المراتب والمفروشات بأكياس بلاستيك محكمة لحمايتها من الأتربة.',
      ],
      ur: [
        'ٹرک آنے سے پہلے اسپلٹ اے سی، گیزر اور فریج ڈس کنیکٹ کروا لیں یا ہمارے ٹیکنیشن سے مدد لیں۔',
        'الشفا سے شمالی ریاض منتقل ہوتے وقت صبح روانہ ہوں تاکہ رنگ روڈ پر وقت بچے۔',
        'گردوغبار سے بچانے کے لیے گدوں اور بستروں کو سیل شدہ پلاسٹک کور میں پیک کروائیں۔',
      ],
    },
  },
  {
    slug: 'movers-in-al-aziziyah-riyadh',
    nameEn: 'Al Aziziyah',
    nameAr: 'حي العزيزية',
    nameUr: 'العزیزیہ',
    zone: 'South Riyadh',
    geo: { lat: 24.5956, lng: 46.7583 },
    postalCode: '14511',
    metaTitle: 'Movers in Al Aziziyah Riyadh | نقل اثاث حي العزيزية | SK Movers',
    metaDesc:
      'Heavy-duty movers in Al Aziziyah, South Riyadh near Al Kharj Road & Southern Ring. Heavy furniture strapping, packing & 24/7 WhatsApp booking. Call +966 54 746 9226!',
    dispatchTime: '30-40 min',
    highlights: ['Heavy Furniture Transport', 'Secure Strapping & Blankets', 'Direct WhatsApp Booking'],
    landmarks: ['Al Kharj Road', 'Southern Ring Branch'],
    seo: {
      ar: {
        title: 'نقل عفش حي العزيزية الرياض | شركة نقل اثاث العزيزية | اس كي موفرز',
        description:
          'دينا نقل عفش في حي العزيزية جنوب الرياض قرب طريق الخرج والدائري الجنوبي: نقل أثاث ثقيل وأجهزة ومنازل مع تغليف وتثبيت محكم 24 ساعة.',
        keywords: 'نقل عفش حي العزيزية, دينا نقل عفش العزيزية الرياض, شركة نقل اثاث العزيزية',
      },
      ur: {
        title: 'العزیزیہ ریاض میں موورز | الخرج روڈ و ہاؤس شفٹنگ | SK Movers',
        description:
          'الخرج روڈ اور سدرن رنگ روڈ کے قریب العزیزیہ ریاض میں بھاری فرنیچر، گھریلو سامان اور کمرشل گوداموں کی 24/7 محفوظ منتقلی۔',
        keywords: 'العزیزیہ موورز ریاض, الخرج روڈ موورز, جنوبی ریاض شفٹنگ',
      },
    },
    majorRoads: {
      en: ['Al Kharj Road (Exit 18/19)', 'Southern Ring Road Branch', 'Al Aziziyah Main Commercial Street', 'Al Mansurah Link'],
      ar: ['طريق الخرج (مخرج 18 و 19)', 'امتداد الدائري الجنوبي', 'شارع العزيزية التجاري', 'محور حي المنصورة'],
      ur: ['الخرج روڈ (ایگزٹ 18/19)', 'سدرن رنگ روڈ برانچ', 'العزیزیہ مین کمرشل اسٹریٹ', 'المنصورہ لنک'],
    },
    nearbyLandmarks: {
      en: ['Al Aziziyah Central Wholesale & Markets', 'Al Haraj Furniture District (Bin Qasim)', 'Al Kharj Highway Logistic Hub', 'Dar Al Baida South Access'],
      ar: ['أسواق العزيزية المركزية', 'قرب حراج بن قاسم للأثاث', 'محور الخدمات اللوجستية بطريق الخرج', 'طريق الدار البيضاء'],
      ur: ['العزیزیہ سینٹرل مارکیٹس', 'بن قاسم فرنیچر مارکیٹ (حراج)', 'الخرج ہائی وے لاجسٹک ہب', 'دارالبیضاء لنک'],
    },
    propertyFocus: {
      en: 'Bordering Al Kharj Highway and near Riyadh’s famous Bin Qasim furniture district, Al Aziziyah handles frequent heavy-furniture deliveries, large majlis sets, residential apartments, and commercial storage hauls.',
      ar: 'يقع حي العزيزية على طريق الخرج وبالقرب من حراج بن قاسم، مما يجعله نقطة نشطة لنقل الأثاث الثقيل، المجالس الكبيرة، الشقق السكنية، والبضائع التجارية.',
      ur: 'الخرج ہائی وے اور مشہور بن قاسم فرنیچر مارکیٹ کے قریب ہونے کی وجہ سے العزیزیہ میں بھاری فرنیچر، بڑی مجالس، اپارٹمنٹس اور کمرشل سامان کی ترسیل عام ہے۔',
    },
    localMovingTips: {
      en: [
        'Use heavy ratchet straps and padded furniture blankets when transporting oversized majlis pieces or newly purchased showroom sets.',
        'Avoid Al Kharj Road truck-lane rush periods when scheduling midday moves.',
        'Verify doorway clearance for wide refrigerators and deep sectional sofas beforehand.',
      ],
      ar: [
        'استخدم أحزمة التثبيت المتينة وبطانيات الحماية عند نقل المجالس الثقيلة أو الأثاث الجديد من المعارض.',
        'تجنب فترات ازدحام مسارات النقل الثقيل على طريق الخرج وقت الظهيرة.',
        'تأكد من مقاسات الأبواب والممرات للثلاجات العريضة والكنب المتصل مسبقاً.',
      ],
      ur: [
        'نئی خریدی گئی یا بھاری مجالس کی منتقلی کے لیے مضبوط ریچٹ اسٹریپس اور موٹے کمبل استعمال کریں۔',
        'دوپہر کے وقت الخرج روڈ کے ہیوی ٹریفک رش سے ہٹ کر روٹ طے کریں۔',
        'چوڑے فریج اور کارنر صوفوں کے لیے دروازوں کا سائز پہلے چیک کر لیں۔',
      ],
    },
  },
];

/** Find district by canonical slug */
export const getDistrictBySlug = (slug) => {
  return RIYADH_DISTRICTS.find((d) => d.slug === slug);
};

/** Resolve short alias slugs like 'al-malqa' -> canonical district ('movers-in-al-malqa-riyadh') */
export const resolveDistrictAlias = (slug) => {
  if (!slug) return undefined;
  return (
    getDistrictBySlug(slug) ||
    RIYADH_DISTRICTS.find(
      (d) =>
        d.slug === `movers-in-${slug}-riyadh` ||
        d.slug.replace(/^movers-in-/, '').replace(/-riyadh$/, '') === slug
    )
  );
};

/** Get all district slugs for routing & sitemap */
export const getAllDistrictSlugs = () => {
  return RIYADH_DISTRICTS.map((d) => d.slug);
};

/** Get districts grouped by zone */
export const getDistrictsByZone = () => {
  return RIYADH_ZONES.reduce((acc, zone) => {
    acc[zone] = RIYADH_DISTRICTS.filter((d) => d.zone === zone);
    return acc;
  }, {});
};

/** Get nearby/related districts in the same or adjacent zone */
export const getNearbyDistricts = (currentSlug, limit = 4) => {
  const current = getDistrictBySlug(currentSlug);
  if (!current) return RIYADH_DISTRICTS.slice(0, limit);

  const sameZone = RIYADH_DISTRICTS.filter(
    (d) => d.zone === current.zone && d.slug !== currentSlug
  );
  if (sameZone.length >= limit) {
    return sameZone.slice(0, limit);
  }

  const otherZones = RIYADH_DISTRICTS.filter(
    (d) => d.zone !== current.zone && d.slug !== currentSlug
  );
  return [...sameZone, ...otherZones].slice(0, limit);
};
