/* TAMM Real Estate concept site: language, listings, chat with the AI assistant, live lead card. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CFG = window.TAMM_CONFIG || {};
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Number(n).toLocaleString("en-US");
  const img = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=72&auto=format&fit=crop`;
  const svg = (id) => `<svg><use href="#i-${id}"/></svg>`;

  // ---------- copy (en, ar) ----------
  const I = {
    skip: ["Skip to content", "تخطَّ إلى المحتوى"],
    "demo.bar": ["<b>Concept website</b> prepared for TAMM Real Estate. The AI chat and voice call are live: try them.", "<b>نموذج تجريبي</b> مُعدّ خصيصاً لـ TAMM Real Estate. المساعد الذكي بالكتابة والمكالمة الصوتية يعمل فعلياً، جرّبه."],
    "nav.props": ["Properties", "العقارات"], "nav.areas": ["Areas", "المناطق"], "nav.services": ["Services", "خدماتنا"],
    "nav.ai": ["AI Assistant", "المساعد الذكي"], "nav.about": ["About", "من نحن"], "nav.contact": ["Contact", "تواصل معنا"],
    "hero.eyebrow": ["Business Bay · Dubai · Since 2018", "بزنس باي · دبي · منذ 2018"],
    "hero.title": ["Your trusted<br><em>real estate experts</em> in Dubai", "خبراؤك العقاريون<br><em>الموثوقون في دبي</em>"],
    "hero.sub": ["An Emirati-owned brokerage in the heart of Business Bay. Buy, rent or invest with confidence: our team and our AI assistant answer you any time, in any language.", "شركة إماراتية في قلب بزنس باي. نساعدك تشتري، تستأجر أو تستثمر بثقة، وفريقنا ومساعدنا الذكي يردّون عليك في أي وقت، بأي لغة."],
    "hero.cta1": ["Browse properties", "تصفّح العقارات"], "hero.cta2": ["WhatsApp Ali directly", "واتساب علي مباشرة"],
    "hero.cta3": ["Talk to our AI assistant", "تحدّث مع المساعد الذكي"], "hero.cta3s": ["Voice conversation with AI · available 24/7", "محادثة صوتية مع الذكاء الاصطناعي · متاح 24/7"],
    "s.deal": ["Looking to", "الطلب"], "s.any": ["Buy or rent", "شراء أو إيجار"], "s.buy": ["Buy", "شراء"], "s.rent": ["Rent", "إيجار"],
    "s.area": ["Area", "المنطقة"], "s.allAreas": ["All areas", "كل المناطق"], "s.budget": ["Budget", "الميزانية"], "s.anyBudget": ["Any budget", "أي ميزانية"],
    "s.b1": ["Up to AED 1M", "حتى 1 مليون درهم"], "s.b2": ["AED 1M – 2.5M", "1 – 2.5 مليون درهم"], "s.b3": ["Above AED 2.5M", "أكثر من 2.5 مليون درهم"], "s.go": ["Search", "ابحث"],
    "st.deals": ["Closed deals", "صفقة مُغلقة"], "st.value": ["In closed deal value", "قيمة الصفقات المُنجزة"], "st.since": ["In the Dubai market since", "في سوق دبي منذ"], "st.rating": ["Client rating", "تقييم العملاء"],
    "st.note": ["Figures from TAMM's verified Property Finder record.", "أرقام من سجل TAMM الموثّق على Property Finder."],
    "p.eyebrow": ["Featured properties", "عقارات مختارة"], "p.title": ["Hand-picked opportunities", "فرص مختارة بعناية"],
    "p.sub": ["Examples in buildings where we have closed real deals. Ask the assistant about any of them.", "أمثلة في مبانٍ أتممنا فيها صفقات فعلية. اسأل المساعد عن أي عقار."],
    "f.all": ["All", "الكل"], "f.sale": ["For sale", "للبيع"], "f.rent": ["For rent", "للإيجار"], "f.com": ["Commercial", "تجاري"],
    "a.eyebrow": ["Our expertise", "خبرتنا"], "a.title": ["Areas we know street by street", "مناطق نعرفها شارعاً شارعاً"],
    "a.sub": ["Pick an area and the assistant will walk you through prices and returns.", "اختر منطقة ويشرح لك المساعد الأسعار والعوائد فيها."],
    "sv.eyebrow": ["Services", "خدماتنا"], "sv.title": ["Everything you need in Dubai", "كل ما تحتاجه في سوق دبي"],
    "sv.sub": ["One team with you from the first question to the keys.", "فريق واحد يرافقك من أول سؤال حتى استلام المفتاح."],
    "ai.eyebrow": ["Never miss a client", "لا تفوّت أي عميل"], "ai.title": ["An assistant that works 24/7 while you close deals", "مساعد يعمل 24/7، وأنت تُغلق الصفقات"],
    "ai.sub": ["A buyer in New York asks at 3am Dubai time? The assistant answers in their language, understands what they need, books the viewing, and sends you a ready summary.", "عميل من نيويورك يسأل الساعة 3 الفجر بتوقيت دبي؟ المساعد يرد فوراً بلغته، يفهم احتياجه، يحجز له المعاينة، ويرسل لك ملخصاً جاهزاً."],
    "ai.s1": ["Answers in seconds", "يرد خلال ثوانٍ"], "ai.s1p": ["By chat or a voice call, in Arabic, English, Russian, Chinese and more.", "بالكتابة أو بمكالمة صوتية، بالعربي والإنجليزي والروسي والصيني وغيرها."],
    "ai.s2": ["Understands the buyer", "يفهم نوع المشتري"], "ai.s2p": ["Home or investment, budget, area, cash or mortgage, and when they want to buy.", "سكن أو استثمار، الميزانية، المنطقة، كاش أو تمويل، ومتى يريد الشراء."],
    "ai.s3": ["Books the viewing", "يحجز المعاينة"], "ai.s3p": ["In person or by video call, at a time that suits the client and your diary.", "حضورية أو جولة فيديو، في الوقت الذي يناسب العميل وجدولك."],
    "ai.s4": ["Alerts you on WhatsApp", "ينبّهك على واتساب"], "ai.s4p": ["A complete client card reaches you instantly, so you never ask twice.", "بطاقة عميل كاملة تصلك فوراً، فلا تعيد السؤال من جديد."],
    "ai.try": ["Message the AI assistant", "اكتب للمساعد الذكي"], "ai.call": ["Talk to it by voice", "تحدّث معه بالصوت"],
    "ph.name": ["TAMM · AI Assistant", "TAMM · المساعد الذكي"], "ph.sub": ["Alert for Ali Salim", "إشعار لعلي سالم"],
    "ph.waiting": ["Waiting for the first client…", "بانتظار أول عميل…"], "ph.live": ["New client · collecting details", "عميل جديد · يجمع البيانات"], "ph.booked": ["New viewing booked", "تم حجز معاينة جديدة"],
    "ph.hint": ["Try the chat or the voice call: this card fills itself in, exactly as it would reach you on WhatsApp.", "جرّب المحادثة أو المكالمة، وستمتلئ هذه البطاقة تلقائياً كما ستصلك على واتساب."],
    "ph.collecting": ["The assistant is filling this in as the client talks.", "المساعد يعبّئ البيانات تلقائياً أثناء حديث العميل."],
    "ph.sent": ["Sent to Ali on WhatsApp · added to the calendar", "أُرسلت لعلي على واتساب · أُضيفت للتقويم"],
    "ab.eyebrow": ["About us", "من نحن"], "ab.title": ["Emirati-owned, personally served", "شركة إماراتية، وخدمة شخصية"],
    "ab.p1": ["TAMM Real Estate is led by its founder Ali Salim, who combines running the company with hands-on involvement in every deal. Experience since 2018 across Business Bay, Downtown, Dubai Hills and Dubai South.", "يقود TAMM Real Estate مؤسّسها علي سالم، الذي يجمع بين إدارة الشركة والمشاركة المباشرة في كل صفقة. خبرة تمتد منذ 2018 في بزنس باي ووسط دبي ودبي هيلز ودبي الجنوب."],
    "ab.quote": ["“Every client has a different story and need. Our job is to understand it before we show a single property.”", "«كل عميل عندنا له قصة واحتياج مختلف. مهمتنا أن نفهمه قبل أن نعرض عليه أي عقار.»"],
    "ab.name": ["Ali Salim", "علي سالم"], "ab.role": ["Founder & CEO", "المؤسس والرئيس التنفيذي"], "ab.badge": ["In the Dubai market", "في سوق دبي"], "ab.langs": ["Arabic · English", "العربية · English"],
    "ct.eyebrow": ["Contact", "تواصل معنا"], "ct.title": ["Let's find your next property", "لنجد عقارك القادم"],
    "ct.sub": ["Book a viewing or a call and Ali will contact you personally.", "احجز معاينة أو مكالمة، وسيتواصل معك علي شخصياً."],
    "ct.wa": ["WhatsApp Ali", "واتساب علي"], "ct.call": ["Phone call to Ali", "اتصال هاتفي بعلي"], "ct.direct": ["Contact Ali directly", "تواصل مع علي مباشرة"], "ct.orAi": ["Or ask the AI assistant now, it answers instantly", "أو اسأل المساعد الذكي الآن، يرد فوراً"], "ct.aiChat": ["Chat with the assistant", "محادثة مع المساعد"], "ct.aiVoice": ["Talk to it by voice", "تحدّث معه بالصوت"], "ct.office": ["Office", "المكتب"], "ct.addr": ["Office 2907, Silver Tower, Business Bay, Dubai", "مكتب 2907، سيلفر تاور، بزنس باي، دبي"],
    "fm.title": ["Book a viewing", "احجز معاينة"], "fm.name": ["Name", "الاسم"], "fm.phone": ["Mobile / WhatsApp", "الجوال / واتساب"], "fm.prop": ["Property", "العقار"],
    "fm.date": ["Preferred time", "الموعد المفضّل"], "fm.msg": ["Notes (optional)", "ملاحظات (اختياري)"], "fm.send": ["Confirm booking", "تأكيد الحجز"], "fm.general": ["Not sure yet, call me", "لم أحدد بعد، اتصلوا بي"],
    "fm.ok": ["Thank you. Your request is booked and Ali has been notified. (Demo: nothing is sent to the real TAMM team.)", "شكراً لك. تم حجز طلبك وإبلاغ علي فوراً. (نموذج تجريبي: لا يُرسل شيء لفريق TAMM الحقيقي.)"],
    "fm.err": ["Please add your name and a phone number.", "يرجى كتابة الاسم ورقم الجوال."],
    "ft.copy": ["© 2026 TAMM Real Estate · RERA ORN 27030 · Dubai, UAE", "© 2026 TAMM Real Estate · RERA ORN 27030 · دبي، الإمارات"],
    "ft.sample": ["Concept by Mustafa · web247iq.com · not the official website", "نموذج تجريبي من إعداد مصطفى · web247iq.com · ليس الموقع الرسمي"],
    "fab.msg": ["AI chat", "محادثة AI"], "fab.wa": ["WhatsApp Ali", "واتساب علي"], "fab.call": ["Talk to the AI assistant", "تحدّث مع المساعد الذكي"], "fab.callShort": ["AI voice assistant", "المساعد الصوتي"], "fab.callSub": ["Voice conversation with AI", "مكالمة صوتية مع الذكاء الاصطناعي"],
    "chat.name": ["TAMM AI Assistant", "مساعد TAMM الذكي"], "chat.status": ["Online · replies instantly", "متصل الآن · يرد فوراً"], "chat.ph": ["Type your message…", "اكتب رسالتك…"],
    "call.title": ["TAMM voice assistant", "مساعد TAMM الصوتي"], "call.mic": ["Your microphone", "الميكروفون"], "call.saved": ["Request saved and sent to Ali", "تم حفظ الطلب وإرساله لعلي"],
    "call.mute": ["Mute", "كتم"], "call.end": ["End call", "إنهاء"], "call.note": ["You are talking to an AI assistant, not to Ali. A summary of the call reaches Ali on WhatsApp. Your microphone is needed.", "أنت تتحدث مع مساعد ذكاء اصطناعي، وليس مع علي. يصل ملخص المكالمة لعلي على واتساب. تحتاج إلى الميكروفون."],
  };

  const AREAS = {
    "business-bay": { en: "Business Bay", ar: "بزنس باي", img: "1721804222969-e15023a77eef", en2: "Studios from AED 850K · 6–8% yields", ar2: "استوديو من 850 ألف درهم · عوائد 6–8%" },
    downtown: { en: "Downtown Dubai", ar: "وسط مدينة دبي", img: "1651467606797-e1c660cf3fda", en2: "Burj Khalifa views · prime", ar2: "إطلالات برج خليفة · فاخر" },
    "dubai-hills": { en: "Dubai Hills Estate", ar: "دبي هيلز", img: "1600596542815-ffad4c1539a9", en2: "Parks, golf and family living", ar2: "حدائق وجولف وحياة عائلية" },
    "dubai-south": { en: "Dubai South", ar: "دبي الجنوب", img: "1613490493576-7fde63acd811", en2: "Villas near Expo City", ar2: "فلل قرب إكسبو سيتي" },
    jvc: { en: "Jumeirah Village Circle", ar: "قرية جميرا الدائرية", img: "1775866899351-11414443e0d0", en2: "Strong rental returns", ar2: "عوائد إيجارية قوية" },
    "damac-hills-2": { en: "Damac Hills 2", ar: "داماك هيلز 2", img: "1719474818087-f334f1e92985", en2: "Entry prices · first investment", ar2: "أسعار مناسبة · أول استثمار" },
  };

  const SERVICES = [
    ["key", "Buy a home", "شراء منزلك", "From studios to villas: we shortlist, negotiate and handle the DLD transfer.", "من الاستوديو إلى الفيلا: نختار لك، نفاوض عنك، ونتابع التسجيل في دائرة الأراضي."],
    ["home", "Rent", "الإيجار", "Furnished and unfurnished homes, flexible cheques, fast move-in.", "شقق مفروشة وغير مفروشة، دفعات مرنة، وانتقال سريع."],
    ["chart", "Investment", "الاستثمار", "Tenanted units and high-yield picks with clear return figures.", "وحدات مؤجّرة وفرص بعوائد عالية مع أرقام واضحة."],
    ["shield", "Golden Visa", "الإقامة الذهبية", "Property of AED 2M+ can qualify you for the 10-year UAE Golden Visa.", "عقار بقيمة مليوني درهم فأكثر قد يؤهلك للإقامة الذهبية لمدة 10 سنوات."],
    ["crane", "Off-plan", "على الخارطة", "New launches with payment plans from Dubai's leading developers.", "مشاريع جديدة بخطط دفع ميسّرة من كبار مطوّري دبي."],
    ["brief", "Commercial", "العقارات التجارية", "Fitted offices in Business Bay for buying, leasing or company setup.", "مكاتب مجهّزة في بزنس باي للبيع أو الإيجار أو تأسيس شركتك."],
    ["globe", "Buy from abroad", "الشراء من الخارج", "Video viewings and remote signing: buy without flying in.", "معاينة بالفيديو وتوقيع عن بُعد، تشتري دون أن تسافر."],
    ["tag", "Sell or lease yours", "بيع أو تأجير عقارك", "Pricing, marketing and qualified buyers for your property.", "تسعير وتسويق ومشترون جادّون لعقارك."],
  ];

  // ---------- language ----------
  let lang = localStorage.getItem("tamm-lang") || "ar";
  const T = (en, ar) => (lang === "ar" ? ar : en);
  function setLang(l) {
    lang = l; localStorage.setItem("tamm-lang", l);
    const html = document.documentElement;
    html.lang = l; html.dir = l === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => { const v = I[el.dataset.i18n]; if (v) el.textContent = v[l === "ar" ? 1 : 0]; });
    $$("[data-i18n-html]").forEach((el) => { const v = I[el.dataset.i18nHtml]; if (v) el.innerHTML = v[l === "ar" ? 1 : 0]; });
    $$("[data-i18n-ph]").forEach((el) => { const v = I[el.dataset.i18nPh]; if (v) el.placeholder = v[l === "ar" ? 1 : 0]; });
    $("#langBtn").textContent = l === "ar" ? "English" : "العربية";
    $("#langBtn").setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
    document.title = T("TAMM Real Estate | Your Trusted Real Estate Experts in Dubai", "TAMM Real Estate | خبراؤك العقاريون الموثوقون في دبي");
    renderProps(); renderAreas(); renderServices(); renderSelects(); renderLead();
    if (history.length <= 1) resetChat();
    observeReveals();
  }
  $("#langBtn").onclick = () => setLang(lang === "ar" ? "en" : "ar");

  // ---------- listings ----------
  let LISTINGS = [];
  let filter = { kind: "all", deal: "", area: "", min: 0, max: Infinity };
  const priceHtml = (l) => `AED ${fmt(l.price)}${l.deal === "rent" ? `<small>${T("/ year", "/ سنوياً")}</small>` : ""}`;
  function renderProps() {
    const grid = $("#propsGrid"); if (!grid || !LISTINGS.length) return;
    grid.innerHTML = LISTINGS.map((l) => {
      const t = l[lang], a = AREAS[l.area];
      const beds = l.beds ? `${l.beds} ${T(l.beds > 1 ? "beds" : "bed", l.beds > 2 ? "غرف" : "غرفة")}` : (l.cat === "com" ? T("Office", "مكتب") : T("Studio", "استوديو"));
      return `<article class="prop reveal" data-id="${l.id}" data-deal="${l.deal}" data-cat="${l.cat}" data-area="${l.area}" data-price="${l.price}">
        <div class="prop-img"><img src="${img(l.img, 800)}" alt="${esc(t.type)} · ${esc(l.building)}" loading="lazy">
          <span class="pill ${l.deal}">${l.deal === "rent" ? T("For rent", "للإيجار") : T("For sale", "للبيع")}</span><span class="ptag">${esc(t.tag)}</span></div>
        <div class="prop-body">
          <div class="price">${priceHtml(l)}</div>
          <h3>${esc(t.type)}</h3>
          <p class="loc">${svg("pin")}<span>${esc(l.building)} · ${esc(a[lang])}</span></p>
          <div class="specs"><span>${svg("bed")}${beds}</span><span>${svg("bath")}${l.baths}</span><span dir="ltr">${svg("size")}${fmt(l.sqft)} sqft</span></div>
          <div class="prop-actions">
            <button type="button" class="primary" data-ask="${l.id}">${svg("chat")}<span>${T("Ask the assistant", "اسأل المساعد")}</span></button>
            <button type="button" data-book="${l.id}">${svg("cal")}<span>${T("Book viewing", "احجز معاينة")}</span></button>
          </div>
        </div></article>`;
    }).join("") + `<div class="empty" hidden>${T("No example matches yet. Ask the assistant and Ali's team will source options for you.", "لا يوجد عقار مطابق في العرض حالياً. اسأل المساعد وسيبحث لك فريق علي عن خيارات مناسبة.")}</div>`;
    applyFilter();
  }
  function applyFilter() {
    let shown = 0;
    $$(".prop").forEach((el) => {
      const d = el.dataset, p = Number(d.price);
      const ok = (filter.kind === "all" || (filter.kind === "com" ? d.cat === "com" : d.deal === filter.kind))
        && (!filter.deal || d.deal === filter.deal) && (!filter.area || d.area === filter.area) && p >= filter.min && p <= filter.max;
      el.classList.toggle("hide", !ok); if (ok) shown++;
    });
    const e = $("#propsGrid .empty"); if (e) e.hidden = shown > 0;
  }
  $$(".filters .chip").forEach((b) => b.onclick = () => {
    $$(".filters .chip").forEach((x) => x.classList.toggle("active", x === b));
    filter = { kind: b.dataset.filter, deal: "", area: "", min: 0, max: Infinity }; applyFilter();
  });
  $("#search").onsubmit = (e) => {
    e.preventDefault();
    const [min, max] = ($("#sBudget").value || "0-1e12").split("-").map(Number);
    filter = { kind: "all", deal: $("#sDeal").value, area: $("#sArea").value, min, max };
    $$(".filters .chip").forEach((x) => x.classList.toggle("active", x.dataset.filter === "all"));
    applyFilter(); $("#properties").scrollIntoView({ behavior: "smooth" });
  };
  function renderSelects() {
    const keep = $("#sArea").value;
    $("#sArea").innerHTML = `<option value="">${I["s.allAreas"][lang === "ar" ? 1 : 0]}</option>` + Object.entries(AREAS).map(([k, a]) => `<option value="${k}">${esc(a[lang])}</option>`).join("");
    $("#sArea").value = keep;
    $("#fmProp").innerHTML = `<option value="">${I["fm.general"][lang === "ar" ? 1 : 0]}</option>` + LISTINGS.map((l) => `<option value="${l.id}">${esc(l[lang].type)} · ${esc(l.building)}</option>`).join("");
  }

  function renderAreas() {
    $("#areasGrid").innerHTML = Object.entries(AREAS).map(([k, a]) => `<button type="button" class="area reveal" data-area="${k}">
      <img src="${img(a.img, 900)}" alt="" loading="lazy">
      <span class="area-txt"><b>${esc(a[lang])}</b><small>${esc(lang === "ar" ? a.ar2 : a.en2)}</small><i>${T("Ask the assistant", "اسأل المساعد")} ${lang === "ar" ? "←" : "→"}</i></span></button>`).join("");
  }
  function renderServices() {
    $("#servicesGrid").innerHTML = SERVICES.map(([ic, en, ar, enp, arp], i) => `<article class="card reveal">
      <span class="num">0${i + 1}</span><span class="ico">${svg(ic)}</span><h3>${T(en, ar)}</h3><p>${T(enp, arp)}</p></article>`).join("");
    $$(".card").forEach((c) => c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect(); c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
    }));
  }

  // ---------- reveal, counters, nav ----------
  let io;
  function observeReveals() {
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  }
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = Number(el.dataset.to), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    if (el.dataset.plain !== undefined) return;
    const t0 = performance.now(), dur = 1600;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = pre + v + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$(".count").forEach((el) => cio.observe(el));
  const nav = $(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
  const burger = $("#burger"), links = $("#navLinks");
  burger.onclick = () => { const o = !links.classList.contains("open"); links.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); };
  links.onclick = (e) => { if (e.target.closest("a")) { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } };
  // Hide the floating buttons while the assistant section is on screen (desktop).
  new IntersectionObserver(([e]) => $(".fabs").classList.toggle("away", e.isIntersecting), { threshold: 0.35 }).observe($("#assistant"));

  // ---------- lead card (what Ali receives) ----------
  const LEAD_LABELS = [["name", "Name", "الاسم"], ["phone", "Phone", "الجوال"], ["intent", "Looking to", "الطلب"], ["budget", "Budget", "الميزانية"], ["area", "Area", "المنطقة"],
    ["property", "Interested in", "مهتم بـ"], ["payment", "Payment", "الدفع"], ["location", "Client is in", "مكان العميل"], ["language", "Language", "اللغة"], ["when", "Viewing", "الموعد"]];
  const lead = {}; let leadState = "waiting"; let fresh = new Set();
  function renderLead() {
    $("#leadFields").innerHTML = LEAD_LABELS.map(([k, en, ar]) => `<div><dt>${T(en, ar)}</dt><dd class="${lead[k] ? (fresh.has(k) ? "new" : "") : "empty"}" dir="auto">${esc(lead[k] || "—")}</dd></div>`).join("");
    $("#leadTitle").textContent = I[leadState === "booked" ? "ph.booked" : leadState === "live" ? "ph.live" : "ph.waiting"][lang === "ar" ? 1 : 0];
    const foot = $("#leadFoot");
    foot.textContent = I[leadState === "booked" ? "ph.sent" : leadState === "live" ? "ph.collecting" : "ph.hint"][lang === "ar" ? 1 : 0];
    foot.classList.toggle("done", leadState === "booked");
    if (fresh.size) setTimeout(() => { fresh.clear(); $$("#leadFields dd.new").forEach((d) => d.classList.remove("new")); }, 1600);
  }
  function updateLead(fields = {}, booking = null) {
    fresh = new Set();
    for (const [k, v] of Object.entries(fields)) {
      if (v == null || v === "" || !LEAD_LABELS.some(([x]) => x === k)) continue;
      const s = String(v).slice(0, 60); if (lead[k] !== s) { lead[k] = s; fresh.add(k); }
    }
    if (booking) { lead.when = [booking.date, booking.time].filter(Boolean).join(" · "); fresh.add("when"); if (booking.property && !lead.property) lead.property = booking.property; leadState = "booked"; }
    else if (fresh.size && leadState === "waiting") leadState = "live";
    renderLead();
  }

  // ---------- chat ----------
  const chat = $("#chat"), body = $("#chatBody"), quick = $("#chatQuick");
  const sid = Math.random().toString(36).slice(2, 10);
  let history = [], busy = false;
  function toggleChat(open = chat.hidden) {
    chat.hidden = !open; $("#chatFab").setAttribute("aria-expanded", String(open));
    if (open) { if (!history.length) resetChat(); setTimeout(() => $("#chatText").focus({ preventScroll: true }), 50); }
  }
  function add(text, who) { const d = document.createElement("div"); d.className = `msg ${who}`; d.dir = "auto"; d.textContent = text; body.appendChild(d); body.scrollTop = body.scrollHeight; return d; }
  function chips(list) { quick.innerHTML = ""; (list || []).forEach((c) => { const b = document.createElement("button"); b.type = "button"; b.textContent = c; b.onclick = () => send(c); quick.appendChild(b); }); }
  function resetChat() {
    body.innerHTML = ""; history = [];
    const hi = T("Welcome to TAMM Real Estate. I'm the AI assistant and I'm here 24/7, in any language.\nAre you looking to buy, rent or invest?", "حياك الله في TAMM Real Estate. أنا المساعد الذكي، معك على مدار الساعة وبأي لغة.\nتدوّر على شراء، إيجار، ولا استثمار؟");
    add(hi, "bot"); history.push({ role: "model", text: hi });
    chips(lang === "ar" ? ["أبي أستثمر في بزنس باي", "أبحث عن شقة للإيجار", "I'm abroad, can I buy remotely?", "أبي أحجز معاينة"] : ["I want to invest in Business Bay", "Looking for a 2BR to rent", "Golden Visa options?", "أبي شقة في داون تاون"]);
  }
  async function send(text) {
    text = String(text || "").trim(); if (!text || busy) return;
    busy = true; chips([]); add(text, "me"); history.push({ role: "user", text });
    const t = document.createElement("div"); t.className = "msg bot typing"; t.innerHTML = "<i></i><i></i><i></i>"; body.appendChild(t); body.scrollTop = body.scrollHeight;
    try {
      const r = await fetch(`${CFG.api}/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sid, messages: history }) });
      const d = await r.json(); if (!r.ok) throw new Error(d.error);
      t.remove(); add(d.reply, "bot"); history.push({ role: "model", text: d.reply });
      updateLead(d.lead || {}, d.booking);
      if (d.booking) {
        const b = d.booking, c = document.createElement("div"); c.className = "booked";
        c.innerHTML = `<b>${svg("check")}${T("Booking confirmed", "تم تأكيد الموعد")}</b><span dir="auto">${esc([b.type, b.date, b.time].filter(Boolean).join(" · "))}</span><span dir="auto">${esc(b.property || "")}</span>`;
        body.appendChild(c); body.scrollTop = body.scrollHeight;
      }
      chips(d.suggestions);
    } catch {
      t.remove(); history.pop();
      add(T("Sorry, we're a little busy. Please try again in a few seconds.", "عذراً، صار ضغط بسيط. حاول مرة ثانية بعد ثوانٍ."), "bot");
    }
    busy = false;
  }
  $("#chatForm").onsubmit = (e) => { e.preventDefault(); const v = $("#chatText").value; $("#chatText").value = ""; send(v); };
  $("#chatFab").onclick = () => toggleChat();
  $("#chatClose").onclick = () => toggleChat(false);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !chat.hidden) toggleChat(false); });
  const ask = (msg) => { toggleChat(true); if (msg) setTimeout(() => send(msg), 150); };
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-chat-open]")) return ask();
    if (e.target.closest("[data-chat]")) return ask(T("I'd like to book a viewing", "أبي أحجز معاينة"));
    const a = e.target.closest("[data-ask]"); if (a) { const l = LISTINGS.find((x) => x.id === a.dataset.ask); return ask(T(`Tell me more about the ${l.en.type} in ${l.building} (AED ${fmt(l.price)})`, `أبي تفاصيل أكثر عن ${l.ar.type} في ${l.building} (${fmt(l.price)} درهم)`)); }
    const b = e.target.closest("[data-book]"); if (b) { $("#fmProp").value = b.dataset.book; $("#contact").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#bookForm [name=name]").focus({ preventScroll: true }), 700); return; }
    const ar = e.target.closest(".area[data-area]"); if (ar) { const a2 = AREAS[ar.dataset.area]; return ask(T(`What are prices and returns like in ${a2.en}?`, `حدثني عن الأسعار والعوائد في ${a2.ar}`)); }
  });

  // ---------- booking form (demo) ----------
  $("#bookForm").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target, st = $("#formStatus");
    const name = f.name.value.trim(), phone = f.phone.value.trim();
    f.name.classList.toggle("invalid", !name); f.phone.classList.toggle("invalid", !phone);
    if (!name || !phone) { st.className = "form-status err"; st.textContent = I["fm.err"][lang === "ar" ? 1 : 0]; return; }
    const l = LISTINGS.find((x) => x.id === f.property.value);
    const when = f.date.value ? new Date(f.date.value).toLocaleString(lang === "ar" ? "ar-AE" : "en-GB", { dateStyle: "medium", timeStyle: "short" }) : "";
    const data = { name, phone, property: l ? `${l[lang].type} · ${l.building}` : "", date: when, message: f.message.value.trim(), via: "form" };
    fetch(`${CFG.api}/lead`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).catch(() => {});
    updateLead({ name, phone, property: data.property }, { date: when || T("To be agreed", "يُحدَّد لاحقاً"), property: data.property });
    st.className = "form-status ok"; st.textContent = I["fm.ok"][lang === "ar" ? 1 : 0];
    f.reset();
  };

  // ---------- boot ----------
  window.TammSite = { T, get lang() { return lang; }, CFG, updateLead, svg };
  fetch("listings.json").then((r) => r.json()).then((d) => { LISTINGS = d; setLang(lang); }).catch(() => setLang(lang));
})();
