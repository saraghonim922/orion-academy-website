/* ORION ACADEMY — High-Interactivity Mobile-First Cosmic App Logic */
(function () {
  "use strict";

  const CFG = window.ORION_CONFIG;
  if (!CFG) return;

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE_POINTER = window.matchMedia("(pointer: fine)").matches;
  const $ = (id) => document.getElementById(id);

  // Small crisp UI icons
  const ICONS = {
    gymnastics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="4.5" r="2"/><path d="M5 9l7 2 7-2M12 11v4l-4 5M12 15l4 5"/></svg>',
    football: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polygon points="12,7 15.5,9.8 14.2,14 9.8,14 8.5,9.8"/></svg>',
    fitness: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',
    zumba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    yoga: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="5" r="2"/><path d="M12 8v5M7 12c2.5-1 7.5-1 10 0M6 19c2-2.5 4-3 6-3s4 .5 6 3"/></svg>',
    archery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M19 5l-7 7"/></svg>',
    kickboxing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4Z"/><path d="M9 12l2 2 4-4"/></svg>',
    ratio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5"/></svg>',
    privacy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    supervised: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4Z"/><path d="M9 12l2 2 4-4"/></svg>'
  };

  // Animated mini visual motion scenes inside each of the 7 sport modals
  const SPORT_ANIM_SVG = {
    gymnastics: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><ellipse cx="60" cy="100" rx="34" ry="6" stroke="#4A90E2" stroke-opacity="0.45"/><g class="anim-flip"><circle cx="60" cy="30" r="9" fill="#F8F6F1" stroke="none"/><path d="M60 40v28M60 46L34 32M60 46l26-14M60 68L42 90M60 68l18 22" stroke="#D4AF37"/></g></svg>',
    football: '<svg viewBox="0 0 120 120" fill="none"><ellipse cx="60" cy="102" rx="26" ry="5" fill="rgba(74,144,226,0.28)"/><g class="anim-bounce"><circle cx="60" cy="60" r="24" fill="#F8F6F1" stroke="#081F44" stroke-width="3"/><polygon points="60,46 72,55 67,69 53,69 48,55" fill="#081F44"/><path d="M60 36v10M82 52l-10 3M75 80l-8-11M45 80l8-11M38 52l10 3" stroke="#D4AF37" stroke-width="2.5"/></g></svg>',
    fitness: '<svg viewBox="0 0 120 120" fill="none"><g class="anim-pulse"><polygon points="66,14 30,66 58,66 52,106 90,54 62,54" fill="#D4AF37" stroke="#F8F6F1" stroke-width="2.5" stroke-linejoin="round"/></g><path d="M22 98h76" stroke="#4A90E2" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/></svg>',
    zumba: '<svg viewBox="0 0 120 120" fill="none" stroke-width="4" stroke-linecap="round"><g class="anim-wave"><path d="M44 82V34l38-8v48" stroke="#D4AF37"/><circle cx="34" cy="82" r="10" fill="#F8F6F1"/><circle cx="72" cy="74" r="10" fill="#4A90E2"/></g></svg>',
    yoga: '<svg viewBox="0 0 120 120" fill="none"><g class="anim-pulse"><circle cx="60" cy="60" r="42" stroke="#4A90E2" stroke-width="2" stroke-opacity="0.45"/><circle cx="60" cy="60" r="26" stroke="#D4AF37" stroke-width="2.5" stroke-opacity="0.7"/></g><circle cx="60" cy="36" r="8" fill="#F8F6F1"/><path d="M60 46v24M42 62c6-4 30-4 36 0M38 84c7-8 14-10 22-10s15 2 22 10" stroke="#D4AF37" stroke-width="3.5" stroke-linecap="round"/></svg>',
    archery: '<svg viewBox="0 0 120 120" fill="none"><circle cx="76" cy="60" r="30" stroke="#F8F6F1" stroke-width="3.5"/><circle cx="76" cy="60" r="20" stroke="#4A90E2" stroke-width="3.5"/><circle cx="76" cy="60" r="10" fill="#D4AF37"/><g class="anim-shoot"><line x1="16" y1="60" x2="74" y2="60" stroke="#D4AF37" stroke-width="4" stroke-linecap="round"/><polygon points="78,60 66,53 66,67" fill="#F8F6F1"/></g></svg>',
    kickboxing: '<svg viewBox="0 0 120 120" fill="none"><g class="anim-punch"><path d="M60 16l34 18v28c0 24-16 40-34 46-18-6-34-22-34-46V34l34-18Z" fill="rgba(212,175,55,0.18)" stroke="#D4AF37" stroke-width="3.5"/><path d="M46 60l10 10 20-20" stroke="#F8F6F1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'
  };

  const T = {
    ar: {
      pageTitle: "أوريون أكاديمي | اكتشف نجمك — ORION ACADEMY",
      navHub: "سجّل الآن",
      tapLogo: "اضغط على الشعار للحركة ✦",
      heroTitle: "اكتشف نجمك",
      heroSub: "رياضات كتيرة واشتراك واحد",
      heroDesc: "بدل ما تدفعي في رياضة واحدة وتحتاري — في أوريون طفلك بيجرّب ويكتشف ويختار بثقة، ومعاكِ متابعة واضحة.",
      heroCtaHub: "سجّل في Orion Hub",
      heroCtaPkgs: "الباقات",
      fAge: "سنة", fGroup: "طفل / مجموعة", fDurVal: "60 د", fDur: "للسيشن", fDaysShort: "إث / أر", fDays: "الأيام",
      jHead: "رحلة طفلك في أوريون",
      tapHint: "اضغط للتفاعل",
      btnReport: "نموذج التقرير",
      pHead: "اختر باقة طفلك",
      pSub: "450 / 650 / 850 ج.م",
      lblBilling: "نظام الدفع",
      optMonthly: "شهري",
      optQuarterly: "ربع سنوي (-5%)",
      lblKids: "عدد الأطفال",
      optKid1: "طفل واحد",
      optKid2: "طفلان (خصم 10%)",
      optKid3: "3 أطفال (خصم 10%)",
      lblKit: "بادج/زي خفيف لمرة واحدة (+150 ج.م / طفل)",
      featured: "مقترحة",
      selected: "مختارة",
      currency: "ج.م",
      perMo: "/ شهر",
      perQ: "/ 3 شهور",
      btnSendWa: "ارسل واتساب",
      moreHead: "كل التفاصيل في قوائم سريعة",
      moreSub: "اضغط لفتح القائمة",
      cueOpen: "افتح",
      cueAsk: "اسألنا",
      dActs: "الرياضات والأنشطة",
      fAll: "الكل (7)", fLaunch: "الأولى (5)", fPhase2: "الثانية (2)",
      dSess: "السيشن بيمشي إزاي؟",
      dLoc: "الأيام والأماكن", dLocMeta: "إث / أر",
      schedTitle: "الأيام المعتمدة",
      schedDesc: "يوم الإثنين ويوم الأربعاء.",
      locTitle: "المكان",
      locDesc: "العاشر من رمضان، مصر.",
      dLines: "مدارس وحضانات · فعاليات",
      dSafe: "السلامة والخصوصية",
      dFaq: "أسئلة سريعة",
      lblAsk: "عندك أي سؤال؟ اكتبه هنا وهيتبعت واتساب فورًا",
      phAsk: "اكتب سؤالك هنا...",
      btnAskSend: "إرسال",
      cityShort: "العاشر من رمضان، مصر",
      dockHub: "سجّل في Orion Hub",
      dockWa: "واتساب",
      askWa: "استفسر واتساب",
      reportTitle: "نموذج التقرير الشهري (4 أسطر)",
      phaseLaunch: "متاحة للإطلاق",
      phase2: "المرحلة الثانية · بإشراف",
      openHub: "سجّل في Orion Hub"
    },
    en: {
      pageTitle: "ORION ACADEMY | Discover Your Star",
      navHub: "Register",
      tapLogo: "Tap logo to animate ✦",
      heroTitle: "Discover Your Star",
      heroSub: "Multiple Sports. One Subscription.",
      heroDesc: "Instead of committing to one sport too early — at Orion your child tries, discovers, and chooses with confidence.",
      heroCtaHub: "Register on Orion Hub",
      heroCtaPkgs: "Packages",
      fAge: "years", fGroup: "kids / group", fDurVal: "60m", fDur: "session", fDaysShort: "M / W", fDays: "Days",
      jHead: "Your Child's Journey",
      tapHint: "Tap to switch",
      btnReport: "Sample Report",
      pHead: "Choose a Package",
      pSub: "450 / 650 / 850 EGP",
      lblBilling: "Billing Cycle",
      optMonthly: "Monthly",
      optQuarterly: "Quarterly (-5%)",
      lblKids: "Children",
      optKid1: "1 child",
      optKid2: "2 kids (-10%)",
      optKid3: "3 kids (-10%)",
      lblKit: "One-time badge/light kit (+150 EGP / child)",
      featured: "Suggested",
      selected: "Selected",
      currency: "EGP",
      perMo: "/ mo",
      perQ: "/ 3 mo",
      btnSendWa: "Send WhatsApp",
      moreHead: "Quick Details",
      moreSub: "Tap to open",
      cueOpen: "Open",
      cueAsk: "Ask",
      dActs: "Sports & Activities",
      fAll: "All (7)", fLaunch: "Phase 1 (5)", fPhase2: "Phase 2 (2)",
      dSess: "Inside the 60-Min Session",
      dLoc: "Days & Location", dLocMeta: "M / W",
      schedTitle: "Confirmed Days",
      schedDesc: "Monday & Wednesday.",
      locTitle: "Location",
      locDesc: "10th of Ramadan City, Egypt.",
      dLines: "Schools & Events",
      dSafe: "Safety & Privacy",
      dFaq: "Quick FAQ",
      lblAsk: "Have a question? Type it here to send on WhatsApp",
      phAsk: "Type your question...",
      btnAskSend: "Send",
      cityShort: "10th of Ramadan City, Egypt",
      dockHub: "Register on Orion Hub",
      dockWa: "WhatsApp",
      askWa: "Ask on WhatsApp",
      reportTitle: "Sample Monthly Report (4 Lines)",
      phaseLaunch: "Phase 1 Launch",
      phase2: "Phase 2 · Supervised",
      openHub: "Register on Orion Hub"
    }
  };

  const JOURNEY = [
    { en: "TRY", ar: "جرّب", descAr: "طفلك بيجرّب رياضات وأنشطة حركية متنوعة من غير ضغط اختيار بدري.", descEn: "Kids try multiple sports & movement stations without early pressure." },
    { en: "DISCOVER", ar: "اكتشف", descAr: "بنلاحظ اللي بيفرحه ويجذبه وبنشاركك تقرير شهري مختصر من 4 أسطر.", descEn: "Coaches notice what excites your child and share a 4-line monthly note." },
    { en: "CHOOSE", ar: "اختار", descAr: "بيختار أكتر رياضة مناسبة ليه بثقة بعد تجربة حقيقية مش تخمين.", descEn: "Choose the best-fit sport with confidence after real experience." }
  ];

  let lang = "ar";
  try {
    const s = localStorage.getItem("orion_lang");
    if (s === "ar" || s === "en") lang = s;
  } catch (_) {}

  let jIdx = 0;
  let billing = "monthly";
  let kids = 1;
  let kit = false;
  let pkgId = "PKG-02";
  let actFilter = "all";
  let sessIdx = 0;

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function waUrl(msg) {
    return `https://wa.me/${CFG.contact.phoneE164}?text=${encodeURIComponent(msg)}`;
  }

  function renderJourney() {
    const wrap = $("journeyPills");
    wrap.innerHTML = "";
    JOURNEY.forEach((j, i) => {
      const b = el("button", `jpill${i === jIdx ? " active" : ""}`);
      b.type = "button";
      b.appendChild(el("small", "ltr", j.en));
      b.appendChild(el("b", "", lang === "ar" ? j.ar : j.en));
      b.addEventListener("click", () => { jIdx = i; renderJourney(); });
      wrap.appendChild(b);
    });
    $("journeyText").textContent = lang === "ar" ? JOURNEY[jIdx].descAr : JOURNEY[jIdx].descEn;
  }

  function computeEst() {
    const pkg = CFG.packages.find((p) => p.id === pkgId) || CFG.packages[1];
    const base = pkg.priceEGP;
    // 10% discount on additional children (2 kids or 3 kids)
    const perMo = kids === 1
      ? base
      : Math.round(base * kids * (1 - CFG.siblingDiscountPct / 100));
    const rec = billing === "quarterly"
      ? Math.round(perMo * 3 * (1 - CFG.quarterlyDiscountPct / 100))
      : perMo;
    const kitSum = kit ? kids * CFG.oneTimeKitFeeEGP : 0;
    return { pkg, rec, kitSum, total: rec + kitSum };
  }

  function renderPackages() {
    const t = T[lang];
    const list = $("pkgList");
    list.innerHTML = "";

    CFG.packages.forEach((p) => {
      const isSel = p.id === pkgId;
      const card = el("article", `glass pkg-card${p.featured ? " featured" : ""}${isSel ? " selected" : ""}`);
      const top = el("div", "pkg-top");

      const left = el("div", "pkg-title-wrap");
      const nameRow = el("div", "pkg-name");
      nameRow.appendChild(el("span", "", lang === "ar" ? p.nameAr : p.nameEn));
      if (isSel) nameRow.appendChild(el("span", "pkg-pill", t.selected));
      else if (p.featured) nameRow.appendChild(el("span", "pkg-pill", t.featured));
      left.appendChild(nameRow);
      left.appendChild(el("div", "pkg-meta", `${lang === "ar" ? p.sessionsBadgeAr : p.sessionsBadgeEn} · ${lang === "ar" ? p.daysAr : p.daysEn}`));

      const shown = billing === "quarterly"
        ? Math.round(p.priceEGP * 3 * (1 - CFG.quarterlyDiscountPct / 100))
        : p.priceEGP;
      const right = el("div", "pkg-price");
      right.appendChild(el("strong", "ltr", shown.toLocaleString("en-EG")));
      right.appendChild(el("span", "", `${t.currency} ${billing === "quarterly" ? t.perQ : t.perMo}`));

      top.appendChild(left);
      top.appendChild(right);
      card.appendChild(top);

      const ul = el("ul", "pkg-expand");
      ul.hidden = !isSel;
      (lang === "ar" ? p.featuresAr : p.featuresEn).forEach((f) => ul.appendChild(el("li", "", f)));
      card.appendChild(ul);

      card.addEventListener("click", () => { pkgId = p.id; renderPackages(); });
      list.appendChild(card);
    });

    const est = computeEst();
    const totalEl = $("estTotal");
    totalEl.innerHTML = "";
    totalEl.appendChild(el("span", "ltr", est.total.toLocaleString("en-EG")));
    totalEl.appendChild(document.createTextNode(` ${t.currency}`));

    const pkgName = lang === "ar" ? est.pkg.nameAr : est.pkg.nameEn;
    const cyc = billing === "quarterly" ? t.optQuarterly : t.optMonthly;
    $("estSub").textContent = lang === "ar"
      ? `${pkgName} · ${kids} طفل · ${cyc}${kit ? " + بادج/زي" : ""}`
      : `${pkgName} · ${kids} kid(s) · ${cyc}${kit ? " + kit" : ""}`;

    $("estWaBtn").href = waUrl(lang === "ar"
      ? `مرحبًا، عايز أستفسر عن باقة ${pkgName} (${est.pkg.sessionsBadgeAr}) لعدد ${kids} طفل — ${cyc} — الإجمالي التقديري: ${est.total} ج.م.`
      : `Hello, I'd like to ask about ${pkgName} (${est.pkg.sessionsBadgeEn}) for ${kids} kid(s) — ${cyc} — est. ${est.total} EGP.`);

    bindSpotlights(list);
  }

  function renderActivities() {
    const grid = $("actGrid");
    grid.innerHTML = "";
    CFG.activities
      .filter((a) => actFilter === "all" || a.phase === actFilter)
      .forEach((a) => {
        const chip = el("button", `act-chip${a.phase === "phase2" ? " phase2" : ""}`);
        chip.type = "button";
        const ic = el("span");
        ic.innerHTML = ICONS[a.id] || ICONS.fitness;
        chip.appendChild(ic);
        chip.appendChild(el("b", "", lang === "ar" ? a.ar : a.en));
        chip.appendChild(el("small", "", lang === "ar" ? a.shortAr : a.shortEn));
        chip.addEventListener("click", () => openActivityModal(a));
        grid.appendChild(chip);
      });
  }

  function renderSession() {
    const track = $("sessTrack");
    const tabs = $("sessTabs");
    const info = $("sessInfo");
    track.innerHTML = ""; tabs.innerHTML = ""; info.innerHTML = "";

    CFG.sessionPlan.forEach((s, i) => {
      const seg = el("button", `sess-seg${i === sessIdx ? " active" : ""}`);
      seg.type = "button"; seg.style.flex = String(s.pct);
      seg.setAttribute("aria-label", lang === "ar" ? s.titleAr : s.titleEn);
      seg.addEventListener("click", () => { sessIdx = i; renderSession(); });
      track.appendChild(seg);

      const tb = el("button", `sess-tab ltr${i === sessIdx ? " active" : ""}`, lang === "ar" ? s.rangeAr : s.rangeEn);
      tb.type = "button";
      tb.addEventListener("click", () => { sessIdx = i; renderSession(); });
      tabs.appendChild(tb);
    });

    const cur = CFG.sessionPlan[sessIdx];
    info.appendChild(el("b", "", lang === "ar" ? cur.titleAr : cur.titleEn));
    info.appendChild(el("p", "", lang === "ar" ? cur.descAr : cur.descEn));
  }

  function renderLines() {
    const body = $("linesBody");
    body.innerHTML = "";
    CFG.businessLines.forEach((l) => {
      const c = el("div", "mini-card");
      c.appendChild(el("b", "", lang === "ar" ? l.titleAr : l.titleEn));
      c.appendChild(el("p", "", lang === "ar" ? l.descAr : l.descEn));
      const a = el("a", "btn btn-gold btn-sm", T[lang].askWa);
      a.href = waUrl(lang === "ar" ? l.waAr : l.waEn);
      a.target = "_blank"; a.rel = "noopener noreferrer";
      c.appendChild(a);
      body.appendChild(c);
    });
  }

  function renderSafety() {
    const grid = $("safeGrid");
    grid.innerHTML = "";
    CFG.safetyPillars.forEach((s) => {
      const it = el("div", "safe-item");
      const ic = el("span"); ic.innerHTML = ICONS[s.id] || ICONS.supervised; ic.style.display = "inline-flex";
      it.appendChild(ic);
      it.appendChild(el("span", "", lang === "ar" ? s.ar : s.en));
      grid.appendChild(it);
    });
  }

  function renderFaq() {
    const body = $("faqBody");
    body.innerHTML = "";
    CFG.faqs.forEach((f) => {
      const d = el("details", "faq-mini");
      d.open = true;
      d.appendChild(el("summary", "", lang === "ar" ? f.qAr : f.qEn));
      d.appendChild(el("p", "", lang === "ar" ? f.aAr : f.aEn));
      body.appendChild(d);
    });
  }

  function showModal(title, node) {
    $("modalTitle").textContent = title;
    const body = $("modalBody");
    body.innerHTML = "";
    body.appendChild(node);
    const dlg = $("orionModal");
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  function openActivityModal(a) {
    const t = T[lang];
    const frag = document.createDocumentFragment();
    const stage = el("div", "sport-stage");
    stage.innerHTML = SPORT_ANIM_SVG[a.id] || SPORT_ANIM_SVG.fitness;
    frag.appendChild(stage);

    const pill = el("span", "pkg-pill", a.phase === "launch" ? t.phaseLaunch : t.phase2);
    pill.style.display = "inline-block";
    pill.style.marginBlockEnd = "10px";
    frag.appendChild(pill);
    frag.appendChild(el("p", "", lang === "ar" ? a.detailAr : a.detailEn));
    const btn = el("a", "btn btn-gold btn-sm", t.openHub);
    btn.href = CFG.orionHubUrl; btn.target = "_blank"; btn.rel = "noopener noreferrer";
    frag.appendChild(btn);
    showModal(lang === "ar" ? `${a.ar} · ${a.en}` : `${a.en} · ${a.ar}`, frag);
  }

  function openReportModal() {
    const t = T[lang];
    const frag = document.createDocumentFragment();
    const ul = el("ul", "report-rows");
    const rows = lang === "ar"
      ? [["نقطة القوة", "توازن وحماس في محطات الحركة"], ["مجال التحسن", "الانتظار بهدوء أثناء الدور"], ["شعور الطفل", "مبسوط ومتفاعل مع أصحابه"], ["التوصية", "استكمال تجربة الجمباز والكرة"]]
      : [["Strength", "Great balance & energy in stations"], ["Growth area", "Calm waiting during turns"], ["Feeling", "Happy & engaged with peers"], ["Next step", "Continue gymnastics & football"]];
    rows.forEach(([k, v]) => {
      const li = document.createElement("li");
      li.appendChild(el("b", "", k));
      li.appendChild(el("span", "", v));
      ul.appendChild(li);
    });
    frag.appendChild(ul);
    const btn = el("a", "btn btn-gold btn-sm", t.openHub);
    btn.href = CFG.orionHubUrl; btn.target = "_blank"; btn.rel = "noopener noreferrer";
    frag.appendChild(btn);
    showModal(t.reportTitle, frag);
  }

  function applyLang(next) {
    lang = next;
    try { localStorage.setItem("orion_lang", next); } catch (_) {}
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.title = T[next].pageTitle;
    $("langToggle").textContent = next === "ar" ? "EN" : "عربي";

    document.querySelectorAll("[data-i18n]").forEach((n) => {
      const k = n.getAttribute("data-i18n");
      if (T[next][k] !== undefined) n.textContent = T[next][k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => {
      const k = n.getAttribute("data-i18n-placeholder");
      if (T[next][k] !== undefined) n.setAttribute("placeholder", T[next][k]);
    });
    $("coachName").textContent = next === "ar" ? CFG.brand.coachNameAr : CFG.brand.coachNameEn;
    document.querySelectorAll(".hub-link").forEach((a) => { a.href = CFG.orionHubUrl; });
    const msg = next === "ar"
      ? "مرحبًا، أرغب في الاستفسار عن أوريون أكاديمي (مواعيد الإثنين والأربعاء)."
      : "Hello, I'd like to ask about Orion Academy (Mon & Wed).";
    document.querySelectorAll(".wa-link").forEach((a) => { a.href = waUrl(msg); });

    renderJourney();
    renderPackages();
    renderActivities();
    renderSession();
    renderLines();
    renderSafety();
    renderFaq();
  }

  function bindSpotlights(scope) {
    if (!FINE_POINTER || REDUCED_MOTION) return;
    (scope || document).querySelectorAll(".glass").forEach((g) => {
      if (g.dataset.sp === "1") return;
      g.dataset.sp = "1";
      g.addEventListener("pointermove", (e) => {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--mx", `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`);
        g.style.setProperty("--my", `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
      });
    });
  }

  // Softer, smaller mouse halo following cursor
  function initCursorHalo() {
    const halo = $("cursorHalo");
    if (!halo || !FINE_POINTER || REDUCED_MOTION) return;
    document.addEventListener("pointermove", (e) => {
      halo.style.left = `${e.clientX}px`;
      halo.style.top = `${e.clientY}px`;
      halo.classList.add("visible");
      const overInteractive = e.target.closest("a, button, summary, select, .pkg-card, .act-chip");
      halo.classList.toggle("active", Boolean(overInteractive));
    }, { passive: true });
    document.addEventListener("pointerleave", () => halo.classList.remove("visible"));
  }

  // Replayable official logo flip on click
  function initLogoFlip() {
    const btn = $("logoFlipBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      btn.classList.remove("replay-flip");
      void btn.offsetWidth;
      btn.classList.add("replay-flip");
    });
  }

  // Full-viewport interactive Cosmic Space Starfield
  function initSpaceCanvas() {
    const canvas = $("spaceCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf = 0;
    const pointer = { x: -999, y: -999, active: false };
    const stars = [];

    function seed() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, w * dpr);
      canvas.height = Math.max(1, h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars.length = 0;
      const count = Math.min(90, Math.max(46, Math.floor((w * h) / 12000)));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          r: Math.random() * 1.6 + 0.5,
          vx: (Math.random() - 0.5) * 0.14, vy: (Math.random() - 0.5) * 0.14,
          a: Math.random() * 0.55 + 0.25, tw: Math.random() * Math.PI * 2,
          tone: i % 4 === 0 ? "gold" : (i % 7 === 0 ? "blue" : "ivory")
        });
      }
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!REDUCED_MOTION) {
          s.x += s.vx; s.y += s.vy; s.tw += 0.022;
          if (s.x < 0) s.x = w; if (s.x > w) s.x = 0;
          if (s.y < 0) s.y = h; if (s.y > h) s.y = 0;
        }
        const alpha = Math.max(0.14, Math.min(0.95, s.a + Math.sin(s.tw) * 0.2));
        if (pointer.active) {
          const d = Math.hypot(s.x - pointer.x, s.y - pointer.y);
          if (d < 95) {
            ctx.strokeStyle = `rgba(212,175,55,${((1 - d / 95) * 0.26).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = s.tone === "gold"
          ? `rgba(212,175,55,${alpha.toFixed(3)})`
          : s.tone === "blue"
            ? `rgba(74,144,226,${alpha.toFixed(3)})`
            : `rgba(248,246,241,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!REDUCED_MOTION) raf = requestAnimationFrame(frame);
    }

    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    }, { passive: true });
    window.addEventListener("pointerleave", () => { pointer.active = false; });
    window.addEventListener("resize", () => { seed(); if (REDUCED_MOTION) frame(); });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!REDUCED_MOTION) raf = requestAnimationFrame(frame);
    });

    seed();
    frame();
  }

  // Events
  $("year").textContent = String(new Date().getFullYear());
  $("langToggle").addEventListener("click", () => applyLang(lang === "ar" ? "en" : "ar"));
  $("openReportBtn").addEventListener("click", openReportModal);
  $("billingSelect").addEventListener("change", (e) => { billing = e.target.value; renderPackages(); });
  $("kidsSelect").addEventListener("change", (e) => { kids = Number(e.target.value); renderPackages(); });
  $("kitCheck").addEventListener("change", (e) => { kit = e.target.checked; renderPackages(); });

  $("parentAskForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("parentQuestion").value.trim();
    if (!q) { $("parentQuestion").focus(); return; }
    const msg = lang === "ar"
      ? `مرحبًا، عندي سؤال بخصوص أوريون أكاديمي:\n${q}`
      : `Hello, I have a question about Orion Academy:\n${q}`;
    window.open(waUrl(msg), "_blank", "noopener,noreferrer");
    $("parentQuestion").value = "";
  });

  document.querySelectorAll("#actFilters .fpill").forEach((b) => {
    b.addEventListener("click", () => {
      actFilter = b.dataset.filter || "all";
      document.querySelectorAll("#actFilters .fpill").forEach((x) => x.classList.toggle("active", x === b));
      renderActivities();
    });
  });

  const dlg = $("orionModal");
  $("modalClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $("scrollBar").style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100).toFixed(1) : 0}%`;
  }, { passive: true });

  applyLang(lang);
  bindSpotlights(document);
  initCursorHalo();
  initLogoFlip();
  initSpaceCanvas();
})();
