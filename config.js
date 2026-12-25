/**
 * ORION ACADEMY — Single Source of Truth Configuration
 * Official Brand Kit: 25 Dec 2026 (DREAM · MOVE · GROW)
 * Updated phone/WhatsApp: 01044778620
 */
window.ORION_CONFIG = Object.freeze({
  brand: {
    nameEn: "ORION ACADEMY",
    nameAr: "أوريون أكاديمي",
    tagline: "DREAM · MOVE · GROW",
    taglineWords: ["DREAM", "MOVE", "GROW"],
    sloganAr: "اكتشف نجمك",
    ageMin: 4,
    ageMax: 12,
    groupMax: 10,
    cityAr: "العاشر من رمضان، مصر",
    cityEn: "10th of Ramadan City, Egypt",
    coachNameEn: "Captain Sara Ghonim",
    coachNameAr: "كابتن سارة غنيم",
    coachTitleEn: "KIDS SPORTS & WELLNESS COACH"
  },

  // Confirmed phone & WhatsApp number
  contact: {
    phoneDisplay: "01044778620",
    phoneE164: "201044778620",
    isPhoneProvisional: false
  },

  // Separate live registration portal (Orion Hub)
  orionHubUrl: "https://script.google.com/macros/s/AKfycbxLeA0svqhgevqEvAvIxeTkRB8VCTqCufUQCzHm0ZdULqiKQB_WlOpU8nV7TcnAFXud/exec",

  // Confirmed days: Monday & Wednesday ONLY
  schedule: {
    daysAr: ["الإثنين", "الأربعاء"],
    daysEn: ["Monday", "Wednesday"]
  },

  // 3 Packages — Standard (450), Orion Star (650), Orion Hero (850)
  quarterlyDiscountPct: 5,
  siblingDiscountPct: 10,
  oneTimeKitFeeEGP: 150,
  packages: [
    {
      id: "PKG-01",
      featured: false,
      nameAr: "ستاندرد",
      nameEn: "Standard",
      priceEGP: 450,
      sessionsBadgeAr: "4 سيشنات / شهر",
      sessionsBadgeEn: "4 sessions / month",
      daysAr: "يوم الإثنين أو الأربعاء",
      daysEn: "Monday or Wednesday",
      featuresAr: [
        "4 سيشنات شهريًا (60 دقيقة للسيشن)",
        "تجربة أنشطة متعددة حسب الجدول",
        "المجموعة من 1 لـ 10 طفل",
        "متابعة مبدئية لميول طفلك"
      ],
      featuresEn: [
        "4 sessions/month (60 min each)",
        "Multi-sport activities from schedule",
        "Small group: 1 to 10 kids",
        "Initial interest observation"
      ]
    },
    {
      id: "PKG-02",
      featured: true,
      nameAr: "أوريون ستار",
      nameEn: "Orion Star",
      priceEGP: 650,
      sessionsBadgeAr: "8 سيشنات / شهر",
      sessionsBadgeEn: "8 sessions / month",
      daysAr: "يومَي الإثنين والأربعاء",
      daysEn: "Monday & Wednesday",
      featuresAr: [
        "8 سيشنات شهريًا (سيشنّين أسبوعيًا × 60 دقيقة)",
        "رحلة كاملة: جرّب ← اكتشف ← اختار",
        "تقرير تقدم شهري من 4 أسطر لولي الأمر",
        "أول سيشن تجريبي مجانًا قبل التفعيل"
      ],
      featuresEn: [
        "8 sessions/month (2x/week × 60 min)",
        "Full TRY → DISCOVER → CHOOSE journey",
        "4-line monthly progress report",
        "Free first trial session"
      ]
    },
    {
      id: "PKG-03",
      featured: false,
      nameAr: "أوريون هيرو",
      nameEn: "Orion Hero",
      priceEGP: 850,
      sessionsBadgeAr: "8 سيشنات + متابعة أولوية",
      sessionsBadgeEn: "8 sessions + priority review",
      daysAr: "يومَي الإثنين والأربعاء + تقييم موهبة",
      daysEn: "Monday & Wednesday + talent review",
      featuresAr: [
        "كل مزايا باقة أوريون ستار (8 سيشنات شهريًا)",
        "تقييم موهبة وتوجيه رياضي كل 3 شهور",
        "توصية مخصصة بأكتر رياضة تناسب طفلك",
        "أولوية في فعاليات «يوم أوريون»"
      ],
      featuresEn: [
        "Everything in Orion Star (8 sessions/month)",
        "Talent & fit review every 3 months",
        "Personalized best-sport recommendation",
        "Priority access to «Orion Day» events"
      ]
    }
  ],

  // 7 official Brand Kit activities with animated visual previews
  activities: [
    {
      id: "gymnastics", phase: "launch",
      ar: "الجمباز الأساسي", en: "Basic Gymnastics",
      shortAr: "مرونة وتوازن", shortEn: "Flexibility & balance",
      detailAr: "تمارين مرونة وتوازن وحركات أساسية مناسبة لسن طفلك، بتساعده يتحكم في جسمه ويتحرك بثقة وأمان.",
      detailEn: "Age-appropriate flexibility, balance, and core movement that help kids move with confidence and body control."
    },
    {
      id: "football", phase: "launch",
      ar: "كرة القدم", en: "Football",
      shortAr: "روح فريق وسرعة", shortEn: "Teamwork & speed",
      detailAr: "أساسيات تمرير وحركة بالكرة وألعاب جماعية ممتعة بتقوّي التعاون والانتباه وروح الفريق.",
      detailEn: "Fun passing, ball control basics, and team games that build teamwork, speed, and listening."
    },
    {
      id: "fitness", phase: "launch",
      ar: "اللياقة وخفة الحركة", en: "Fitness & Agility",
      shortAr: "مضامير وتناسق", shortEn: "Agility & drills",
      detailAr: "محطات حركة بمخاريط وأطواق وسلالم حركية وكرات إسفنجية ترفع اللياقة وسرعة الاستجابة.",
      detailEn: "Active stations with cones, hoops, agility ladders, and foam balls for coordination and stamina."
    },
    {
      id: "zumba", phase: "launch",
      ar: "الزومبا والرقص", en: "Zumba & Dance",
      shortAr: "إيقاع وطاقة", shortEn: "Rhythm & energy",
      detailAr: "حركات إيقاعية لطيفة تفرّغ الطاقة الإيجابية وتشجّع الطفل يندمج بسرعة مع المجموعة.",
      detailEn: "Kid-friendly rhythmic routines that release positive energy and boost group confidence."
    },
    {
      id: "yoga", phase: "launch",
      ar: "اليوجا والتأمل", en: "Yoga & Mindfulness",
      shortAr: "هدوء وتركيز", shortEn: "Calm & focus",
      detailAr: "إطالة خفيفة وتنفس هادئ في آخر السيشن عشان الطفل يهدى ويقوّي تركيزه بعد الحركة.",
      detailEn: "Gentle stretching and calm breathing at cool-down to help kids reset and sharpen focus."
    },
    {
      id: "archery", phase: "phase2",
      ar: "الرماية", en: "Archery",
      shortAr: "ثبات ودقة · بإشراف", shortEn: "Precision · supervised",
      detailAr: "نشاط ضمن الهوية الرسمية لأوريون يركز على الثبات والتركيز والدقة، ويُقدَّم بإشراف كامل في المرحلة الثانية.",
      detailEn: "Part of Orion's official identity focused on poise, focus, and precision — delivered under supervision in Phase 2."
    },
    {
      id: "kickboxing", phase: "phase2",
      ar: "الكيك بوكسينج", en: "Kickboxing",
      shortAr: "انضباط وطاقة · بإشراف", shortEn: "Discipline · supervised",
      detailAr: "نشاط ضمن الهوية الرسمية لأوريون يركز على الانضباط والطاقة الإيجابية، ويُقدَّم بإشراف كامل في المرحلة الثانية.",
      detailEn: "Part of Orion's official identity focused on discipline and positive energy — delivered under supervision in Phase 2."
    }
  ],

  // 60-minute session blueprint
  sessionPlan: [
    { id: "warmup", pct: 13, rangeAr: "0–8 د", rangeEn: "0–8 min", titleAr: "استقبال وإحماء", titleEn: "Warm-up", descAr: "ترحيب سريع، لعبة قصيرة، وتحريك المفاصل بأمان.", descEn: "Warm welcome, quick game, and safe joint warm-up." },
    { id: "core", pct: 20, rangeAr: "8–20 د", rangeEn: "8–20 min", titleAr: "حركة أساسية", titleEn: "Core Movement", descAr: "توازن، قفز، رمي، والتقاط بطريقة ممتعة مناسبة للسن.", descEn: "Balance, jumping, throwing, and catching drills." },
    { id: "stations", pct: 34, rangeAr: "20–40 د", rangeEn: "20–40 min", titleAr: "3 محطات رياضية", titleEn: "3 Stations", descAr: "تبديل بين مضمار عوائق، كرة، وإيقاع في مجموعات صغيرة.", descEn: "Rotate across obstacle course, ball skills, and rhythm." },
    { id: "challenge", pct: 17, rangeAr: "40–50 د", rangeEn: "40–50 min", titleAr: "تحدي جماعي", titleEn: "Team Challenge", descAr: "لعبة بنقاط تعاون بتنمّي روح الفريق والالتزام.", descEn: "Cooperative team game rewarding teamwork." },
    { id: "cooldown", pct: 16, rangeAr: "50–60 د", rangeEn: "50–60 min", titleAr: "تهدئة و«نجم اليوم»", titleEn: "Star of the Day", descAr: "تنفس هادئ وكلمة شكر وتكريم معنوي للطفل.", descEn: "Calm breathing, thanks, and «Star of the Day» moment." }
  ],

  // B2B & Experiences (kept as approved!)
  businessLines: [
    {
      id: "b2b",
      titleAr: "المدارس والحضانات (B2B)",
      titleEn: "Schools & Nurseries (B2B)",
      descAr: "برنامج تربية بدنية منظم (8 سيشنات شهريًا) + تقارير + تجربة Pilot قبل التعاقد.",
      descEn: "Structured PE program (8 sessions/mo) + reports + Pilot trial before contracting.",
      waAr: "مرحبًا، أرغب في الاستفسار عن برنامج أوريون للمدارس والحضانات (Pilot).",
      waEn: "Hello, I'd like to ask about Orion's Schools & Nurseries Pilot."
    },
    {
      id: "events",
      titleAr: "أعياد الميلاد و«يوم أوريون»",
      titleEn: "Birthdays & «Orion Day»",
      descAr: "حفلات حركية منظمة (60–90 دقيقة، لحد 15 طفل) وفعاليات فصلية للعائلات.",
      descEn: "Organized movement parties (60–90 min, up to 15 kids) & seasonal family events.",
      waAr: "مرحبًا، أرغب في الاستفسار عن فعالية / عيد ميلاد / يوم أوريون.",
      waEn: "Hello, I'd like to ask about an Orion Experiences event or birthday."
    }
  ],

  // Safety & Privacy — ONLY the 3 approved points
  safetyPillars: [
    { id: "ratio", ar: "كل مدرب 10 أطفال", en: "10 kids per coach" },
    { id: "privacy", ar: "التصوير بإذن من والد الطفل أو والدته", en: "Photos with parent permission" },
    { id: "supervised", ar: "الرماية والقتال بإشراف", en: "Archery & combat under supervision" }
  ],

  // Quick FAQ — pricing finality question removed as requested
  faqs: [
    {
      qAr: "التسجيل الفعلي فين؟",
      qEn: "Where do I register?",
      aAr: "التسجيل الفعلي من بوابة Orion Hub المنفصلة — اضغط «سجّل في Orion Hub» وهينقلك فورًا.",
      aEn: "Live registration is on the separate Orion Hub portal — tap «Register on Orion Hub» to open it instantly."
    },
    {
      qAr: "الأيام والميعاد والمكان إزاي؟",
      qEn: "How are days, time & venue confirmed?",
      aAr: "الأيام المعتمدة دلوقتي يوم الإثنين ويوم الأربعاء، وبعد تأكيد الطلب بنأكد مع ولي الأمر الميعاد والمكان.",
      aEn: "Confirmed days are Monday & Wednesday. After confirming your request, we confirm the exact time & venue with the parent."
    }
  ]
});
