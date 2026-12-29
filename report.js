/* محتوى التقرير — مصدر واحد للموقع التفاعلي (web) ونسخة الطباعة (print).
   كل رقم مأخوذ من مخرجات فعلية للوكيل على عينات تدريبية ببيانات افتراضية. */
(function () {
  "use strict";
  const PH = (t) => `<span class="ph">يُستكمل: ${t}</span>`;
  const n2 = (i) => String(i).padStart(2, "0");

  const D = {
    chapters: [
      ["opening", "الغلاف", "The Opening"],
      ["vision", "لماذا الذكاء الاصطناعي في الجودة؟", "The Vision"],
      ["meet", "تعرّف على «مساعد الجودة»", "Meet the Agent"],
      ["build", "رحلة البناء", "Behind the Build"],
      ["experience", "جرّبه بنفسك", "Experience It"],
      ["impact", "النتائج والملاحظات", "Impact & Insights"],
      ["responsible", "الذكاء الاصطناعي المسؤول", "Responsible AI"],
      ["ahead", "الطريق إلى الأمام", "The Road Ahead"],
      ["closing", "الخاتمة", "Closing"],
    ],
    // التحدي: مقتطف حقيقي من الوثيقة التدريبية
    hunt: [
      { k: "desc", label: "الوصف العام", val: "", hit: "الوصف العام للمقرر فارغ" },
      { k: "hours", label: "إجمالي ساعات الموضوعات", val: "45 ساعة", hit: "مجموع الموضوعات 42 ساعة لا 45" },
      { k: "ref", label: "المرجع الرئيس", val: "Carroll & Ostlie (2007)", ltr: true, hit: "مرجع قديم (2007)" },
      { k: "eval", label: "مجموع نسب التقييم", val: "25% + 20% + 15% + 30%", ltr: true, hit: "المجموع 90% لا 100%" },
      { k: "ok1", label: "رمز المقرر", val: "SPC 231", ltr: true },
      { k: "sess", label: "رقم جلسة الاعتماد", val: "", hit: "رقم الجلسة وتاريخها فارغان" },
      { k: "ok2", label: "المستوى", val: "الرابع" },
    ],
    pains: [
      ["مراجعة يدوية تستهلك الوقت", "كل وثيقة تُقرأ بندًا بندًا مقابل محدداتها."],
      ["أخطاء دقيقة", "خانة فارغة، أو مجموع لا يساوي 100%، أو رقم يختلف بين صفحتين."],
      ["بيانات جامعية", "لا تُرفع إلى أدوات عامة أو حسابات شخصية."],
    ],
    goals: ["رفع جودة الوثائق", "تقليص زمن المراجعة", "بناء قدرات المنسوبين", "دعم ممارسات الجودة رقميًا"],
    pins: [
      [14, 46, "اسم الوكيل", "«مساعد الجودة – جامعة نجران»: وكيل منشور داخل Microsoft Copilot."],
      [90, 4, "الدرع الأخضر", "حماية بيانات المؤسسة مفعّلة، لأن الدخول بحساب الجامعة."],
      [92, 63, "أين يُحفظ الملف؟", "تُحفظ نسخة من الملف المرفوع في OneDrive الجامعي للمستخدم."],
      [35, 79, "الوثيقة والطلب", "وثيقة تدريبية مرفقة، وطلب يحدد نوع الوثيقة ونموذجها وشكل التقرير."],
    ],
    caps: [
      ["يتعرف على النموذج", "TP-151 · TP-153 · TP-155"],
      ["يطبق المحددات", "محددًا محددًا، في جدول"],
      ["يحدد الموضع", "القسم أو الصفحة لكل ملاحظة"],
      ["يرصد الأخطاء الحسابية", "الساعات والنسب والمجاميع"],
      ["يرتب الأولويات", "عالية · متوسطة"],
      ["يفصل اليدوي", "ما يحتاج دليلًا خارجيًا"],
    ],
    audience: ["منسوبو العمادات والكليات والإدارات", "منسقو الجودة", "أعضاء هيئة التدريس"],
    stages: [
      ["تحديد المشكلة", "مراجعة طويلة لوثائق كثيرة المحددات، وأخطاء تفوت العين."],
      ["تصميم الحل", "وكيل يراجع ولا يعتمد، بحساب الجامعة."],
      ["بناء الوكيل", "داخل Microsoft Copilot، باسم «مساعد الجودة – جامعة نجران»."],
      ["صياغة التعليمات", "دور المراجع، ومحددات كل وثيقة، وجدول النتيجة، ومفتاح الحالات."],
      ["مصادر المعرفة", "قائمة الوثائق الأساسية ومحددات جودتها، ودليل نظام الجودة (2024)، ووثائق الاعتماد M-108."],
      ["سيناريوهات الاستخدام", "طلبات جاهزة: فحص توصيف مقرر، وخطة قياس النواتج، واتساق المخرجات."],
      ["اختبار المخرجات", "عينات تدريبية بأخطاء مقصودة ومفتاح إجابة لكل منها."],
      ["التحسين", "مطابقة الرد مع مفتاح الإجابة، وتطوير التعليمات باستمرار."],
    ],
    arch: [
      ["in", "الوثيقة والطلب", "ملف Word أو PDF، وطلب يحدد نوع الوثيقة ورمز نموذجها وشكل التقرير."],
      ["env", "Copilot بحساب الجامعة", "الدرع الأخضر: حماية بيانات المؤسسة؛ ويُحفظ الملف المرفوع في OneDrive الجامعي."],
      ["core", "مساعد الجودة", "يقرأ الوثيقة ويطبق محددات نوعها وفق تعليماته."],
      ["kb", "التعليمات ومصادر المعرفة", "محددات الجودة لكل وثيقة، ومفتاح الحالات، وشكل التقرير، وأدلة العمادة."],
      ["out", "تقرير أولي", "جدول المحددات، وملاحظات مرتبة، ونسبة استيفاء استرشادية."],
      ["human", "المراجع ووحدة الجودة", "يتحقق من كل ملاحظة في موضعها، ويستكمل الأدلة، ويقرر."],
    ],
    shots: [
      ["assets/cp-agents.jpg", "١ · افتح Copilot بحساب الجامعة، ثم «الوكلاء» ← «مساعد الجودة – جامعة نجران»."],
      ["assets/cp-home.jpg", "٢ · تظهر طلبات جاهزة؛ أرفق الوثيقة التدريبية واكتب الطلب."],
      ["assets/cp-report.jpg", "٣ · يتعرف المساعد على المقرر، وينبّه إلى أنها نموذج تدريبي ببيانات افتراضية."],
      ["assets/cp-table.jpg", "٤ · جدول المحددات: الحالة، وموضع الملاحظة، والمطلوب للاستكمال."],
      ["assets/cp-errors.jpg", "٥ · الأخطاء الحسابية: 42 ساعة مقابل 45، ومجموع التقييم 90%."],
      ["assets/cp-score.jpg", "٦ · الأولويات ونسبة الاستيفاء التقريبية."],
    ],
    // الأخطاء المقصودة في الوثيقة وما رصده الوكيل فعلًا
    planted: [
      ["الوصف العام للمقرر فارغ", "القسم (أ)"],
      ["«نسخة التوصيف» غير محددة", "الغلاف"],
      ["الناتج 2.2 بلا طريقة تقييم", "القسم (ب)"],
      ["ساعات الموضوعات 42 مقابل 45", "القسم (ج)"],
      ["مجموع نسب التقييم 90%", "القسم (د)"],
      ["رقم جلسة الاعتماد وتاريخها فارغان", "القسم (ز)"],
    ],
    // حالات المحددات التسعة كما في جدول الوكيل
    rows: [
      ["استخدام النموذج المعتمد TP-153", "ok"], ["إعداد التوصيف في ضوء توصيف البرنامج", "partial"], ["استيفاء جميع فقرات التوصيف", "bad"],
      ["دقة المعلومات الواردة", "partial"], ["سلامة الروابط والملفات", "man"], ["المراجعة الداخلية والاعتماد", "bad"],
      ["النشر والإتاحة للمستفيدين", "man"], ["المراجعة الدورية للتوصيف", "partial"], ["استيفاء توصيفات جميع المقررات", "man"],
    ],
    runs: [
      ["توصيف مقرر · علم الفضاء", "TP-153", { ok: 1, partial: 3, bad: 2, man: 3 }, "33%"],
      ["توصيف برنامج · علم الفضاء", "TP-151", { ok: 1, partial: 1, bad: 13, man: 6 }, "7%"],
      ["توصيف مقرر · MIS 211", "TP-153", { ok: 0, partial: 4, bad: 2, man: 5 }, "نحو 35%"],
    ],
    insights: [
      ["6", "أخطاء مقصودة رصدها مع موضع كل منها"],
      ["9", "محددات طُبقت على توصيف المقرر"],
      ["3", "محددات ميّزها لتحقق المراجع بأدلة خارجية"],
    ],
    strengths: [
      ["تقرير موحد", "جدول واحد: المحدد، والحالة، والموضع، والمطلوب للاستكمال."],
      ["دقة في المواضع", "كل ملاحظة مربوطة بالقسم أو الصفحة في الوثيقة."],
      ["حساب دقيق", "رصد فرق الساعات (3 ساعات) ونقص التقييم (10%) بالأرقام."],
      ["وعي بالسياق", "تعرّف على أن الوثيقة نموذج تدريبي، وقيّد حكمه بذلك."],
    ],
    levels: [
      ["عامة", "أدلة ومعايير منشورة، ونماذج فارغة", "أي أداة موثوقة", "ok"],
      ["داخلية", "توصيفات ومحاضر وتقارير بلا بيانات شخصية", "مساعد الجودة بحساب الجامعة", "ok"],
      ["حساسة", "بيانات الطلاب والدرجات والأرقام الجامعية", "لا تُرفع قبل الإخفاء", "bad"],
    ],
    principles: [
      ["دقة المخرجات", "كل ملاحظة تُفتح في موضعها قبل اعتمادها."],
      ["خصوصية البيانات", "حساب الجامعة فقط، مع الدرع الأخضر."],
      ["أمن المعلومات", "لا مواقع خارجية ولا حسابات شخصية."],
      ["التحقق البشري", "الأدلة الخارجية يتحقق منها المراجع."],
      ["حدود الاستخدام", "أداة مساندة للمراجعة الأولية، والنسبة استرشادية."],
      ["مسؤولية القرار", "القرار للمستخدم ولوحدة ضمان الجودة."],
    ],
    road: [
      ["الآن", "التعميم", "نشر الفيديو التعريفي، واعتماد قائمة التحقق قبل الاعتماد وتعميمها."],
      ["قريبًا", "القياس", "قياس زمن المراجعة قبل الاستخدام وبعده، وحصر المستفيدين."],
      ["لاحقًا", "التطوير", "تطوير مستمر لتعليمات الوكيل ومصادر معرفته."],
      ["مستقبلًا", "التوسع", "تغطية تقارير المقررات (TP-154) وخطط التحسين (TP-109)."],
    ],
    recs: [
      ["التعميم", "إتاحة «مساعد الجودة» لجميع الجهات المعنية بإعداد الوثائق."],
      ["الاعتماد", "اعتماد قائمة التحقق قبل الاعتماد وتعميمها رسميًا."],
      ["القياس", "قياس زمن المراجعة في وحدة ضمان الجودة قبل الاستخدام وبعده."],
      ["الاستدامة", "تعيين مالك للوكيل يحدّث مصادر المعرفة مع كل نموذج جديد."],
    ],
    deliverables: [["وكيل «مساعد الجودة»", "في Microsoft Copilot"], ["قائمة التحقق قبل الاعتماد", "المخرج المتوقع للمبادرة"], ["فيديو تعريفي", "7:59 دقائق"]],
    film: [["assets/film-50.jpg", "مسار العمل"], ["assets/film-285.jpg", "الملاحظات الثلاث"], ["assets/film-345.jpg", "التعارض بين وثيقتين"], ["assets/film-457.jpg", "دورة العمل"]],
  };

  const ST = { ok: "مستوفى", partial: "جزئي", bad: "غير مستوفى", man: "يحتاج تحققًا يدويًا" };
  const head = (i, lead) => `<header class="ch-head"><div class="ch-tag"><b>${n2(i + 1)}</b><span>${D.chapters[i][2]}</span></div><h2>${D.chapters[i][1]}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}</header>`;

  function donut(c, id) {
    const tot = c.ok + c.partial + c.bad + c.man, R = 54, L = 2 * Math.PI * R; let off = 0;
    const segs = ["ok", "partial", "bad", "man"].map((k) => { const len = (c[k] / tot) * L; const s = `<circle class="seg ${k}" r="${R}" cx="70" cy="70" stroke-dasharray="${len.toFixed(2)} ${(L - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"/>`; off += len; return c[k] ? s : ""; }).join("");
    return `<div class="donut" ${id ? `id="${id}"` : ""}><svg viewBox="0 0 140 140" aria-hidden="true"><circle class="trk" r="${R}" cx="70" cy="70"/>${segs}</svg><div class="donut-c"><b>${tot}</b><small>محددات</small></div></div>
      <ul class="dl">${["ok", "partial", "bad", "man"].map((k) => `<li><i class="${k}"></i>${ST[k]}<b>${c[k]}</b></li>`).join("")}</ul>`;
  }
  const count = (rows) => rows.reduce((a, r) => ((a[r[1]] = (a[r[1]] || 0) + 1), a), { ok: 0, partial: 0, bad: 0, man: 0 });

  function build(mode) {
    const P = mode === "print", S = [];

    // 02 الرؤية
    S.push(`<section id="vision" class="ch">${head(1, "قبل اعتماد أي برنامج تُراجع وثائقه بندًا بندًا. جرّب أن تكون المراجع:")}
      <div class="hunt-wrap">
        <div class="hunt doc" data-hunt>
          <div class="doc-h"><b>توصيف مقرر · فيزياء النجوم</b><small class="ltr">TP-153</small></div>
          ${D.hunt.map((h) => `<${P ? "div" : "button type=\"button\""} class="hrow${h.hit ? " has" : ""}${P && h.hit ? " found" : ""}" data-k="${h.k}"><span>${h.label}</span><em class="${h.ltr ? "ltr" : ""}${h.val ? "" : " empty"}">${h.val || "—"}</em>${h.hit ? `<i class="why">${h.hit}</i>` : ""}</${P ? "div" : "button"}>`).join("")}
          <p class="tiny">وثيقة تدريبية ببيانات افتراضية</p>
        </div>
        <div class="hunt-side">
          ${P ? `<p class="big-q">في هذا المقتطف وحده خمسة أخطاء.</p>` : `<p class="big-q">انقر على كل بند تراه خطأً.</p><div class="score"><b data-found>0</b><span>/ 5 أخطاء</span></div><button type="button" class="btn ghost" data-reveal>اكشف الإجابة</button><p class="hunt-msg" data-msg></p>`}
          <div class="pains">${D.pains.map((p) => `<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join("")}</div>
        </div>
      </div>
      <div class="goals"><span class="goals-t">أهداف المبادرة</span>${D.goals.map((g, i) => `<div><b>${i + 1}</b>${g}</div>`).join("")}</div>
    </section>`);

    // 03 الوكيل
    S.push(`<section id="meet" class="ch">${head(2, "وكيل داخل Microsoft Copilot يراجع الوثيقة على محددات جودتها المعتمدة، ويعطيك تقريرًا أوليًا.")}
      <div class="shot-pins">
        <figure class="frame"><div class="bar"><i></i><i></i><i></i><span>copilot.cloud.microsoft</span></div><div class="pins-img"><img src="assets/cp-request.jpg" alt="واجهة مساعد الجودة في Copilot مع وثيقة مرفقة">
          ${D.pins.map((p, i) => `<${P ? "span" : "button type=\"button\""} class="pin" style="left:${p[0]}%;top:${p[1]}%" data-pin="${i}" aria-label="${p[2]}">${i + 1}</${P ? "span" : "button"}>`).join("")}</div>
          <figcaption>لقطة حقيقية من واجهة الوكيل</figcaption></figure>
        <div class="pin-list">${D.pins.map((p, i) => `<div class="pin-item${i ? "" : " on"}" data-pin-item="${i}"><b><i>${i + 1}</i>${p[2]}</b><p>${p[3]}</p></div>`).join("")}</div>
      </div>
      <div class="caps">${D.caps.map((c) => `<div class="cap"><b>${c[0]}</b><small>${c[1]}</small></div>`).join("")}</div>
      <div class="aud"><span>لمن؟</span>${D.audience.map((a) => `<b>${a}</b>`).join("")}</div>
    </section>`);

    // 04 البناء
    S.push(`<section id="build" class="ch">${head(3)}
      <div class="scrub" data-scrub>
        <div class="scrub-track">${D.stages.map((s, i) => `<${P ? "div" : "button type=\"button\""} class="scrub-dot${P || !i ? " on" : ""}" data-s="${i}"><b>${n2(i + 1)}</b><span>${s[0]}</span></${P ? "div" : "button"}>`).join("")}<i class="scrub-fill"></i></div>
        ${P ? `<ol class="scrub-list">${D.stages.map((s) => `<li><b>${s[0]}</b> — ${s[1]}</li>`).join("")}</ol>` : `<div class="scrub-panel">${D.stages.map((s, i) => `<div data-sp="${i}"${i ? " hidden" : ""}><small>المرحلة ${n2(i + 1)}</small><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("")}<div class="scrub-nav"><button type="button" data-sprev aria-label="السابق">→</button><button type="button" data-snext aria-label="التالي">←</button></div></div>`}
      </div>
      <h3 class="sub">كيف يعمل؟ ${P ? "" : "<small>مرّر أو انقر على أي مرحلة</small>"}</h3>
      <div class="arch">
        <div class="arch-row">${["in", "env", "core", "out", "human"].map((k, i) => { const n = D.arch.find((a) => a[0] === k); return `${i ? '<span class="arrow"></span>' : ""}<button type="button" class="node n-${k}" data-node="${k}"><small>${n2(i + 1)}</small>${n[1]}</button>`; }).join("")}</div>
        <div class="arch-kb"><span class="kb-link"></span><button type="button" class="node n-kb" data-node="kb">${D.arch.find((a) => a[0] === "kb")[1]}</button></div>
        ${P ? `<dl class="arch-dl">${D.arch.map((a) => `<dt>${a[1]}</dt><dd>${a[2]}</dd>`).join("")}</dl>` : `<div class="arch-detail">${D.arch.map((a) => `<div data-detail="${a[0]}"><b>${a[1]}</b><p>${a[2]}</p></div>`).join("")}</div>`}
      </div>
      <p class="note">${PH("تاريخ نشر الوكيل، ومطابقة قائمة مصادر المعرفة مع إعداداته")}</p>
    </section>`);

    // 05 التجربة
    const real = count(D.rows);
    S.push(`<section id="experience" class="ch">${head(4, "شغّلنا الوكيل على توصيف مقرر تدريبي فيه أخطاء مقصودة. هذه لقطات حقيقية من الجلسة:")}
      <div class="car" data-car>
        <div class="car-track">${D.shots.map((s, i) => `<figure class="slide" data-i="${i}"><div class="frame"><div class="bar"><i></i><i></i><i></i><span>مساعد الجودة – جامعة نجران</span></div><img src="${s[0]}" alt="${s[1]}" loading="lazy"></div><figcaption>${s[1]}</figcaption></figure>`).join("")}</div>
        ${P ? "" : `<div class="car-nav"><button type="button" data-cprev aria-label="السابق">→</button><div class="car-dots">${D.shots.map((_, i) => `<button type="button" data-ci="${i}" aria-label="لقطة ${i + 1}"></button>`).join("")}</div><button type="button" data-cnext aria-label="التالي">←</button></div>`}
      </div>
      <div class="planted">
        <div><h3 class="sub">ماذا رصد المساعد؟</h3>
          <ul class="plist${P ? " shown" : ""}" data-plist>${D.planted.map((p) => `<li class="yes"><i></i>${p[0]}<em>${p[1]}</em></li>`).join("")}</ul>
          ${P ? "" : `<button type="button" class="btn" data-pshow>اكشف ما رصده</button>`}
        </div>
        <div class="tally"><h3 class="sub">حالات المحددات التسعة</h3>${donut(real, "d-real")}</div>
      </div>
    </section>`);

    // 06 الأثر
    S.push(`<section id="impact" class="ch">${head(5)}
      <div class="counters">${D.insights.map((x) => `<div><b data-count="${x[0]}">${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>
      <h3 class="sub">ثلاث عينات تدريبية بأخطاء مقصودة ${P ? "" : "<small>اختر عينة</small>"}</h3>
      <div class="runs" data-runs>
        <div class="run-tabs">${D.runs.map((r, i) => `<${P ? "div" : "button type=\"button\""} class="run-tab${i ? "" : " on"}" data-r="${i}"><b>${r[0]}</b><small class="ltr">${r[1]}</small></${P ? "div" : "button"}>`).join("")}</div>
        ${D.runs.map((r, i) => `<div class="run-view" data-rv="${i}"${!P && i ? " hidden" : ""}>${P ? `<h4>${r[0]}</h4>` : ""}${donut(r[2])}<div class="run-score"><small>نسبة الاستيفاء الاسترشادية</small><b>${r[3]}</b><span>ليست درجة اعتماد</span></div></div>`).join("")}
      </div>
      <div class="watch"><h3 class="sub">نقاط القوة</h3>${D.strengths.map((w) => `<div><b>${w[0]}</b><span>${w[1]}</span></div>`).join("")}</div>
      <div class="kpis"><div><small>مؤشر 1</small><b>الانخفاض في زمن المراجعة</b>${PH("يُقاس بعد التطبيق")}</div><div><small>مؤشر 2</small><b>عدد المستفيدين</b>${PH("مشاهدات الفيديو والمستخدمون")}</div></div>
    </section>`);

    // 07 المسؤولية
    S.push(`<section id="responsible" class="ch">${head(6, "قبل أن ترفع أي ملف: ما نوع البيانات بين يديك؟")}
      <div class="levels" data-levels>
        <div class="lv-btns">${D.levels.map((l, i) => `<${P ? "div" : "button type=\"button\""} class="lv ${l[3]}${i === 1 ? " on" : ""}" data-lv="${i}">${l[0]}</${P ? "div" : "button"}>`).join("")}</div>
        ${D.levels.map((l, i) => `<div class="lv-view ${l[3]}" data-lvv="${i}"${!P && i !== 1 ? " hidden" : ""}><small>${l[0]}: ${l[1]}</small><b>${l[2]}</b></div>`).join("")}
      </div>
      <div class="flips">${D.principles.map((p, i) => `<div class="flip" tabindex="0"><div class="f-in"><div class="f-a"><small>${n2(i + 1)}</small><b>${p[0]}</b></div><div class="f-b">${p[1]}</div></div></div>`).join("")}</div>
      <blockquote class="pull">المساعد يدعم المراجعة… <span>والقرار النهائي للإنسان.</span></blockquote>
    </section>`);

    // 08 المستقبل
    S.push(`<section id="ahead" class="ch">${head(7)}
      <div class="road">${D.road.map((r, i) => `<div class="rd"><span class="rd-dot">${i + 1}</span><small>${r[0]}</small><b>${r[1]}</b><p>${r[2]}</p></div>`).join("")}</div>
      <h3 class="sub">التوصيات</h3>
      <ol class="recs">${D.recs.map((r, i) => `<li><span class="rn">${i + 1}</span><div><b>${r[0]}</b><p>${r[1]}</p></div></li>`).join("")}</ol>
    </section>`);

    // 09 الخاتمة
    S.push(`<section id="closing" class="ch closing">${head(8)}
      <span class="dev-badge">في طور التطوير</span>
      <p class="close-msg">«مساعد الجودة» نموذج أولي في طور التطوير: يعمل بحساب الجامعة، ويُختبر على عينات تدريبية، ويتطور مع كل تجربة نحو مراجعة أسرع ووثائق أدق.</p>
      <div class="video" id="film">${P ? `<div class="v-poster"><img src="assets/film-50.jpg" alt=""><span class="v-play">▶</span></div>` : `<video controls preload="metadata" playsinline poster="assets/film-50.jpg"><source src="assets/film.mp4" type="video/mp4">متصفحك لا يدعم تشغيل الفيديو.</video>`}
        <div class="v-cap"><b>الفيديو التعريفي لمساعد الجودة</b><span>7:59 دقائق${P ? " · متاح في النسخة الرقمية من التقرير" : ""}</span></div></div>
      <div class="deliv">${D.deliverables.map((d) => `<div><b>${d[0]}</b><small>${d[1]}</small></div>`).join("")}</div>
      <div class="sign"><img src="assets/logo.png" alt="جامعة نجران"><div><b>عمادة التطوير والجودة · جامعة نجران</b><span>المبادرة رقم (16): استخدام الذكاء الاصطناعي في التحقق من جودة الوثائق · إشراف د. ميمونة قاسم القثردي</span></div></div>
    </section>`);
    return S.join("");
  }
  window.REPORT = { D, build, PH, ST };
})();
