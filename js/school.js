// ==========================================
// 1. بيانات المراحل والصفوف الدراسية
// ==========================================
const schoolData = {
    primary: {
        name: "المرحلة الابتدائية",
        grades: [
            { id: "p1", name: "الأول الابتدائي", level: 1, stage: "primary_low", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
            { id: "p2", name: "الثاني الابتدائي", level: 2, stage: "primary_low", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
            { id: "p3", name: "الثالث الابتدائي", level: 3, stage: "primary_low", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
            { id: "p4", name: "الرابع الابتدائي", level: 4, stage: "primary_high", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
            { id: "p5", name: "الخامس الابتدائي", level: 5, stage: "primary_high", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
            { id: "p6", name: "السادس الابتدائي", level: 6, stage: "primary_high", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] }
        ]
    },
    prep: {
        name: "المرحلة الإعدادية",
        grades: [
            { id: "m1", name: "الأول الإعدادي", level: 7, stage: "prep", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
            { id: "m2", name: "الثاني الإعدادي", level: 8, stage: "prep", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
            { id: "m3", name: "الثالث الإعدادي", level: 9, stage: "prep", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] }
        ]
    },
    secondary: {
        name: "المرحلة الثانوية",
        grades: [
            { id: "s1", name: "الأول الثانوي", level: 10, stage: "sec", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا", "لغة إنجليزية"] },
            { id: "s2", name: "الثاني الثانوي", level: 11, stage: "sec", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا", "لغة إنجليزية"] },
            { id: "s3", name: "الثالث الثانوي", level: 12, stage: "sec", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا", "لغة إنجليزية"] }
        ]
    }
};

// ==========================================
// 2. بنك الأسئلة المنهجية الأساسي (يرتبط بملف extra_questions.js تلقائياً)
// ==========================================
const curriculumBank = {
    "primary_low_لغة عربية": [
        { q: "جمع كلمة (قلم) هو...", options: ["قلمان", "أقلام", "مقلمة", "قلمون"], answer: 1 },
        { q: "اسم الإشارة المناسب لكلمة (بنت) هو...", options: ["هذا", "هذه", "هؤلاء", "هذان"], answer: 1 },
        { q: "مضاد كلمة (كبير) هو...", options: ["طويل", "صغير", "واسع", "ضخم"], answer: 1 },
        { q: "كلمة (في) تُصنف على أنها...", options: ["اسم", "حرف جر", "فعل", "ضمير"], answer: 1 },
        { q: "الضمير المناسب لجملة (...... تلميذ مجتهد) هو...", options: ["هي", "هو", "نحن", "أنتِ"], answer: 1 }
    ],
    "primary_high_لغة عربية": [
        { q: "علامة رفع المبتدأ والخبر المفردين هي...", options: ["الفتحة", "الضمة", "الكسرة", "الألف"], answer: 1 },
        { q: "كلمة (المهندسون) جمع...", options: ["تكسير", "مذكر سالم", "مؤنث سالم", "مثنى"], answer: 1 },
        { q: "تُعرب الكلمة التي تدل على من قام بالفعل...", options: ["مفعولاً به", "فاعلاً", "مبتدأ", "خبراً"], answer: 1 },
        { q: "علامة نصب المفعول به المفرد هي...", options: ["الضمة", "الفتحة", "الكسرة", "السكون"], answer: 1 },
        { q: "نضع في نهاية السؤال علامة الترقيم...", options: ["النقطة (.)", "علامة الاستفهام (؟)", "الفاصلة (،)", "علامة التعجب (!)"], answer: 1 }
    ],
    "prep_لغة عربية": [
        { q: "الحال المفردة تكون دائماً...", options: ["مرفوعة", "منصوبة", "مجرورة", "مجزومة"], answer: 1 },
        { q: "اسم الآلة من الفعل (فتح) هو...", options: ["فاتح", "مفتاح", "مفتوح", "فتح"], answer: 1 },
        { q: "نكشف في المعجم عن كلمة (الاستقامة) في مادة...", options: ["س ق م", "ق و م", "ق ي م", "م ق م"], answer: 1 },
        { q: "الأفعال الخمسة تُنصب وتُجزم وعلامة نصبها وجزمها...", options: ["الفتحة", "حذف النون", "السكون", "ثبوت النون"], answer: 1 }
    ],
    "sec_لغة عربية": [
        { q: "قولنا (رأيت أسداً يطلق النار على الأعداء) يُعد...", options: ["تشبيهاً مجملاً", "استعارة تصريحية", "استعارة مكنية", "مجازاً مرسلاً"], answer: 1 },
        { q: "تُعرب الكلمة الواقعة بعد (لولا) غالباً...", options: ["فاعلاً", "مبتدأ خبره محذوف", "مفعولاً به", "حالاً"], answer: 1 },
        { q: "المصدر الصريح من الفعل الرباعي (أكرم) هو...", options: ["كرامة", "إكرام", "تكريم", "مكرمة"], answer: 1 }
    ],
    "primary_high_علوم": [
        { q: "العضو المسؤول عن تبادل الغازات في الجهاز التنفسي هو...", options: ["المعدة", "الرئتان", "القلب", "الكبد"], answer: 1 },
        { q: "عملية تحول المادة من الحالة الصلبة إلى السائلة بالتسخين تُسمى...", options: ["التجمد", "الانصهار", "التبخر", "التكثف"], answer: 1 },
        { q: "أقرب الكواكب إلى الشمس في المجموعة الشمسية هو...", options: ["الزهرة", "عطارد", "الأرض", "المريخ"], answer: 1 }
    ],
    "prep_علوم": [
        { q: "وحدة قياس مقاومة الموصل الكهربي في النظام الدولي هي...", options: ["الأمبير", "الأوم", "الفولت", "الكولوم"], answer: 1 },
        { q: "العدسة التي تعمل على تجميع الأشعة الضوئية الساقطة عليها هي العدسة...", options: ["المقعرة", "المحدبة", "المستوية", "الأسطوانية"], answer: 1 },
        { q: "يُفرز هرمون النمو من الغدة...", options: ["الدرقية", "النخامية", "الكظرية", "البنكرياسية"], answer: 1 }
    ],
    "primary_high_دراسات اجتماعية": [
        { q: "يحد مصر من جهة الشمال البحر...", options: ["الأحمر", "المتوسط", "الميت", "الأسود"], answer: 1 },
        { q: "أطول أنهار العالم ويمر في مصر من الجنوب إلى الشمال هو نهر...", options: ["الفرات", "النيل", "دجلة", "الأمازون"], answer: 1 },
        { q: "تُعد محافظة ...... أكبر محافظات مصر من حيث المساحة.", options: ["القاهرة", "الوادي الجديد", "مطروح", "أسوان"], answer: 1 }
    ],
    "prep_دراسات اجتماعية": [
        { q: "أصغر دول الوطن العربي مساحة هي دولة...", options: ["الكويت", "البحرين", "قطر", "لبنان"], answer: 1 },
        { q: "انتصر صلاح الدين الأيوبي على الصليبيين في معركة...", options: ["عين جالوت", "حطين 1187م", "اليرموك", "القادسية"], answer: 1 },
        { q: "قائد ثورة 1919م في مصر هو الزعيم...", options: ["أحمد عرابي", "سعد زغلول", "مصطفى كامل", "محمد فريد"], answer: 1 }
    ],
    "sec_أحياء": [
        { q: "تحدث عملية البناء الضوئي داخل النبات في عضيات تُسمى...", options: ["الميتوكوندريا", "البلاستيدات الخضراء", "الريبوسومات", "الفجوة العصارية"], answer: 1 },
        { q: "الوحدة الوظيفية للإخراج في الكلية هي...", options: ["الحويصلة الهوائية", "النفرون", "الخلية العصبية", "الساركومير"], answer: 1 }
    ],
    "sec_تاريخ": [
        { q: "تم تأميم شركة قناة السويس البحرية في يوليو عام...", options: ["1952م", "1956م", "1954م", "1967م"], answer: 1 },
        { q: "تأسس تنظيم الضباط الأحرار في مصر بقيادة...", options: ["محمد نجيب", "جمال عبد الناصر", "أنور السادات", "سعد زغلول"], answer: 1 }
    ],
    "sec_جغرافيا": [
        { q: "تُعد دولة ...... من أمثلة الدول ذات الشكل المستطيل الطولي من الشمال للجنوب.", options: ["مصر", "تشيلي", "فرنسا", "بلجيكا"], answer: 1 },
        { q: "تُعد دولة ...... من أمثلة الدول الحبيسة في قارة أفريقيا.", options: ["مصر", "إثيوبيا", "المغرب", "الصومال"], answer: 1 }
    ]
};
// ==========================================
// 3. محرك توليد مسائل الرياضيات لجميع الصفوف (1 إلى 12)
// ==========================================
function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeChoices(correctVal, isFloat = false) {
    let set = new Set([correctVal]);
    while (set.size < 4) {
        let offset = isFloat ? (randInt(-5, 5) * 0.5) : randInt(-10, 10);
        if (offset === 0) offset = isFloat ? 1.5 : 3;
        let wrong = isFloat ? Number((correctVal + offset).toFixed(2)) : (correctVal + offset);
        if (wrong >= 0 || correctVal < 0) set.add(wrong);
    }
    let arr = Array.from(set).sort(() => Math.random() - 0.5);
    return { options: arr.map(String), answer: arr.indexOf(correctVal) };
}

window.genMathQuestion = function(level, diff) {
    let mult = diff === 'easy' ? 1 : (diff === 'medium' ? 2 : 3);
    
    // 1. الصفوف الابتدائية الدنيا (1 - 3)
    if (level <= 3) {
        let maxNum = level * 10 * mult;
        let a = randInt(2, maxNum), b = randInt(2, maxNum);
        if (Math.random() > 0.5) {
            let ans = a + b;
            let c = makeChoices(ans);
            return { q: `أوجد ناتج الجمع: ${a} + ${b} = ......`, options: c.options, answer: c.answer };
        } else {
            if (a < b) [a, b] = [b, a];
            let ans = a - b;
            let c = makeChoices(ans);
            return { q: `أوجد ناتج الطرح: ${a} - ${b} = ......`, options: c.options, answer: c.answer };
        }
    }
    
    // 2. الصفوف الابتدائية العليا (4 - 6)
    if (level <= 6) {
        let type = randInt(1, 3);
        if (type === 1) {
            let a = randInt(4, 12 * mult), b = randInt(3, 12);
            let ans = a * b;
            let c = makeChoices(ans);
            return { q: `أوجد حاصل الضرب: ${a} × ${b} = ......`, options: c.options, answer: c.answer };
        } else if (type === 2) {
            let b = randInt(3, 12), ans = randInt(4, 15 * mult);
            let a = b * ans;
            let c = makeChoices(ans);
            return { q: `أوجد خارج القسمة: ${a} ÷ ${b} = ......`, options: c.options, answer: c.answer };
        } else {
            let side = randInt(4, 15 * mult);
            let ans = side * 4;
            let c = makeChoices(ans);
            return { q: `مربع طول ضلعه ${side} سم، فإن محيطه يساوي ...... سم.`, options: c.options, answer: c.answer };
        }
    }

    // 3. المرحلة الإعدادية (7 - 9)
    if (level <= 9) {
        let type = randInt(1, 3);
        if (type === 1) {
            let x = randInt(2, 12 * mult);
            let a = randInt(2, 6), b = randInt(1, 20);
            let res = a * x + b;
            let c = makeChoices(x);
            return { q: `إذا كان ${a}س + ${b} = ${res} ، فإن قيمة س = ......`, options: c.options, answer: c.answer };
        } else if (type === 2) {
            let r = randInt(2, 10 * mult);
            let ans = 2 * r;
            let c = makeChoices(ans);
            return { q: `دائرة طول نصف قطرها ${r} سم، فإن طول قطرها يساوي ...... سم.`, options: c.options, answer: c.answer };
        } else {
            let base = randInt(2, 6), exp = randInt(2, 3);
            let ans = Math.pow(base, exp);
            let c = makeChoices(ans);
            return { q: `أوجد قيمة: ${base} أس ${exp} (${base}^${exp}) = ......`, options: c.options, answer: c.answer };
        }
    }

    // 4. المرحلة الثانوية (10 - 12)
    let type = randInt(1, 3);
    if (type === 1) {
        let a = randInt(2, 9 * mult), n = randInt(2, 4);
        let ans = a * n;
        let c = makeChoices(ans);
        return { q: `مشتقة الدالة د(س) = ${a}س^${n} عند س = 1 تساوي ......`, options: c.options, answer: c.answer };
    } else if (type === 2) {
        let x = randInt(3, 15 * mult);
        let ans = x * x - 1;
        let c = makeChoices(ans);
        return { q: `إذا كانت د(س) = س² - 1 ، فإن د(${x}) = ......`, options: c.options, answer: c.answer };
    } else {
        let angles = [
            { q: "قيمة جا 30° (sin 30°) تساوي...", options: ["1", "0.5 (نصف)", "0", "0.866"], answer: 1 },
            { q: "قيمة جتا 60° (cos 60°) تساوي...", options: ["1", "0.5 (نصف)", "0", "0.707"], answer: 1 },
            { q: "قيمة ظا 45° (tan 45°) تساوي...", options: ["0", "1", "0.5", "غير معرف"], answer: 1 }
        ];
        return angles[randInt(0, angles.length - 1)];
    }
};
// ==========================================
// 4. محركات توليد الفيزياء والكيمياء والإنجليزية (متفرعة لكل صف)
// ==========================================

window.genPhysicsQuestion = function(level, diff) {
    let mult = diff === 'easy' ? 1 : (diff === 'medium' ? 2 : 3);
    
    // أولى ثانوي (level 10): السرعة والعجلة والقوة
    if (level === 10) {
        if (Math.random() > 0.5) {
            let v = randInt(5, 20 * mult), t = randInt(2, 10);
            let d = v * t;
            let c = makeChoices(v);
            return { q: `جسم يقطع مسافة ${d} متر في زمن قدره ${t} ثانية، فإن سرعته المتوسطة تساوي ...... م/ث.`, options: c.options, answer: c.answer };
        } else {
            let m = randInt(2, 15 * mult), a = randInt(2, 8);
            let f = m * a;
            let c = makeChoices(f);
            return { q: `أثرت قوة محصلة على جسم كتلته ${m} كجم فأكسبته عجلة مقدارها ${a} م/ث²، فإن مقدار القوة يساوي ...... نيوتن.`, options: c.options, answer: c.answer };
        }
    }
    
    // تانية ثانوي (level 11): التردد والزمن الدوري والضغط
    if (level === 11) {
        if (Math.random() > 0.5) {
            let n = randInt(20, 100 * mult), t = randInt(2, 10);
            let f = Number((n / t).toFixed(2));
            let c = makeChoices(f, true);
            return { q: `جسم مهتز يصنع ${n} اهتزازة كاملة في زمن قدره ${t} ثانية، فإن تردده يساوي ...... هرتز.`, options: c.options, answer: c.answer };
        } else {
            let f = randInt(10, 50 * mult), a = randInt(2, 5);
            let p = f / a;
            let c = makeChoices(p);
            return { q: `قوة مقدارها ${f} نيوتن تؤثر عمودياً على سطح مساحته ${a} م²، فإن الضغط يساوي ...... باسكال.`, options: c.options, answer: c.answer };
        }
    }

    // تالتة ثانوي (level 12): قانون أوم والقدرة والمقاومات
    if (Math.random() > 0.5) {
        let i = randInt(2, 10 * mult), r = randInt(3, 15);
        let v = i * r;
        let c = makeChoices(v);
        return { q: `مقاومة أومية مقدارها ${r} أوم يمر بها تيار كهربائي شدته ${i} أمبير، فإن فرق الجهد بين طرفيها يساوي ...... فولت.`, options: c.options, answer: c.answer };
    } else {
        let r1 = randInt(4, 12 * mult);
        let rEq = r1 / 2;
        let c = makeChoices(rEq, true);
        return { q: `مقاومتان متماثلتان قيمة كل منهما ${r1} أوم متصلتان معاً على التوازي، فإن المقاومة المكافئة لهما تساوي ...... أوم.`, options: c.options, answer: c.answer };
    }
};

window.genChemistryQuestion = function(level, diff) {
    let mult = diff === 'easy' ? 1 : (diff === 'medium' ? 2 : 3);
    
    // حسابات المول والكتلة المولية والتركيز (مناسبة للمرحلة الثانوية)
    if (Math.random() > 0.5) {
        let moles = randInt(2, 6 * mult);
        let mass = moles * 40; // NaOH = 40 g/mol
        let c = makeChoices(mass);
        return { q: `احسب كتلة ${moles} مول من هيدروكسيد الصوديوم (NaOH) علماً بأن الكتلة المولية له = 40 جم/مول:`, options: c.options, answer: c.answer };
    } else {
        let moles = randInt(2, 8 * mult), vol = randInt(1, 4);
        let molarity = Number((moles / vol).toFixed(2));
        let c = makeChoices(molarity, true);
        return { q: `محلول حجمه ${vol} لتر يحتوي على ${moles} مول من المادة المذابة، فإن تركيزه المولاري يساوي ...... مولار.`, options: c.options, answer: c.answer };
    }
};

window.genEnglishQuestion = function(stage) {
    const grammarPool = {
        primary_low: [
            { q: "Choose: She ...... a good girl.", ans: "is", w: ["am", "are", "were"] },
            { q: "Choose: I ...... two brothers.", ans: "have", w: ["has", "is", "am"] },
            { q: "Choose: They ...... playing football now.", ans: "are", w: ["is", "am", "was"] }
        ],
        primary_high: [
            { q: "Choose: He ...... to the zoo yesterday.", ans: "went", w: ["go", "goes", "going"] },
            { q: "Choose: An elephant is ...... than a lion.", ans: "bigger", w: ["big", "biggest", "more big"] },
            { q: "Choose: You ...... wash your hands before eating.", ans: "should", w: ["shouldn't", "mustn't", "can't"] }
        ],
        prep: [
            { q: "Choose: If it rains tomorrow, we ...... stay at home.", ans: "will", w: ["would", "had", "were"] },
            { q: "Choose: English ...... in many countries around the world.", ans: "is spoken", w: ["speaks", "spoke", "speaking"] },
            { q: "Choose: I have lived in Cairo ...... ten years.", ans: "for", w: ["since", "ago", "yet"] }
        ],
        sec: [
            { q: "Choose: No sooner ...... the station than the train left.", ans: "had we reached", w: ["we had reached", "we reached", "did we reach"] },
            { q: "Choose: I wish I ...... more carefully during yesterday's test.", ans: "had answered", w: ["answered", "answer", "would answer"] },
            { q: "Choose: The manager insisted that the report ...... on time.", ans: "be written", w: ["is written", "writing", "wrote"] }
        ]
    };

    const list = grammarPool[stage] || grammarPool.primary_low;
    const item = list[randInt(0, list.length - 1)];
    const allOpts = [item.ans, ...item.w].sort(() => Math.random() - 0.5);
    return { q: item.q, options: allOpts, answer: allOpts.indexOf(item.ans) };
};
// ==========================================
// 5. متغيرات اللعبة وواجهة اختيار المرحلة والصف والمادة
// ==========================================
let selectedStageKey = null;
let selectedGradeObj = null;
let selectedSubject = null;
let selectedDifficulty = 'easy';
let currentSchoolQuestions = [];
let schoolQIndex = 0;
let schoolScore = 0;
let isSchoolLocked = false;


function openSchoolGame() {
    if (typeof goToScreen === 'function') goToScreen('school-screen');
    renderStageSelection();
}

// ربط الدالة بالاسم الذي يستدعيه ملف main.js عند فتح الشاشة
function initSchoolGame() {
    renderStageSelection();
}


function renderStageSelection() {
    const container = document.getElementById('school-content');
    if (!container) return;

    container.innerHTML = `
        <div class="school-header">
            <h2>اختر المرحلة الدراسية 🎓</h2>
            <p>اختبارات تفاعلية متدرجة الصعوبة وفقاً للمنهج الدراسي</p>
        </div>
        <div class="school-grid">
            <button class="school-card-btn" onclick="selectSchoolStage('primary')">
                <span class="s-icon">🎒</span>
                <span class="s-title">المرحلة الابتدائية</span>
                <span class="s-sub">من الصف الأول إلى السادس الابتدائي</span>
            </button>
            <button class="school-card-btn" onclick="selectSchoolStage('prep')">
                <span class="s-icon">📘</span>
                <span class="s-title">المرحلة الإعدادية</span>
                <span class="s-sub">الأول والثاني والثالث الإعدادي</span>
            </button>
            <button class="school-card-btn" onclick="selectSchoolStage('secondary')">
                <span class="s-icon">🏛️</span>
                <span class="s-title">المرحلة الثانوية</span>
                <span class="s-sub">الأول والثاني والثالث الثانوي</span>
            </button>
        </div>
    `;
}

function selectSchoolStage(stageKey) {
    selectedStageKey = stageKey;
    const stage = schoolData[stageKey];
    const container = document.getElementById('school-content');

    let gradesHtml = stage.grades.map((g, idx) => `
        <button class="school-card-btn" onclick="selectSchoolGrade('${stageKey}', ${idx})">
            <span class="s-icon">🏫</span>
            <span class="s-title">الصف ${g.name}</span>
            <span class="s-sub">${g.subjects.length} مواد دراسية</span>
        </button>
    `).join('');

    container.innerHTML = `
        <div class="school-header">
            <button class="back-mini-btn" onclick="renderStageSelection()">⬅ تغيير المرحلة</button>
            <h2>${stage.name}</h2>
            <p>اختر الصف الدراسي لبدء التحدي</p>
        </div>
        <div class="school-grid">${gradesHtml}</div>
    `;
}

function selectSchoolGrade(stageKey, gradeIdx) {
    selectedGradeObj = schoolData[stageKey].grades[gradeIdx];
    const container = document.getElementById('school-content');

    const subjectIcons = {
        "لغة عربية": "📖", "رياضيات": "📐", "علوم": "🔬",
        "دراسات اجتماعية": "🌍", "لغة إنجليزية": "🔤",
        "فيزياء": "⚡", "كيمياء": "🧪", "أحياء": "🧬",
        "تاريخ": "📜", "جغرافيا": "🗺️"
    };

    let subjectsHtml = selectedGradeObj.subjects.map(sub => `
        <button class="school-card-btn" onclick="selectSchoolSubject('${sub}')">
            <span class="s-icon">${subjectIcons[sub] || '📚'}</span>
            <span class="s-title">${sub}</span>
        </button>
    `).join('');

    container.innerHTML = `
        <div class="school-header">
            <button class="back-mini-btn" onclick="selectSchoolStage('${stageKey}')">⬅ تغيير الصف</button>
            <h2>الصف ${selectedGradeObj.name}</h2>
            <p>اختر المادة الدراسية</p>
        </div>
        <div class="school-grid">${subjectsHtml}</div>
    `;
}

function selectSchoolSubject(subject) {
    selectedSubject = subject;
    const container = document.getElementById('school-content');

    container.innerHTML = `
        <div class="school-header">
            <button class="back-mini-btn" onclick="selectSchoolGrade('${selectedStageKey}', ${schoolData[selectedStageKey].grades.indexOf(selectedGradeObj)})">⬅ تغيير المادة</button>
            <h2>مادة ${selectedSubject} - الصف ${selectedGradeObj.name}</h2>
            <p>اختر مستوى صعوبة الاختبار</p>
        </div>
        <div class="school-grid">
            <button class="school-card-btn diff-easy" onclick="startSchoolQuiz('easy')">
                <span class="s-icon">🌱</span>
                <span class="s-title">مستوى سهل</span>
                <span class="s-sub">أسئلة مباشرة لتثبيت المعلومات</span>
            </button>
            <button class="school-card-btn diff-med" onclick="startSchoolQuiz('medium')">
                <span class="s-icon">🔥</span>
                <span class="s-title">مستوى متوسط</span>
                <span class="s-sub">أسئلة تتطلب تركيزاً وفهماً</span>
            </button>
            <button class="school-card-btn diff-hard" onclick="startSchoolQuiz('hard')">
                <span class="s-icon">👑</span>
                <span class="s-title">مستوى المتفوقين</span>
                <span class="s-sub">تحدي العباقرة والأوائل</span>
            </button>
        </div>
    `;
}
// ==========================================
// 6. بدء الاختبار الذكي وعرض الأسئلة والنتيجة النهائية
// ==========================================
function startSchoolQuiz(diff) {
    selectedDifficulty = diff;
    currentSchoolQuestions = [];

    const gradeId = selectedGradeObj.id; // مثل p1, p4, m1, m3, s1, s2, s3
    const stageId = selectedGradeObj.stage; // مثل primary_low, primary_high, prep, sec
    
    // 1. جلب الأسئلة المخصصة لهذا الصف تحديداً (إن وجدت)
    let gradePool = curriculumBank[`${gradeId}_${selectedSubject}`] || [];
    
    // 2. جلب أسئلة المرحلة العامة كاحتياطي (ما عدا أولى وتانية ثانوي حتى لا تظهر لهما أسئلة تالتة)
    let stagePool = [];
    if (gradeId !== 's1' && gradeId !== 's2') {
        stagePool = curriculumBank[`${stageId}_${selectedSubject}`] || [];
    }

    // دمج الأسئلة المتاحة لهذا الصف
    let pool = gradePool.length > 0 ? [...gradePool, ...stagePool] : stagePool;

    if (selectedSubject === "رياضيات") {
        for (let i = 0; i < 5; i++) currentSchoolQuestions.push(genMathQuestion(selectedGradeObj.level, diff));
       } else if (selectedSubject === "فيزياء") {
        let usedPh = new Set();
        // إضافة 3 أسئلة نظرية من بنك الأسئلة (إن وجدت)
        let theoryQuestions = pool.sort(() => Math.random() - 0.5).slice(0, 3);
        theoryQuestions.forEach(q => {
            usedPh.add(q.q);
            currentSchoolQuestions.push(q);
        });
        // إكمال باقي الـ 5 أسئلة بمسائل حسابية مولدة تلقائياً
        while (currentSchoolQuestions.length < 5) {
            let q = genPhysicsQuestion(selectedGradeObj.level, diff, gradeId);
            if (!usedPh.has(q.q)) {
                usedPh.add(q.q);
                currentSchoolQuestions.push(q);
            }
        }
        currentSchoolQuestions.sort(() => Math.random() - 0.5);

    } else if (selectedSubject === "كيمياء") {
        let usedCh = new Set();
        while (currentSchoolQuestions.length < 5) {
            let q = genChemistryQuestion(selectedGradeObj.level, diff, gradeId);
            if (!usedCh.has(q.q)) {
                usedCh.add(q.q);
                currentSchoolQuestions.push(q);
            }
        }
    } else if (selectedSubject === "لغة إنجليزية") {
        let usedEn = new Set();
        while (currentSchoolQuestions.length < 5) {
            let q = genEnglishQuestion(stageId, gradeId);
            if (!usedEn.has(q.q)) {
                usedEn.add(q.q);
                currentSchoolQuestions.push(q);
            }
        }
            } else if (selectedSubject === "لغة إنجليزية") {
        let usedEn = new Set();
        let bankQuestions = pool.sort(() => Math.random() - 0.5).slice(0, 3);
        bankQuestions.forEach(q => {
            usedEn.add(q.q);
            currentSchoolQuestions.push(q);
        });
        while (currentSchoolQuestions.length < 5) {
            let q = genEnglishQuestion(stageId, gradeId);
            if (!usedEn.has(q.q)) {
                usedEn.add(q.q);
                currentSchoolQuestions.push(q);
            }
        }
        currentSchoolQuestions.sort(() => Math.random() - 0.5);

    } else {
        let usedKey = 's_used_v6_' + gradeId + '_' + selectedSubject;
        let used = JSON.parse(localStorage.getItem(usedKey) || '[]');
        let available = pool.filter(item => !used.includes(item.q));
        if (available.length < 5) {
            used = [];
            available = [...pool];
        }
        currentSchoolQuestions = available.sort(() => Math.random() - 0.5).slice(0, 5);
        currentSchoolQuestions.forEach(item => used.push(item.q));
        localStorage.setItem(usedKey, JSON.stringify(used));
    }

    schoolQIndex = 0;
    schoolScore = 0;
    isSchoolLocked = false;
    renderSchoolQuestion();
}

function renderSchoolQuestion() {
    const container = document.getElementById('school-content');
    const qObj = currentSchoolQuestions[schoolQIndex];
    const total = currentSchoolQuestions.length;

    if (!qObj) {
        container.innerHTML = `<p style="text-align:center;">عذراً، لا توجد أسئلة متاحة حالياً لهذه المادة.</p>`;
        return;
    }

    let optionsHtml = qObj.options.map((opt, idx) => `
        <button class="school-opt-btn" id="s-opt-${idx}" onclick="checkSchoolAnswer(${idx})">
            <span class="opt-letter">${['أ', 'ب', 'ج', 'د'][idx]}</span>
            <span class="opt-text">${opt}</span>
        </button>
    `).join('');

    container.innerHTML = `
        <div class="school-quiz-top">
            <button class="back-mini-btn" onclick="selectSchoolSubject('${selectedSubject}')">✖ إنهاء</button>
            <span class="q-badge">سؤال ${schoolQIndex + 1} من ${total}</span>
            <span class="score-badge">النقاط: ${schoolScore}</span>
        </div>
        <div class="school-q-box">
            <h3>${qObj.q}</h3>
        </div>
        <div class="school-options-grid">
            ${optionsHtml}
        </div>
    `;
}

function checkSchoolAnswer(chosenIdx) {
    if (isSchoolLocked) return;
    isSchoolLocked = true;

    const qObj = currentSchoolQuestions[schoolQIndex];
    const correctIdx = qObj.answer;
    const chosenBtn = document.getElementById(`s-opt-${chosenIdx}`);
    const correctBtn = document.getElementById(`s-opt-${correctIdx}`);

    if (chosenIdx === correctIdx) {
        chosenBtn.classList.add('correct');
        let pts = selectedDifficulty === 'easy' ? 10 : (selectedDifficulty === 'medium' ? 20 : 30);
        schoolScore += pts;
        if (typeof playSound === 'function') playSound('correct');
    } else {
        chosenBtn.classList.add('wrong');
        if (correctBtn) correctBtn.classList.add('correct');
        if (typeof playSound === 'function') playSound('wrong');
    }

    setTimeout(() => {
        schoolQIndex++;
        if (schoolQIndex < currentSchoolQuestions.length) {
            isSchoolLocked = false;
            renderSchoolQuestion();
        } else {
            renderSchoolResult();
        }
    }, 1200);
}

function renderSchoolResult() {
    const container = document.getElementById('school-content');
    const maxScore = currentSchoolQuestions.length * (selectedDifficulty === 'easy' ? 10 : (selectedDifficulty === 'medium' ? 20 : 30));
    const percent = Math.round((schoolScore / maxScore) * 100);

    let msg = percent >= 80 ? "ممتاز يا بطل! أداء عبقري 🏆" : (percent >= 50 ? "أحسنت! نتيجة جيدة جداً 👏" : "تحتاج إلى مزيد من المراجعة، حاول مرة أخرى 💪");

    if (typeof addGlobalPoints === 'function') {
        addGlobalPoints(schoolScore);
    }

    container.innerHTML = `
        <div class="school-result-card">
            <div class="res-trophy">${percent >= 80 ? '🏆' : (percent >= 50 ? '🥈' : '📚')}</div>
            <h2>انتهى الاختبار!</h2>
            <p class="res-msg">${msg}</p>
            <div class="res-stats">
                <div class="stat-item"><span>النتيجة</span><strong>${schoolScore} / ${maxScore}</strong></div>
                <div class="stat-item"><span>النسبة</span><strong>${percent}%</strong></div>
            </div>
            <div class="res-actions">
                <button class="primary-btn" onclick="startSchoolQuiz('${selectedDifficulty}')">🔄 اختبار جديد في نفس المادة</button>
                <button class="secondary-btn" onclick="selectSchoolGrade('${selectedStageKey}', ${schoolData[selectedStageKey].grades.indexOf(selectedGradeObj)})">📚 اختيار مادة أخرى</button>
            </div>
        </div>
    `;
}
