/**
 * src/data/servicesData.js
 * High-intent localized service landing page dataset (EN / AR / UR)
 * for /services/:serviceSlug, /ar/services/:serviceSlug, /ur/services/:serviceSlug.
 * Pure ES module shared with React components, sitemap generator, and prerender script.
 */

export const SERVICES_DATA = [
  {
    slug: 'villa-moving-riyadh',
    icon: 'shield',
    shortName: {
      en: 'Villa Moving in Riyadh',
      ar: 'نقل فلل بالرياض',
      ur: 'ریاض میں ولا شفٹنگ',
    },
    seo: {
      en: {
        title: 'Villa Moving in Riyadh | Luxury Villa Relocation & Packing | SK Movers',
        description:
          'Complete villa moving in Riyadh with dedicated supervisors, heavy-duty multi-layer packing, carpenter disassembly, and enclosed trucks. Estimate SAR 1,800–3,800. Call +966 54 746 9226.',
        keywords:
          'villa moving riyadh, villa relocation riyadh, luxury furniture movers riyadh, نقل فلل بالرياض, شركة نقل اثاث فلل الرياض',
      },
      ar: {
        title: 'نقل فلل بالرياض مع الفك والتركيب والتغليف الشامل | اس كي موفرز',
        description:
          'خدمة نقل فلل وقصور بالرياض بإشراف ميداني كامل، نجارين محترفين لفك غرف النوم والمطابخ، وتغليف ثلاثي الطبقات للتحف والمجالس. اتصل +966 54 746 9226.',
        keywords:
          'نقل فلل بالرياض, شركة نقل عفش فلل بالرياض, نقل اثاث قصور بالرياض, دينا نقل عفش الرياض',
      },
      ur: {
        title: 'ریاض میں ولا شفٹنگ سروس | مکمل پیکنگ اور کارپینٹری | SK Movers',
        description:
          'ریاض میں ولا اور بڑے گھروں کی محفوظ منتقلی، ماہر کارپینٹرز، ببل ریپ پیکنگ اور صاف بند ٹرکوں کے ساتھ۔ مفت کوٹیشن: +966 54 746 9226',
        keywords:
          'ریاض ولا موونگ, ولا شفٹنگ ریاض, فرنیچر موورز ریاض, SK Movers',
      },
    },
    content: {
      en: {
        badge: 'Villa Relocation Specialists',
        h1: 'Villa Moving in Riyadh',
        heroSubtitle:
          'End-to-end luxury villa shifting across North, East, Central, and South Riyadh with dedicated crew supervisors, custom crating, and zero-damage protection.',
        overview:
          'Relocating a multi-floor villa in Riyadh requires methodical room-by-room coordination, skilled carpentry, and export-grade protective materials. SK Movers assigns a dedicated team leader, master carpenters, and multiple enclosed Dina trucks so marble dining tables, majlis seating, chandeliers, wardrobes, and outdoor patio sets arrive safely and on schedule.',
        highlights: [
          'Dedicated villa move coordinator & room-by-room inventory tagging',
          'Master carpenters for royal bedrooms, wardrobes, kitchens, and curtains',
          'Triple-layer bubble wrap, corner guards, and quilted blankets for marble & glass',
          'Multiple enclosed GPS-tracked moving trucks for single-day completion',
        ],
        processSteps: [
          {
            step: '01',
            title: 'Free On-Site or Video Villa Survey',
            desc: 'We assess room count, heavy marble/glass items, gate access, and parking to lock in an accurate fixed price.',
          },
          {
            step: '02',
            title: 'Carpentry Disassembly & Labeling',
            desc: 'Bedframes, closets, AC brackets, and curtain rods are dismantled carefully with hardware packed in labeled bags.',
          },
          {
            step: '03',
            title: 'Multi-Layer Protective Wrapping',
            desc: 'Sofas, chandeliers, artwork, and appliances receive corrugated corners, bubble wrap, and heavy stretch film.',
          },
          {
            step: '04',
            title: 'Transport, Reassembly & Placement',
            desc: 'Everything is unloaded room-by-room at your new villa, reassembled cleanly, and verified with you before sign-off.',
          },
        ],
        pricingTiers: [
          {
            name: 'Small / Duplex Villa (3–4 BR)',
            rangeSar: 'SAR 1,800 – 2,500',
            scope: '2 enclosed trucks, 5–6 crew members, disassembly, wrapping & reassembly.',
          },
          {
            name: 'Standard Family Villa (5–6 BR)',
            rangeSar: 'SAR 2,600 – 3,400',
            scope: '3 trucks, full packing cartons, 2 carpenters, marble & chandelier care.',
          },
          {
            name: 'Large / Luxury Compound Villa',
            rangeSar: 'SAR 3,500+',
            scope: 'Custom fleet size, full white-glove packing, and dedicated move supervisor.',
          },
        ],
        faqs: [
          {
            q: 'How long does a full villa move in Riyadh usually take?',
            a: 'Most 4 to 6 bedroom villa relocations within Riyadh are completed in a single day (6–10 hours) when started in the morning.',
          },
          {
            q: 'Do you dismantle and reassemble large wardrobes and dining tables?',
            a: 'Yes, experienced furniture carpenters are part of every villa crew to handle bedrooms, sliding wardrobes, kitchens, and marble tables.',
          },
          {
            q: 'Are chandeliers, mirrors, and majlis sets insured against scratches?',
            a: 'Yes, delicate glass and lighting fixtures receive custom box cushioning and multi-layer bubble wrapping backed by our zero-breakage transit care.',
          },
        ],
      },
      ar: {
        badge: 'متخصصون في نقل الفلل والقصور',
        h1: 'نقل فلل بالرياض باحترافية وضمان شامل',
        heroSubtitle:
          'خدمة متكاملة لنقل الفلل في شمال وشرق ووسط وجنوب الرياض مع مشرف ميداني، نجارين محترفين، وتغليف خاص للمجالس والرخام والثريات.',
        overview:
          'يتطلب نقل الفلل الكبيرة في الرياض تخطيطاً دقيقاً وتنسيقاً لكل غرفة على حدة لضمان سلامة الأثاث الفاخر. توفر اس كي موفرز فريق عمل متكامل يضم نجارين وفنيي تغليف وعدة شاحنات دينا مغلقة لإتمام النقل والتركيب في نفس اليوم بأعلى مستويات الأمان.',
        highlights: [
          'مشرف ميداني مخصص وترقيم الصناديق لكل غرفة',
          'نجارون محترفون لفك وتركيب غرف النوم والمطابخ والستائر',
          'تغليف ثلاثي الطبقات للرخام، الزجاج، المجالس، والتحف الحساسة',
          'أسطول سيارات دينا مغلقة ومبطنة لإنهاء النقل في يوم واحد',
        ],
        processSteps: [
          {
            step: '01',
            title: 'معاينة مجانية وتحديد التكلفة',
            desc: 'نحدد عدد الغرف والقطع الحساسة ومواقف السيارات لتقديم سعر ثابت وواضح بدون رسوم خفية.',
          },
          {
            step: '02',
            title: 'فك الأثاث والمطابخ بعناية',
            desc: 'يقوم النجارون بفك الأسرة والدواليب والمجالس مع حفظ البراغي والاكسسوارات في أكياس مرقمة.',
          },
          {
            step: '03',
            title: 'تغليف شامل ضد الصدمات',
            desc: 'تغليف الكنب والمراتب والنجف بفقاعات الهواء والكرتون المقوى والنايلون الاسترتش.',
          },
          {
            step: '04',
            title: 'نقل آمن وإعادة تركيب كاملة',
            desc: 'ترتيب الأثاث داخل الفيلا الجديدة وإعادة تركيب كل قطعة باحترافية وتسليمك المكان جاهزاً.',
          },
        ],
        pricingTiers: [
          {
            name: 'فيلا صغيرة / دوبلكس (3–4 غرف)',
            rangeSar: '1,800 – 2,500 ر.س',
            scope: 'شاحنتان مغلقتان، 5–6 فنيين، فك وتغليف وتركيب كامل.',
          },
          {
            name: 'فيلا عائلية (5–6 غرف)',
            rangeSar: '2,600 – 3,400 ر.س',
            scope: '3 سيارات دينا، كراتين تغليف كاملة، نجاران متخصصان وعناية بالثريات.',
          },
          {
            name: 'فيلا كبيرة أو مجمع سكني فاخر',
            rangeSar: '3,500+ ر.س',
            scope: 'أسطول مخصص، تغليف شامل لجميع المقتنيات وإشراف مباشر.',
          },
        ],
        faqs: [
          {
            q: 'كم يستغرق نقل فيلا كاملة داخل الرياض؟',
            a: 'تُنجز معظم عمليات نقل الفلل من 4 إلى 6 غرف خلال يوم واحد (من 6 إلى 10 ساعات) عند البدء صباحاً.',
          },
          {
            q: 'هل تشمل الخدمة فك وتركيب المطابخ والستائر والمكيفات؟',
            a: 'نعم، نوفر نجارين وفنيين مختصين لفك وتركيب غرف النوم، الخزائن، المطابخ، والستائر بدقة عالية.',
          },
          {
            q: 'كيف تحمون المجالس والرخام والثريات أثناء النقل؟',
            a: 'نستخدم حاميات زوايا كرتونية وبطانيات مبطنة وبلاستيك فقاعي سميك لكل قطعة حساسة داخل سيارات مغلقة.',
          },
        ],
      },
      ur: {
        badge: 'ولا شفٹنگ کے ماہرین',
        h1: 'ریاض میں مکمل ولا موونگ سروس',
        heroSubtitle:
          'ریاض کے تمام علاقوں میں ولا اور بڑے گھروں کی محفوظ منتقلی، پروفیشنل کارپینٹری، ملٹی لیئر ریپنگ اور بند ٹرکوں کے ساتھ۔',
        overview:
          'بڑے ولا کی شفٹنگ کے لیے تجربہ کار ٹیم، ماہر کارپینٹرز اور مضبوط پیکنگ مٹیریل کی ضرورت ہوتی ہے۔ SK Movers کمرہ بہ کمرہ لیبلنگ، محفوظ پیکنگ اور ایک ہی دن میں مکمل ری اسمبلی یقینی بناتی ہے۔',
        highlights: [
          'مخصوص موونگ سپروائزر اور کمرے کے مطابق سامان کی لیبلنگ',
          'بیڈروم، الماریوں، کچن اور پردوں کے لیے ماہر کارپینٹرز',
          'ماربل، شیشے اور قیمتی صوفوں کے لیے ٹرپل لیئر ببل ریپنگ',
          'بڑے ولا کے لیے ایک سے زیادہ صاف بند ٹرک دستیاب',
        ],
        processSteps: [
          {
            step: '01',
            title: 'مفت سروے اور فکسڈ کوٹیشن',
            desc: 'کمروں کی تعداد اور بھاری سامان کا جائزہ لے کر واضح اور مناسب قیمت طے کی جاتی ہے۔',
          },
          {
            step: '02',
            title: 'فرنیچر ڈس اسمبلی اور لیبلنگ',
            desc: 'ماہر کارپینٹرز تمام بیڈز، الماریاں اور ٹیبلز احتیاط سے کھول کر حصے محفوظ کرتے ہیں۔',
          },
          {
            step: '03',
            title: 'محفوظ پیکنگ اور ریپنگ',
            desc: 'ببل ریپ، کارنر گارڈز اور اسٹریچ فلم سے ہر نازک اور بھاری چیز کو محفوظ بنایا جاتا ہے۔',
          },
          {
            step: '04',
            title: 'ٹرانسپورٹ اور مکمل سیٹ اپ',
            desc: 'نئے ولا میں سامان اتار کر کمرے کے مطابق دوبارہ جوڑا اور سیٹ کیا جاتا ہے۔',
          },
        ],
        pricingTiers: [
          {
            name: 'چھوٹا / ڈوپلیکس ولا (3–4 بیڈروم)',
            rangeSar: 'SAR 1,800 – 2,500',
            scope: '2 بند ٹرک، 5–6 عملہ، پیکنگ اور مکمل اسمبلی شامل۔',
          },
          {
            name: 'اسٹینڈرڈ فیملی ولا (5–6 بیڈروم)',
            rangeSar: 'SAR 2,600 – 3,400',
            scope: '3 ٹرک، کارٹن بکسز، 2 کارپینٹرز اور نازک اشیاء کی خصوصی حفاظت۔',
          },
          {
            name: 'لگژری / کمپاؤنڈ ولا',
            rangeSar: 'SAR 3,500+',
            scope: 'کسٹم فلیٹ، فل ہاؤس پیکنگ اور سپروائزر کی نگرانی۔',
          },
        ],
        faqs: [
          {
            q: 'ریاض میں پورا ولا شفٹ ہونے میں کتنا وقت لگتا ہے؟',
            a: 'زیادہ تر 4 سے 6 کمروں والے ولا کی شفٹنگ صبح شروع کر کے ایک ہی دن (6 تا 10 گھنٹے) میں مکمل ہو جاتی ہے۔',
          },
          {
            q: 'کیا فرنیچر کھولنا اور نئے گھر میں جوڑنا شامل ہے؟',
            a: 'جی ہاں، ہماری ٹیم میں تربیت یافتہ کارپینٹرز شامل ہوتے ہیں جو مکمل ڈس اسمبلی اور ری اسمبلی کرتے ہیں۔',
          },
          {
            q: 'کیا سامان ٹوٹنے یا خراش سے محفوظ رہتا ہے؟',
            a: 'جی ہاں، شیشے، ماربل اور قیمتی فرنیچر کو ملٹی لیئر ببل ریپ اور گدے دار کمبلوں میں پیک کیا جاتا ہے۔',
          },
        ],
      },
    },
  },

  {
    slug: 'house-shifting-riyadh',
    icon: 'home',
    shortName: {
      en: 'House & Apartment Shifting',
      ar: 'نقل اثاث شقق ومنازل بالرياض',
      ur: 'گھر اور اپارٹمنٹ شفٹنگ',
    },
    seo: {
      en: {
        title: 'House & Apartment Shifting in Riyadh | Fast & Safe Movers | SK Movers',
        description:
          'Affordable, same-day house & apartment shifting in Riyadh. Studio to 4 BHK moves with packing cartons, carpentry, and clean Dina trucks. Estimate SAR 700–1,900.',
        keywords:
          'house shifting riyadh, apartment moving riyadh, home movers riyadh, نقل اثاث شقق بالرياض, نقل عفش منازل الرياض',
      },
      ar: {
        title: 'نقل اثاث شقق ومنازل بالرياض | أسعار مناسبة وتنفيذ سريع | اس كي موفرز',
        description:
          'شركة نقل اثاث شقق ومنازل بالرياض في نفس اليوم: تغليف احترافي، فك وتركيب غرف النوم والمطابخ، وعمالة أمينة في التعامل مع المصاعد والسلالم.',
        keywords:
          'نقل اثاث شقق ومنازل بالرياض, نقل عفش شقق بالرياض, شركة نقل منازل الرياض, اسعار نقل الشقق بالرياض',
      },
      ur: {
        title: 'ریاض میں گھر اور اپارٹمنٹ شفٹنگ سروس | تیز اور محفوظ | SK Movers',
        description:
          'ریاض میں اسٹوڈیو سے 4 بیڈروم اپارٹمنٹ تک تیز، محفوظ اور کم قیمت ہاؤس شفٹنگ مع پیکنگ اور کارپینٹری۔ کوٹیشن: +966 54 746 9226',
        keywords:
          'ریاض ہاؤس شفٹنگ, اپارٹمنٹ موورز ریاض, گھر کی منتقلی ریاض, SK Movers',
      },
    },
    content: {
      en: {
        badge: 'Residential Moving Experts',
        h1: 'House & Apartment Shifting in Riyadh',
        heroSubtitle:
          'Stress-free, same-day relocation for studios, 1–4 bedroom apartments, and family homes across every Riyadh neighborhood.',
        overview:
          'Apartment and residential home shifting in Riyadh often involves tight elevator timings, narrow staircases, and delicate appliances. Our trained residential teams arrive within 30–45 minutes of dispatch windows with packing cartons, stretch wrap, floor runners, and padded dollies to move your home quickly and cleanly.',
        highlights: [
          'Same-day & weekend apartment moving across all 4 Riyadh zones',
          'Protective padding for elevators, door frames, and marble hallways',
          'Full appliance handling: refrigerators, washers, TVs, and ovens',
          'Transparent upfront quotes with zero hidden stair or fuel fees',
        ],
        processSteps: [
          {
            step: '01',
            title: 'Instant WhatsApp Quote',
            desc: 'Share bedroom count and pickup/drop-off districts on WhatsApp to get a clear estimate in minutes.',
          },
          {
            step: '02',
            title: 'Box Packing & Appliance Prep',
            desc: 'We pack kitchenware, clothes, electronics, and bedding into sturdy cartons and wrap mattresses cleanly.',
          },
          {
            step: '03',
            title: 'Safe Elevator & Stair Loading',
            desc: 'Heavy sofas and appliances are strapped to padded trolleys and loaded securely inside enclosed trucks.',
          },
          {
            step: '04',
            title: 'Unloading & Room Setup',
            desc: 'Furniture is reassembled in the right rooms and packing debris is cleared before we leave.',
          },
        ],
        pricingTiers: [
          {
            name: 'Studio / 1 BHK Apartment',
            rangeSar: 'SAR 700 – 1,000',
            scope: '1 Dina truck, 3 movers, dismantling, wrapping & setup.',
          },
          {
            name: '2–3 BHK Family Apartment',
            rangeSar: 'SAR 1,100 – 1,600',
            scope: '1–2 trucks, 4–5 movers, packing cartons & carpenter support.',
          },
          {
            name: '4 BHK / Floor Residence',
            rangeSar: 'SAR 1,650 – 2,200',
            scope: '2 trucks, 5–6 movers, full packing & multi-room reassembly.',
          },
        ],
        faqs: [
          {
            q: 'Can you complete a 2 or 3 bedroom apartment move on the same day?',
            a: 'Yes, most apartment shifts inside Riyadh are packed, transported, and reassembled within 4 to 6 hours on the same day.',
          },
          {
            q: 'Do you charge extra if the apartment building has no elevator?',
            a: 'We confirm floor access upfront during quoting so your final price stays 100% transparent with no surprise charges.',
          },
          {
            q: 'Can you also move my home from Riyadh to Jeddah, Dammam, or Khobar?',
            a: 'Yes, we run dedicated intercity enclosed trucks from Riyadh to Jeddah, Dammam, Khobar, Medina, and Jubail.',
          },
        ],
      },
      ar: {
        badge: 'خبراء نقل الشقق والمنازل',
        h1: 'نقل اثاث شقق ومنازل بالرياض',
        heroSubtitle:
          'نقل سريع ومنظم للشقق والاستوديوهات والأدوار السكنية في جميع أحياء الرياض في نفس اليوم مع التغليف والفك والتركيب.',
        overview:
          'سواء كنت تنتقل من شقة صغيرة أو دور سكني كامل، يتولى فريق اس كي موفرز فك غرف النوم وتغليف الأجهزة الكهربائية والأواني وحماية الممرات والمصاعد لضمان انتقال هادئ وخالٍ من أي تلفيات وبسعر واضح مسبقاً.',
        highlights: [
          'تنفيذ سريع في نفس اليوم وخلال عطلة نهاية الأسبوع',
          'حماية كاملة للمصاعد والسلالم وأبواب الشقق أثناء التنزيل',
          'تغليف ونقل الثلاجات والغسالات والشاشات والأفران بأمان',
          'أسعار تنافسية ثابتة بدون أي رسوم إضافية مفاجئة',
        ],
        processSteps: [
          {
            step: '01',
            title: 'تسعيرة فورية عبر واتساب',
            desc: 'أرسل عدد الغرف والحي الحالي والوجهة لتحصل على عرض سعر واضح خلال دقائق.',
          },
          {
            step: '02',
            title: 'تعبئة الكراتين وتغليف المراتب',
            desc: 'نضع أدوات المطبخ والملابس والإلكترونيات في كراتين مقواة مع تغليف المراتب والكنب.',
          },
          {
            step: '03',
            title: 'تنزيل وتحميل آمن',
            desc: 'نستخدم عربات مبطنة وأحزمة تثبيت لحماية الأثاث داخل المصاعد وعلى السلالم.',
          },
          {
            step: '04',
            title: 'تركيب الأثاث في الشقة الجديدة',
            desc: 'إعادة تركيب غرف النوم والستائر وترتيب الأجهزة في أماكنها حسب رغبتك.',
          },
        ],
        pricingTiers: [
          {
            name: 'استوديو / شقة غرفة وصالة',
            rangeSar: '700 – 1,000 ر.س',
            scope: 'دينا مغلقة، 3 عمال، فك وتغليف وتركيب.',
          },
          {
            name: 'شقة عائلية (2–3 غرف)',
            rangeSar: '1,100 – 1,600 ر.س',
            scope: '1–2 سيارة دينا، 4–5 فنيين مع نجار وكراتين تغليف.',
          },
          {
            name: 'دور سكني / شقة 4 غرف',
            rangeSar: '1,650 – 2,200 ر.س',
            scope: 'شاحنتان، 5–6 فنيين، تغليف شامل وتركيب كامل.',
          },
        ],
        faqs: [
          {
            q: 'هل يمكن نقل شقة من 3 غرف في نفس اليوم؟',
            a: 'نعم، تُنجز معظم عمليات نقل الشقق داخل الرياض خلال 4 إلى 6 ساعات في نفس اليوم.',
          },
          {
            q: 'هل توجد رسوم إضافية للأدوار العليا بدون مصعد؟',
            a: 'نحدد رقم الدور أثناء الاتفاق المسبق ليكون السعر النهائي واضحاً تماماً بدون أي مفاجآت.',
          },
          {
            q: 'هل تنقلون الشقق من الرياض إلى مدن أخرى مثل جدة والدمام؟',
            a: 'نعم، نوفر رحلات نقل مباشر وآمن من الرياض إلى جدة والدمام والخبر والمدينة والجبيل.',
          },
        ],
      },
      ur: {
        badge: 'رہائشی ہاؤس شفٹنگ ماہرین',
        h1: 'ریاض میں گھر اور اپارٹمنٹ شفٹنگ',
        heroSubtitle:
          'اسٹوڈیو سے لے کر 4 بیڈروم فیملی اپارٹمنٹس تک ایک ہی دن میں صاف، تیز اور محفوظ شفٹنگ سروس۔',
        overview:
          'اپارٹمنٹ شفٹنگ میں لفٹ کے اوقات، سیڑھیوں اور گھریلو آلات کی حفاظت بہت اہم ہوتی ہے۔ ہماری تربیت یافتہ ٹیم کارٹن بکسز، ٹرالی اور پیکنگ فلم کے ساتھ وقت پر پہنچتی ہے تاکہ آپ کا گھر بغیر کسی نقصان کے آسانی سے منتقل ہو سکے۔',
        highlights: [
          'ریاض کے تمام علاقوں میں سیم ڈے اور ویک اینڈ شفٹنگ',
          'لفٹ، دروازوں اور سیڑھیوں کی مکمل حفاظت کے ساتھ لوڈنگ',
          'فریج، واشنگ مشین، ایل ای ڈی ٹی وی اور اوون کی محفوظ ہینڈلنگ',
          'شفاف ریٹس — کوئی پوشیدہ چارجز نہیں',
        ],
        processSteps: [
          {
            step: '01',
            title: 'فوری واٹس ایپ کوٹیشن',
            desc: 'کمروں کی تعداد اور علاقوں کا نام بتا کر چند منٹ میں مناسب قیمت حاصل کریں۔',
          },
          {
            step: '02',
            title: 'کارٹن پیکنگ اور آلات کی حفاظت',
            desc: 'کچن کے برتن، کپڑے، الیکٹرانکس اور میٹریس کو مضبوط بکسز اور ریپ میں پیک کیا جاتا ہے۔',
          },
          {
            step: '03',
            title: 'محفوظ لوڈنگ اور ٹرانسپورٹ',
            desc: 'بھاری فرنیچر اور اپلائنسز کو اسٹریپس کے ساتھ بند ٹرک میں محفوظ طریقے سے رکھا جاتا ہے۔',
          },
          {
            step: '04',
            title: 'ان لوڈنگ اور کمروں میں سیٹ اپ',
            desc: 'نئے گھر میں فرنیچر دوبارہ جوڑ کر کمرے کے مطابق ترتیب دیا جاتا ہے۔',
          },
        ],
        pricingTiers: [
          {
            name: 'اسٹوڈیو / 1 بیڈروم اپارٹمنٹ',
            rangeSar: 'SAR 700 – 1,000',
            scope: '1 بند ٹرک، 3 موورز، پیکنگ اور اسمبلی شامل۔',
          },
          {
            name: '2–3 بیڈروم فیملی اپارٹمنٹ',
            rangeSar: 'SAR 1,100 – 1,600',
            scope: '1–2 ٹرک، 4–5 موورز، کارٹنز اور کارپینٹر سپورٹ۔',
          },
          {
            name: '4 بیڈروم / فلور ہوم',
            rangeSar: 'SAR 1,650 – 2,200',
            scope: '2 ٹرک، 5–6 عملہ اور مکمل کمروں کی سیٹنگ۔',
          },
        ],
        faqs: [
          {
            q: 'کیا 2 یا 3 بیڈروم فلیٹ کی شفٹنگ ایک دن میں مکمل ہو جاتی ہے؟',
            a: 'جی ہاں، ریاض کے اندر زیادہ تر اپارٹمنٹ شفٹس 4 سے 6 گھنٹے میں مکمل ہو جاتی ہیں۔',
          },
          {
            q: 'اگر بلڈنگ میں لفٹ نہ ہو تو کیا اضافی چارج ہوتا ہے؟',
            a: 'ہم بکنگ کے وقت فلور کی تفصیل پوچھ کر مکمل فائنل قیمت پہلے بتا دیتے ہیں۔',
          },
          {
            q: 'کیا آپ ریاض سے جدہ یا دمام بھی گھر شفٹ کرتے ہیں؟',
            a: 'جی ہاں، ہم ریاض سے جدہ، دمام، الخبر، مدینہ اور جبیل کے لیے براہ راست ٹرک سروس دیتے ہیں۔',
          },
        ],
      },
    },
  },

  {
    slug: 'office-relocation-riyadh',
    icon: 'building',
    shortName: {
      en: 'Office & Commercial Relocation',
      ar: 'نقل مكاتب وشركات بالرياض',
      ur: 'آفس اور کمرشل شفٹنگ',
    },
    seo: {
      en: {
        title: 'Office & Commercial Relocation in Riyadh | Zero-Downtime Movers | SK Movers',
        description:
          'Fast commercial & office relocation in Riyadh (Olaya, KAFD, Al Malaz). After-hours/weekend IT server, workstation & archive moving. Call +966 54 746 9226.',
        keywords:
          'office relocation riyadh, commercial movers riyadh, corporate office shifting riyadh, نقل مكاتب وشركات بالرياض, نقل اثاث مكتبي الرياض',
      },
      ar: {
        title: 'نقل مكاتب وشركات بالرياض بدون توقف عن العمل | اس كي موفرز',
        description:
          'خدمات نقل المكاتب والشركات في العليا وكافد والملز والرياض ليلاً أو في عطلة نهاية الأسبوع: تغليف السيرفرات، أجهزة الكمبيوتر، والمحطات المكتبية.',
        keywords:
          'نقل مكاتب وشركات بالرياض, شركة نقل مكاتب الرياض, نقل اثاث شركات, نقل اجهزة مكتبية الرياض',
      },
      ur: {
        title: 'ریاض میں آفس اور کارپوریٹ ریلوکیشن سروس | زیرو ڈاؤن ٹائم | SK Movers',
        description:
          'ریاض میں دفاتر، آئی ٹی سرورز، ورک اسٹیشنز اور کمرشل فرنیچر کی منظم اور رات/ویک اینڈ شفٹنگ۔ رابطہ کریں: +966 54 746 9226',
        keywords:
          'آفس شفٹنگ ریاض, کمرشل موورز ریاض, کارپوریٹ آفس ریلوکیشن سعودی عرب',
      },
    },
    content: {
      en: {
        badge: 'Corporate & IT Relocation',
        h1: 'Office & Commercial Relocation in Riyadh',
        heroSubtitle:
          'Zero-downtime commercial shifting across Olaya, KAFD, Al Aqiq, and Riyadh business hubs with anti-static IT packing and night/weekend scheduling.',
        overview:
          'Moving an active business in Riyadh demands speed, strict asset labeling, and flexible timing outside office hours. SK Movers coordinates directly with building management for loading-bay permits, dismantles modular workstations, packs monitors and servers in cushioned anti-static cartons, and sets up your new workspace ready for Monday morning.',
        highlights: [
          'After-hours, night, and Friday–Saturday weekend relocation windows',
          'Anti-static & shock-cushioned packing for PCs, monitors, printers & servers',
          'Modular workstation, conference table & reception desk disassembly',
          'Color-coded department & desk numbering for instant team resume',
        ],
        processSteps: [
          {
            step: '01',
            title: 'Site Walkthrough & Building Permits',
            desc: 'We coordinate service elevator reservations, loading bay slots, and asset counts for smooth tower access.',
          },
          {
            step: '02',
            title: 'IT Equipment & Archive Tagging',
            desc: 'Workstations, monitors, cables, and confidential filing cabinets are sealed and labeled by department.',
          },
          {
            step: '03',
            title: 'Workstation Disassembly & Transit',
            desc: 'Desks, cubicles, glass partitions, and boardroom tables are dismantled, wrapped, and transported safely.',
          },
          {
            step: '04',
            title: 'Floor-Plan Reassembly & Handover',
            desc: 'Furniture is positioned and reassembled per your floor plan so staff plug in without disruption.',
          },
        ],
        pricingTiers: [
          {
            name: 'Small Office / Startup (Up to 10 Desks)',
            rangeSar: 'SAR 1,400 – 2,200',
            scope: 'IT crates, workstation disassembly, 1 enclosed truck & crew.',
          },
          {
            name: 'Mid-Size Office (15–35 Workstations)',
            rangeSar: 'SAR 2,800 – 4,800',
            scope: 'Project supervisor, weekend/night window, 2–3 trucks & carpenters.',
          },
          {
            name: 'Corporate Floor / Commercial Hub',
            rangeSar: 'Custom Quote',
            scope: 'Multi-day phased relocation, server rack protection & full fleet.',
          },
        ],
        faqs: [
          {
            q: 'Can you schedule our office move on Friday or overnight?',
            a: 'Yes, most commercial moves in Riyadh are scheduled on weekends or after 6:00 PM so your operations never pause.',
          },
          {
            q: 'Do you pack computers, monitors, and office servers safely?',
            a: 'Yes, all monitors, PCs, and network racks are individually bubble-wrapped and placed inside reinforced upright cartons.',
          },
          {
            q: 'Can you handle commercial tower service-elevator rules in Olaya or KAFD?',
            a: 'Yes, our crews regularly move offices in Riyadh towers and bring protective floor sheets and elevator pads required by facility management.',
          },
        ],
      },
      ar: {
        badge: 'نقل الشركات والأنشطة التجارية',
        h1: 'نقل مكاتب وشركات بالرياض بدون توقف عن العمل',
        heroSubtitle:
          'خدمة متخصصة لنقل الشركات والمكاتب في العليا وكافد والعقيق بالرياض ليلاً أو في عطلة نهاية الأسبوع مع تغليف خاص للأجهزة والسيرفرات.',
        overview:
          'نضمن لك نقل مقر شركتك بأسرع وقت وأعلى درجات التنظيم دون التأثير على سير العمل. يتولى فريقنا التنسيق مع إدارة الأبراج التجارية، فك مكاتب العمل وقاعات الاجتماعات، ترقيم الملفات والأجهزة الإلكترونية، وإعادة تركيبها في المقر الجديد وفق المخطط.',
        highlights: [
          'مواعيد مرنة ليلاً أو يومي الجمعة والسبت لعدم تعطيل الدوام',
          'تغليف مبطن ومضاد للصدمات لأجهزة الكمبيوتر والشاشات والسيرفرات',
          'فك وتركيب المكاتب الجماعية وطاولات الاجتماعات وكاونترات الاستقبال',
          'ترقيم الصناديق والأدراج حسب الأقسام والموظفين لسهولة الترتيب',
        ],
        processSteps: [
          {
            step: '01',
            title: 'معاينة المقر وتنسيق التصاريح',
            desc: 'نتأكد من متطلبات مصاعد الخدمة ومواقف التحميل في الأبراج التجارية لتسريع التنفيذ.',
          },
          {
            step: '02',
            title: 'تغليف الأجهزة والملفات المرقمة',
            desc: 'تغليف الشاشات والطابعات والأرشيف في كراتين محكمة ومصنفة حسب القسم.',
          },
          {
            step: '03',
            title: 'فك المكاتب والنقل الآمن',
            desc: 'فك محطات العمل والطاولات الزجاجية ونقلها داخل شاحنات مغلقة ومبطنة.',
          },
          {
            step: '04',
            title: 'التركيب حسب مخطط المقر الجديد',
            desc: 'إعادة تركيب المكاتب وتوزيع الكراتين على الأقسام ليكون المكتب جاهزاً للعمل فوراً.',
          },
        ],
        pricingTiers: [
          {
            name: 'مكتب صغير (حتى 10 مكاتب)',
            rangeSar: '1,400 – 2,200 ر.س',
            scope: 'فك وتركيب، كراتين أجهزة، دينا مغلقة وفريق متكامل.',
          },
          {
            name: 'شركة متوسطة (15–35 محطة عمل)',
            rangeSar: '2,800 – 4,800 ر.س',
            scope: 'مشرف مشروع، تنفيذ ليلي/ويكند، 2–3 شاحنات ونجارون.',
          },
          {
            name: 'مقر شركة كامل / أدوار متعددة',
            rangeSar: 'تسعير مخصص',
            scope: 'خطة نقل مجدولة، حماية السيرفرات وأسطول متكامل.',
          },
        ],
        faqs: [
          {
            q: 'هل تنفذون نقل المكاتب خارج ساعات الدوام أو يوم الجمعة؟',
            a: 'نعم، نوفر فرقاً متخصصة للعمل المسائي وأيام العطلة الأسبوعية لضمان عدم توقف أعمال شركتك.',
          },
          {
            q: 'كيف يتم التعامل مع شاشات الكمبيوتر وأجهزة السيرفر؟',
            a: 'تُغلف كل شاشة وجهاز بطبقات فقاعية سميكة وتوضع في كراتين مقواة مخصصة للإلكترونيات.',
          },
          {
            q: 'هل تتعاملون مع اشتراطات الأبراج التجارية في العليا وكافد؟',
            a: 'نعم، نلتزم بحماية الأرضيات والمصاعد واستيفاء تصاريح الدخول المحددة من إدارة البرج.',
          },
        ],
      },
      ur: {
        badge: 'کارپوریٹ اور آئی ٹی ریلوکیشن',
        h1: 'ریاض میں آفس اور کمرشل ریلوکیشن',
        heroSubtitle:
          'اولیا، KAFD اور ریاض کے کاروباری مراکز میں رات یا ویک اینڈ پر دفاتر کی منظم منتقلی بغیر کام رکے۔',
        overview:
          'کاروباری دفاتر کی منتقلی میں رفتار، کمپیوٹرز/سرورز کی حفاظت اور ڈپارٹمنٹ کے مطابق لیبلنگ کلیدی حیثیت رکھتی ہے۔ SK Movers بلڈنگ پرمٹس، ماڈیولر ورک اسٹیشنز کی ڈس اسمبلی اور آئی ٹی آلات کی کشنڈ پیکنگ کا مکمل انتظام کرتی ہے۔',
        highlights: [
          'دفتر کے اوقات متاثر کیے بغیر رات اور جمعہ/ہفتہ کو شفٹنگ',
          'کمپیوٹرز، مانیٹرز، پرنٹرز اور سرورز کے لیے محفوظ ببل پیکنگ',
          'ورک اسٹیشنز، کانفرنس ٹیبلز اور ریسیپشن ڈیسک کی ماہر اسمبلی',
          'ڈپارٹمنٹ کے مطابق کلر کوڈڈ اور نمبرڈ کارٹن لیبلنگ',
        ],
        processSteps: [
          {
            step: '01',
            title: 'سائٹ وزٹ اور ٹاور پرمٹ کوآرڈینیشن',
            desc: 'سروس لفٹ اور لوڈنگ بے کے اوقات طے کر کے مکمل شیڈول بنایا جاتا ہے۔',
          },
          {
            step: '02',
            title: 'آئی ٹی آلات اور فائلوں کی ٹیگنگ',
            desc: 'کمپیوٹرز، کیبلز اور آفس ریکارڈز کو ہر شعبے کے حساب سے سیل اور لیبل کیا جاتا ہے۔',
          },
          {
            step: '03',
            title: 'فرنیچر ڈس اسمبلی اور ٹرانسپورٹ',
            desc: 'ڈیسکس اور شیشے کے پارٹیشنز محفوظ طریقے سے کھول کر بند ٹرکوں میں منتقل کیے جاتے ہیں۔',
          },
          {
            step: '04',
            title: 'نئے فلور پلان کے مطابق سیٹ اپ',
            desc: 'تمام ڈیسکس دوبارہ جوڑ کر کمرے کے پلان کے مطابق رکھ دیے جاتے ہیں۔',
          },
        ],
        pricingTiers: [
          {
            name: 'اسمال آفس (10 ڈیسکس تک)',
            rangeSar: 'SAR 1,400 – 2,200',
            scope: 'آئی ٹی کارٹنز، ڈس اسمبلی، 1 بند ٹرک اور عملہ۔',
          },
          {
            name: 'میڈیم آفس (15–35 ورک اسٹیشنز)',
            rangeSar: 'SAR 2,800 – 4,800',
            scope: 'پروجیکٹ سپروائزر، ویک اینڈ/نائٹ شفٹ اور 2–3 ٹرک۔',
          },
          {
            name: 'بڑا کارپوریٹ فلور',
            rangeSar: 'کسٹم کوٹیشن',
            scope: 'مرحلہ وار پلاننگ، سرور حفاظت اور مکمل فلیٹ۔',
          },
        ],
        faqs: [
          {
            q: 'کیا آفس شفٹنگ جمعہ یا رات کے وقت ہو سکتی ہے؟',
            a: 'جی ہاں، تاکہ آپ کا کاروبار متاثر نہ ہو ہم ویک اینڈ اور رات کی شفٹس میں کام کرتے ہیں۔',
          },
          {
            q: 'کیا کمپیوٹرز اور مانیٹرز کو محفوظ طریقے سے پیک کیا جاتا ہے؟',
            a: 'جی ہاں، ہر مانیٹر اور سسٹم کو علیحدہ ببل ریپ کر کے مضبوط بکسز میں رکھا جاتا ہے۔',
          },
          {
            q: 'کیا آپ کمرشل ٹاورز کے لفٹ قوانین کے مطابق کام کرتے ہیں؟',
            a: 'جی ہاں، ہماری ٹیم ٹاور مینجمنٹ کی ہدایات کے مطابق فلور اور لفٹ پروٹیکشن کے ساتھ کام کرتی ہے۔',
          },
        ],
      },
    },
  },

  {
    slug: 'furniture-packing-storage',
    icon: 'warehouse',
    shortName: {
      en: 'Furniture Packing & Storage',
      ar: 'تغليف وتخزين الاثاث بالرياض',
      ur: 'فرنیچر پیکنگ اور اسٹوریج',
    },
    seo: {
      en: {
        title: 'Furniture Packing & Storage in Riyadh | Climate-Controlled Warehouses | SK Movers',
        description:
          'Export-grade furniture packing & 24/7 CCTV climate-controlled storage in Riyadh. Short-term & monthly furniture storage units with pickup & delivery. Call +966 54 746 9226.',
        keywords:
          'furniture storage riyadh, furniture packing riyadh, climate controlled storage riyadh, تغليف وتخزين الاثاث بالرياض, مستودعات تخزين عفش بالرياض',
      },
      ar: {
        title: 'تغليف وتخزين الاثاث بالرياض | مستودعات مكيفة ومؤمنة بالكاميرات | اس كي موفرز',
        description:
          'مستودعات تخزين عفش بالرياض مكيفة ونظيفة ومراقبة بالكاميرات 24 ساعة، مع تغليف احترافي شامل واستلام وتسليم من الباب للباب بأسعار شهرية مرنة.',
        keywords:
          'تغليف وتخزين الاثاث بالرياض, مستودع تخزين اثاث بالرياض, شركات تغليف عفش الرياض, تخزين عفش مكيف بالرياض',
      },
      ur: {
        title: 'ریاض میں فرنیچر پیکنگ اور کلائمیٹ کنٹرولڈ اسٹوریج | SK Movers',
        description:
          'ریاض میں 24/7 سی سی ٹی وی سیکیورٹی اور ایئر کنڈیشنڈ ویئرہاؤس اسٹوریج مع پروفیشنل پیکنگ اور ڈور ٹو ڈور پک اپ و ڈلیوری۔',
        keywords:
          'فرنیچر اسٹوریج ریاض, ویئرہاؤس ریاض, فرنیچر پیکنگ سروس ریاض, SK Movers',
      },
    },
    content: {
      en: {
        badge: 'Packing & Climate-Controlled Storage',
        h1: 'Furniture Packing & Storage in Riyadh',
        heroSubtitle:
          'Triple-layer protective packing and clean, climate-controlled, 24/7 CCTV-monitored storage warehouses in Riyadh for short or long-term stays.',
        overview:
          'Whether you are renovating your villa, waiting on a new lease handover, or traveling abroad for months, SK Movers protects your belongings against Riyadh heat, dust, and humidity. We supply all cartons and wrapping materials at your doorstep, create an itemized storage manifest, and store your items in clean, pest-free, air-conditioned facilities until delivery.',
        highlights: [
          'Temperature & dust-controlled warehouses protecting wood and upholstery',
          '24/7 CCTV surveillance, fire protection & controlled access security',
          'Heavy-duty 5-ply cartons, bubble wrap, stretch film & moisture covers',
          'Door-to-door pickup, itemized inventory receipt & scheduled redelivery',
        ],
        processSteps: [
          {
            step: '01',
            title: 'In-Home Packing & Material Supply',
            desc: 'Our packing team arrives with boxes, tape, bubble wrap, and wardrobe cartons to pack every item safely.',
          },
          {
            step: '02',
            title: 'Barcoded / Itemized Inventory List',
            desc: 'Each carton and furniture unit is counted and logged before loading onto enclosed transport.',
          },
          {
            step: '03',
            title: 'Climate-Controlled Warehouse Storage',
            desc: 'Goods are elevated on clean pallets inside ventilated, air-conditioned storage bays.',
          },
          {
            step: '04',
            title: 'On-Demand Return Delivery',
            desc: 'Whenever your new home is ready, we deliver and reassemble your stored furniture on your chosen date.',
          },
        ],
        pricingTiers: [
          {
            name: 'Packing Only (Materials + Crew)',
            rangeSar: 'SAR 450 – 1,200',
            scope: 'Cartons, bubble wrap, stretch film & full packing crew.',
          },
          {
            name: '1–2 BHK Storage Plan',
            rangeSar: 'SAR 650 – 1,100 / mo',
            scope: 'Climate-controlled bay, CCTV security & optional pickup.',
          },
          {
            name: 'Villa / Full Home Storage Plan',
            rangeSar: 'SAR 1,200 – 2,200 / mo',
            scope: 'Large dedicated bay, moisture protection & flexible monthly terms.',
          },
        ],
        faqs: [
          {
            q: 'Are your Riyadh storage facilities air-conditioned and dust-proof?',
            a: 'Yes, our storage bays are enclosed, cleaned regularly, pest-controlled, and climate-regulated to protect wooden and leather furniture.',
          },
          {
            q: 'Can I store furniture for just 2 weeks or 1 month between leases?',
            a: 'Yes, we offer flexible short-term weekly/monthly plans as well as long-term annual storage.',
          },
          {
            q: 'Can I book packing materials and crew without renting storage?',
            a: 'Yes, we provide standalone professional packing services for air freight, personal moves, or renovations.',
          },
        ],
      },
      ar: {
        badge: 'تغليف وتخزين آمن بالرياض',
        h1: 'تغليف وتخزين الاثاث بالرياض بأعلى درجات الأمان',
        heroSubtitle:
          'مستودعات تخزين مكيفة ومحمية بالكاميرات على مدار 24 ساعة في الرياض مع خدمة تغليف احترافية واستلام وتسليم من منزلك.',
        overview:
          'عند السفر أو تجديد المنزل أو انتظار استلام مسكنك الجديد، تحتاج إلى مكان آمن يحمي أثاثك من حرارة الرياض والغبار والرطوبة. نوفر تغليفاً شاملاً بأفضل الخامات ثم نحفظ أثاثك في مستودعات مكيفة ونظيفة مع كشف جرد كامل حتى موعد التوصيل.',
        highlights: [
          'مستودعات مكيفة ومعزولة عن الحرارة والغبار والرطوبة',
          'حراسة ومراقبة بالكاميرات 24 ساعة وأنظمة سلامة متكاملة',
          'كراتين 5 طبقات، نايلون فقاعي، استرتش حراري وأغطية مراتب',
          'خدمة استلام من المنزل وإعادة توصيل وتركيب عند الطلب',
        ],
        processSteps: [
          {
            step: '01',
            title: 'توفير مواد التغليف والتعبئة المنزلية',
            desc: 'يصل فريق التغليف ومعه الكراتين والفقاعات واللاصق لتغليف كل قطعة بدقة.',
          },
          {
            step: '02',
            title: 'جرد وتوثيق جميع القطع',
            desc: 'تسجيل عدد الكراتين وقطع الأثاث لضمان مطابقتها بدقة عند الاسترجاع.',
          },
          {
            step: '03',
            title: 'التخزين في مستودعات مكيفة',
            desc: 'وضع الأثاث على طبليات مرتفعة داخل أقسام نظيفة ومكيفة وخالية من الحشرات.',
          },
          {
            step: '04',
            title: 'التوصيل والتركيب وقتما تشاء',
            desc: 'فور جاهزية منزلك نعيد نقل وتركيب كافة مقتنياتك في الموعد المحدد.',
          },
        ],
        pricingTiers: [
          {
            name: 'خدمة تغليف فقط (خامات + فنيين)',
            rangeSar: '450 – 1,200 ر.س',
            scope: 'توفير الكراتين والفقاعات والاسترتش مع التغليف الكامل.',
          },
          {
            name: 'تخزين أثاث شقة (1–2 غرفة)',
            rangeSar: '650 – 1,100 ر.س / شهرياً',
            scope: 'مستودع مكيف ومراقب بالكاميرات مع إمكانية الاستلام.',
          },
          {
            name: 'تخزين فيلا / منزل كامل',
            rangeSar: '1,200 – 2,200 ر.س / شهرياً',
            scope: 'مساحة تخزين خاصة، تغليف مقاوم للرطوبة وعقود مرنة.',
          },
        ],
        faqs: [
          {
            q: 'هل مستودعات التخزين مكيفة ومحمية من الحشرات والغبار؟',
            a: 'نعم، المستودعات معزولة ومكيفة ومكافحة دورياً للحشرات للحفاظ على الأخشاب والمفروشات.',
          },
          {
            q: 'هل يمكن تخزين الأثاث لمدة أسبوعين أو شهر واحد فقط؟',
            a: 'نعم، تتوفر باقات مرنة قصيرة وطويلة الأجل حسب احتياجك.',
          },
          {
            q: 'هل تقدمون خدمة التغليف الاحترافي فقط بدون تخزين؟',
            a: 'نعم، نقدم خدمة التغليف المنزلي المستقلة للشحن أو السفر أو أعمال الترميم.',
          },
        ],
      },
      ur: {
        badge: 'پیکنگ اور کلائمیٹ کنٹرولڈ اسٹوریج',
        h1: 'ریاض میں فرنیچر پیکنگ اور اسٹوریج سروس',
        heroSubtitle:
          'گرمی، گردوغبار اور نمی سے مکمل محفوظ ایئر کنڈیشنڈ ویئرہاؤس اور پروفیشنل پیکنگ مٹیریل سروس۔',
        overview:
          'چاہے آپ گھر کی مرمت کروا رہے ہوں، نئے فلیٹ کا انتظار کر رہے ہوں یا سفر پر جا رہے ہوں، SK Movers آپ کے فرنیچر کو مکمل پیکنگ اور 24/7 سی سی ٹی وی سیکیورٹی والے کلائمیٹ کنٹرولڈ گودام میں محفوظ رکھتی ہے۔',
        highlights: [
          'درجہ حرارت اور گردوغبار سے محفوظ ایئر کنڈیشنڈ اسٹوریج',
          '24/7 سی سی ٹی وی کیمروں اور سیکیورٹی کی نگرانی',
          '5 پلائی کارٹن بکسز، ببل ریپ، اسٹریچ فلم اور میٹریس کورز',
          'ڈور ٹو ڈور پک اپ، انوینٹری لسٹ اور وقت پر واپسی ڈلیوری',
        ],
        processSteps: [
          {
            step: '01',
            title: 'گھر آ کر پیکنگ مٹیریل اور تیاری',
            desc: 'ہماری ٹیم کارٹنز اور ریپنگ رولز لا کر تمام سامان احتیاط سے پیک کرتی ہے۔',
          },
          {
            step: '02',
            title: 'سامان کی مکمل انوینٹری لسٹ',
            desc: 'ہر بکس اور فرنیچر کی فہرست بنا کر محفوظ لوڈنگ کی جاتی ہے۔',
          },
          {
            step: '03',
            title: 'صاف اور ٹھنڈے ویئرہاؤس میں حفاظت',
            desc: 'سامان کو صاف پیلیٹس پر ایئر کنڈیشنڈ اور کیڑوں سے پاک حصے میں رکھا جاتا ہے۔',
          },
          {
            step: '04',
            title: 'طلب پر واپسی ڈلیوری اور سیٹ اپ',
            desc: 'جب آپ کا نیا گھر تیار ہو تو ہم سامان واپس پہنچا کر دوبارہ جوڑ دیتے ہیں۔',
          },
        ],
        pricingTiers: [
          {
            name: 'صرف پیکنگ سروس (مٹیریل + ٹیم)',
            rangeSar: 'SAR 450 – 1,200',
            scope: 'مضبوط کارٹنز، ببل ریپ، اسٹریچ فلم اور ماہر پیکرز۔',
          },
          {
            name: '1–2 بیڈروم اسٹوریج پلان',
            rangeSar: 'SAR 650 – 1,100 / ماہانہ',
            scope: 'اے سی اسٹوریج بے اور 24/7 سیکیورٹی نگرانی۔',
          },
          {
            name: 'مکمل گھر / ولا اسٹوریج پلان',
            rangeSar: 'SAR 1,200 – 2,200 / ماہانہ',
            scope: 'بڑی مخصوص جگہ اور ماہانہ لچکدار شرائط۔',
          },
        ],
        faqs: [
          {
            q: 'کیا ریاض میں آپ کے اسٹوریج گودام ایئر کنڈیشنڈ ہیں؟',
            a: 'جی ہاں، لکڑی اور فیبرک فرنیچر کو گرمی اور نمی سے بچانے کے لیے گودام صاف اور اے سی کنٹرولڈ ہیں۔',
          },
          {
            q: 'کیا چند ہفتوں یا ایک ماہ کے لیے سامان رکھوایا جا سکتا ہے؟',
            a: 'جی ہاں، ہم مختصر مدت اور طویل مدت دونوں کے لیے آسان پلان دیتے ہیں۔',
          },
          {
            q: 'کیا اسٹوریج کے بغیر صرف پیکنگ کروائی جا سکتی ہے؟',
            a: 'جی ہاں، گھر کی تزئین یا کارگو کے لیے آپ علیحدہ پروفیشنل پیکنگ بھی بک کر سکتے ہیں۔',
          },
        ],
      },
    },
  },

  {
    slug: 'ikea-furniture-assembly',
    icon: 'wrench',
    shortName: {
      en: 'IKEA & Furniture Assembly',
      ar: 'فك وتركيب اثاث ايكيا بالرياض',
      ur: 'IKEA اور فرنیچر اسمبلی',
    },
    seo: {
      en: {
        title: 'IKEA & Home Furniture Disassembly & Assembly in Riyadh | SK Movers',
        description:
          'Expert IKEA PAX wardrobe, bedroom, Turkish & Italian furniture disassembly & reassembly carpenters in Riyadh. Clean precision tools & fast home visits. Call +966 54 746 9226.',
        keywords:
          'ikea furniture assembly riyadh, furniture disassembly riyadh, carpenter for ikea riyadh, فك وتركيب اثاث ايكيا بالرياض, نجار فك وتركيب اثاث الرياض',
      },
      ar: {
        title: 'فك وتركيب اثاث ايكيا بالرياض وغرف النوم التركية | نجار محترف | اس كي موفرز',
        description:
          'أفضل فني ونجار فك وتركيب اثاث ايكيا (PAX، مطابخ، غرف نوم) والأثاث التركي والإيطالي بالرياض بأدوات دقيقة وضمان عدم التلف.',
        keywords:
          'فك وتركيب اثاث ايكيا بالرياض, نجار تركيب اثاث ايكيا الرياض, فك وتركيب غرف نوم بالرياض, تركيب دواليب ايكيا',
      },
      ur: {
        title: 'ریاض میں IKEA اور گھریلو فرنیچر ڈس اسمبلی و اسمبلی | ماہر کارپینٹرز | SK Movers',
        description:
          'ریاض میں IKEA الماریوں، بیڈروم سیٹس، کچن کیبنٹس اور ترک/اطالوی فرنیچر کو کھولنے اور جوڑنے کے ماہر کارپینٹرز۔ رابطہ: +966 54 746 9226',
        keywords:
          'IKEA فرنیچر اسمبلی ریاض, فرنیچر کارپینٹر ریاض, بیڈ الماری فٹنگ ریاض, SK Movers',
      },
    },
    content: {
      en: {
        badge: 'Certified Furniture Carpenters',
        h1: 'IKEA & Home Furniture Disassembly/Assembly in Riyadh',
        heroSubtitle:
          'Precision carpenters in Riyadh for IKEA PAX wardrobes, beds, Home Centre, Abyat, and custom Turkish or Italian bedroom and kitchen sets.',
        overview:
          'Flat-pack and modular furniture—especially IKEA PAX sliding wardrobes, hydraulic storage beds, and wall-mounted TV units—can easily split or misalign if dismantled carelessly. SK Movers sends dedicated furniture carpenters equipped with cordless torque drills, laser levels, and labeled fastener organizers to assemble brand-new purchases or safely dismantle and rebuild your furniture during a move.',
        highlights: [
          'Specialists in IKEA PAX, MALM, BRIMNES, Home Centre, Abyat & Turkish sets',
          'Precision alignment of sliding wardrobe doors, hinges & drawer rails',
          'Wall-mounting for TV brackets, floating shelves, mirrors & curtain rods',
          'Available both as part of a full move or as standalone home carpenter visits',
        ],
        processSteps: [
          {
            step: '01',
            title: 'Send Photos or Item List',
            desc: 'Share photos of your wardrobe, bedroom, or flat-pack boxes via WhatsApp for an instant fixed quote.',
          },
          {
            step: '02',
            title: 'Precision Disassembly / Unpacking',
            desc: 'For moves, panels are numbered and hardware is bagged; for new purchases, parts are organized safely.',
          },
          {
            step: '03',
            title: 'Accurate Assembly & Door Alignment',
            desc: 'Frames are squared, anchored safely where required, and sliding doors/drawers leveled smoothly.',
          },
          {
            step: '04',
            title: 'Testing & Cleanup',
            desc: 'Every hinge, track, and lock is tested with you and packaging debris is neatly stacked.',
          },
        ],
        pricingTiers: [
          {
            name: 'Single Item (Bed / Desk / TV Unit)',
            rangeSar: 'SAR 150 – 300',
            scope: 'Assembly or dismantle + rebuild by experienced carpenter.',
          },
          {
            name: 'IKEA PAX Wardrobe / Master Bedroom',
            rangeSar: 'SAR 350 – 650',
            scope: 'Full frame build, sliding door leveling, drawers & hinges.',
          },
          {
            name: 'Complete Home Furniture Assembly',
            rangeSar: 'SAR 700 – 1,400',
            scope: '2–3 carpenters for multi-bedroom, dining & curtain setups.',
          },
        ],
        faqs: [
          {
            q: 'Do you assemble brand-new IKEA boxes as well as dismantle existing ones?',
            a: 'Yes! Whether you just bought flat-pack furniture from IKEA, Abyat, or Home Centre or need existing furniture moved and reassembled, our carpenters handle both.',
          },
          {
            q: 'Can you dismantle and rebuild sliding-door PAX wardrobes without damaging the back panels?',
            a: 'Yes, our carpenters remove nails and cam locks methodically using proper tools so backboards and tracks remain reusable and aligned.',
          },
          {
            q: 'Do you also mount curtains, wall mirrors, and TV brackets?',
            a: 'Yes, our technicians bring masonry drills and wall anchors suitable for Riyadh concrete and gypsum walls.',
          },
        ],
      },
      ar: {
        badge: 'نجارون معتمدون للأثاث الحديث',
        h1: 'فك وتركيب اثاث ايكيا بالرياض والأثاث المنزلي',
        heroSubtitle:
          'نجارون محترفون لفك وتركيب دواليب ايكيا (PAX) وغرف النوم التركية والإيطالية وأثاث أبيات وهوم سنتر في جميع أحياء الرياض.',
        overview:
          'يحتاج أثاث ايكيا والغرف التركية الحديثة إلى فني متمرس وأدوات دقيقة لتجنب تلف المفصلات أو ميلان الأبواب السحاب. يوفر فريق اس كي موفرز نجارين متخصصين لتركيب الكراتين الجديدة أو فك أثاثك وترقيمه وإعادة تركيبه بدقة تامة أثناء النقل.',
        highlights: [
          'خبرة واسعة في دواليب ايكيا PAX، الأسرة، والمطابخ والغرف التركية',
          'ضبط استقامة الأبواب السحاب والمجاري والمفصلات الهيدروليك',
          'تثبيت شاشات التلفزيون، المرايا، والستائر بمثاقب وأسافين متينة',
          'متاح كخدمة مستقلة بالمنزل أو ضمن باقة نقل الأثاث الكاملة',
        ],
        processSteps: [
          {
            step: '01',
            title: 'أرسل صور الأثاث أو قائمة القطع',
            desc: 'شاركنا صور غرفة النوم أو كراتين ايكيا عبر واتساب لتحصل على سعر واضح فوراً.',
          },
          {
            step: '02',
            title: 'فك منظم أو فتح الكراتين',
            desc: 'ترقيم الألواح وحفظ المسامير في أكياس مخصصة عند النقل، أو فرز القطع الجديدة بأمان.',
          },
          {
            step: '03',
            title: 'التركيب الدقيق وضبط الميزان',
            desc: 'تجميع الهياكل وضبط الأبواب السحاب والأدراج بميزان الليزر ومفكات العزم المناسبة.',
          },
          {
            step: '04',
            title: 'فحص نهائي وتجربة كل مفصلة',
            desc: 'التأكد من ثبات الدواليب وسلاسة فتح الأدراج والأبواب قبل المغادرة.',
          },
        ],
        pricingTiers: [
          {
            name: 'قطعة واحدة (سرير / مكتب / طاولة تلفزيون)',
            rangeSar: '150 – 300 ر.س',
            scope: 'تركيب جديد أو فك وإعادة تركيب بواسطة نجار مختص.',
          },
          {
            name: 'دولاب ايكيا PAX أو غرفة نوم كاملة',
            rangeSar: '350 – 650 ر.س',
            scope: 'تجميع الهيكل، ضبط الأبواب السحاب، الأدراج والمفصلات.',
          },
          {
            name: 'تركيب أثاث منزل كامل',
            rangeSar: '700 – 1,400 ر.س',
            scope: '2–3 نجارين لعدة غرف نوم، طاولات طعام، وستائر.',
          },
        ],
        faqs: [
          {
            q: 'هل تقومون بتركيب كراتين ايكيا وأبيات الجديدة غير المفتوحة؟',
            a: 'نعم، نركب الأثاث الجديد مباشرة من الكرتون كما نقوم بفك وإعادة تركيب الأثاث المستعمل عند الانتقال.',
          },
          {
            q: 'هل يمكن فك دولاب سحاب ايكيا بدون إتلاف اللوح الخلفي؟',
            a: 'نعم، يتبع النجارون طريقة فك احترافية تحافظ على الألواح الخلفية والمفصلات لتعود كما كانت.',
          },
          {
            q: 'هل توفرون خدمة تعليق الستائر وحوامل الشاشات على الجدران؟',
            a: 'نعم، يحمل الفنيون مثاقب خرسانية ومثبتات قوية للجدران الإسمنتية والجبس بورد.',
          },
        ],
      },
      ur: {
        badge: 'ماہر فرنیچر کارپینٹرز',
        h1: 'ریاض میں IKEA اور گھریلو فرنیچر ڈس اسمبلی و اسمبلی',
        heroSubtitle:
          'IKEA PAX الماریوں، بیڈروم سیٹس، ابیات، ہوم سینٹر اور ترک فرنیچر کی درست فٹنگ اور کھولنے کی سروس۔',
        overview:
          'IKEA اور ماڈیولر فرنیچر خصوصاً سلائیڈنگ الماریاں اور ہائیڈرولک بیڈز اگر غیر ماہر ہاتھوں سے کھولے یا جوڑے جائیں تو ان کے قبضے اور پینل خراب ہو سکتے ہیں۔ SK Movers کے تجربہ کار کارپینٹرز جدید ٹولز اور لیولر کے ساتھ بالکل درست فٹنگ کرتے ہیں۔',
        highlights: [
          'IKEA PAX، MALM، ہوم سینٹر، ابیات اور ترک فرنیچر کی مہارت',
          'سلائیڈنگ دروازوں، درازوں اور ہائیڈرولک قبضوں کی درست الائنمنٹ',
          'ٹی وی وال بریکٹ، پردوں اور شیشوں کی مضبوط وال ماؤنٹنگ',
          'مکمل گھر شفٹنگ کے ساتھ یا علیحدہ وزٹ کے طور پر دستیاب',
        ],
        processSteps: [
          {
            step: '01',
            title: 'تصویر یا آئٹم لسٹ بھیجیں',
            desc: 'واٹس ایپ پر فرنیچر یا IKEA بکسز کی تصویر بھیج کر فوری مناسب ریٹ حاصل کریں۔',
          },
          {
            step: '02',
            title: 'منظم ڈس اسمبلی / ان باکسنگ',
            desc: 'منتقلی کے وقت تمام پینل اور اسکریوز لیبل بیگز میں محفوظ کیے جاتے ہیں۔',
          },
          {
            step: '03',
            title: 'پروفیشنل اسمبلی اور لیولنگ',
            desc: 'فریم مضبوطی سے جوڑ کر سلائیڈنگ دروازوں اور درازوں کو بالکل برابر سیٹ کیا جاتا ہے۔',
          },
          {
            step: '04',
            title: 'مکمل چیکنگ اور فنشنگ',
            desc: 'ہر دروازے، لاک اور دراز کو آپ کے سامنے چیک کر کے کام مکمل کیا جاتا ہے۔',
          },
        ],
        pricingTiers: [
          {
            name: 'سنگل آئٹم (بیڈ / ڈیسک / ٹی وی یونٹ)',
            rangeSar: 'SAR 150 – 300',
            scope: 'ماہر کارپینٹر کے ذریعے نئی فٹنگ یا کھول کر دوبارہ جوڑنا۔',
          },
          {
            name: 'IKEA PAX الماری / ماسٹر بیڈروم',
            rangeSar: 'SAR 350 – 650',
            scope: 'مکمل فریم، سلائیڈنگ ڈور سیٹنگ اور دراز فٹنگ۔',
          },
          {
            name: 'مکمل گھر کا فرنیچر سیٹ اپ',
            rangeSar: 'SAR 700 – 1,400',
            scope: '2–3 کارپینٹرز تمام بیڈرومز اور پردوں کی فٹنگ کے لیے۔',
          },
        ],
        faqs: [
          {
            q: 'کیا آپ نئے خریدے گئے پیک شدہ IKEA فرنیچر بھی جوڑتے ہیں؟',
            a: 'جی ہاں، ہم IKEA، ابیات اور ہوم سینٹر کے نئے فلیٹ پیک بکسز بھی گھر آ کر جوڑتے ہیں۔',
          },
          {
            q: 'کیا پرانی سلائیڈنگ الماری بغیر ٹوٹے کھل کر دوبارہ لگ سکتی ہے؟',
            a: 'جی ہاں، ہمارے کارپینٹرز احتیاط سے لاکس اور بیک پینل کھول کر دوبارہ اصل حالت میں فٹ کرتے ہیں۔',
          },
          {
            q: 'کیا آپ دیوار پر پردے اور ایل ای ڈی ٹی وی بھی لگاتے ہیں؟',
            a: 'جی ہاں، کنکریٹ اور جپسم دیواروں کے لیے مناسب ڈرلز اور اینکرز ہمارے پاس موجود ہوتے ہیں۔',
          },
        ],
      },
    },
  },
];

export const SERVICE_SLUGS = SERVICES_DATA.map((s) => s.slug);

export function getServiceBySlug(slug) {
  return SERVICES_DATA.find((s) => s.slug === slug);
}

export function getServiceSeo(service, lang = 'en') {
  if (!service) return null;
  return service.seo[lang] || service.seo.en;
}
