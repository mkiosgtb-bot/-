const schoolGrades = {
    "المرحلة الابتدائية": [
        { id: "p1", level: 1, stage: "primary_low", name: "الصف الأول الابتدائي", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
        { id: "p2", level: 2, stage: "primary_low", name: "الصف الثاني الابتدائي", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
        { id: "p3", level: 3, stage: "primary_low", name: "الصف الثالث الابتدائي", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
        { id: "p4", level: 4, stage: "primary_high", name: "الصف الرابع الابتدائي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
        { id: "p5", level: 5, stage: "primary_high", name: "الصف الخامس الابتدائي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
        { id: "p6", level: 6, stage: "primary_high", name: "الصف السادس الابتدائي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] }
    ],
    "المرحلة الإعدادية": [
        { id: "m1", level: 7, stage: "prep", name: "الصف الأول الإعدادي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
        { id: "m2", level: 8, stage: "prep", name: "الصف الثاني الإعدادي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
        { id: "m3", level: 9, stage: "prep", name: "الصف الثالث الإعدادي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] }
    ],
    "المرحلة الثانوية": [
        { id: "s1", level: 10, stage: "sec", name: "الصف الأول الثانوي", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا", "لغة إنجليزية"] },
        { id: "s2", level: 11, stage: "sec", name: "الصف الثاني الثانوي", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا", "لغة إنجليزية"] },
        { id: "s3", level: 12, stage: "sec", name: "الصف الثالث الثانوي", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا", "لغة إنجليزية"] }
    ]
};

function makeOptions(correctVal, wrongArr) {
    let set = new Set([String(correctVal)]);
    for (let w of wrongArr) {
        if (String(w) !== String(correctVal)) set.add(String(w));
        if (set.size === 4) break;
    }
    while (set.size < 4) {
        set.add(String(Number(correctVal) + Math.floor(Math.random() * 20) + 1));
    }
    let arr = Array.from(set).sort(() => Math.random() - 0.5);
    return { options: arr, answer: arr.indexOf(String(correctVal)) };
}

// 1. مولد ملايين مسائل الرياضيات
function genMathQuestion(level, diff) {
    const m = diff === 'سهل' ? 1 : (diff === 'متوسط' ? 2 : 4);
    const r = Math.floor(Math.random() * 4);
    if (level <= 3) {
        const a = (Math.floor(Math.random() * 15 * level) + 2) * m;
        const b = (Math.floor(Math.random() * 10 * level) + 1) * m;
        if (level === 3 && r === 0) {
            const x = Math.floor(Math.random() * 9 * m) + 2;
            const y = Math.floor(Math.random() * 9) + 2;
            const ans = x * y;
            return { q: `أوجد حاصل ضرب: ${x} × ${y} = ......`, ...makeOptions(ans, [ans + x, ans - y, ans + 3, x + y]) };
        }
        const ans = r % 2 === 0 ? a + b : Math.max(a, b) - Math.min(a, b);
        const q = r % 2 === 0 ? `أوجد ناتج الجمع: ${a} + ${b} = ......` : `أوجد ناتج الطرح: ${Math.max(a, b)} - ${Math.min(a, b)} = ......`;
        return { q, ...makeOptions(ans, [ans + 2, ans - 1, ans + 10, ans + 5]) };
    } else if (level <= 6) {
        const w = (Math.floor(Math.random() * 15) + 4) * m;
        const h = (Math.floor(Math.random() * 12) + 3);
        if (r === 0) {
            const ans = w * h;
            return { q: `مستطيل طوله ${w} سم وعرضه ${h} سم، فإن مساحته = ...... سم²`, ...makeOptions(ans, [2 * (w + h), ans + w, ans - h, ans + 10]) };
        } else if (r === 1) {
            const ans = 2 * (w + h);
            return { q: `مستطيل طوله ${w} سم وعرضه ${h} سم، فإن محيطه = ...... سم`, ...makeOptions(ans, [w + h, w * h, ans + 4, ans - 2]) };
        } else {
            const ans = w * h;
            return { q: `أوجد خارج قسمة: ${ans} ÷ ${h} = ......`, ...makeOptions(w, [w + 2, w - 1, h, w + 5]) };
        }
    } else if (level <= 9) {
        const x = (Math.floor(Math.random() * 12) + 2) * (diff === 'صعب' ? -1 : 1);
        const a = Math.floor(Math.random() * 6) + 2;
        const b = Math.floor(Math.random() * 20) + 1;
        const c = a * x + b;
        return { q: `أوجد مجموعة حل المعادلة: ${a}س + ${b} = ${c}`, ...makeOptions(x, [x + 1, -x, x - 2, x + 4]) };
    } else {
        const n = Math.floor(Math.random() * 7) + 2;
        const c = (Math.floor(Math.random() * 9) + 2) * m;
        const ans = `${c * n}س^${n - 1}`;
        return { q: `المشتقة الأولى للدالة د(س) = ${c}س^${n} بالنسبة إلى س هي:`, ...makeOptions(ans, [`${c}س^${n - 1}`, `${c * n}س^${n}`, `${c + n}س^${n - 1}`, `${c * n}`]) };
    }
}

// 2. مولد ملايين مسائل الفيزياء
function genPhysicsQuestion(level, diff) {
    const m = diff === 'سهل' ? 1 : (diff === 'متوسط' ? 2 : 3);
    const r = Math.floor(Math.random() * 4);
    if (level === 10) {
        const mass = (Math.floor(Math.random() * 15) + 2) * m;
        const acc = Math.floor(Math.random() * 10) + 2;
        const f = mass * acc;
        return { q: `أثرت قوة محصلة على جسم كتلته ${mass} كجم فأكسبته عجلة ${acc} م/ث²، فإن القوة تساوي ...... نيوتن.`, ...makeOptions(f, [f + 10, mass + acc, f * 2, Math.abs(f - 5)]) };
    } else if (level === 11) {
        const freq = (Math.floor(Math.random() * 20) + 5) * m;
        const wave = Math.floor(Math.random() * 6) + 2;
        const speed = freq * wave;
        return { q: `موجة ترددها ${freq} هرتز وطولها الموجي ${wave} متر، فتكون سرعة انتشارها ...... م/ث.`, ...makeOptions(speed, [freq + wave, speed + 10, freq / wave, speed * 2]) };
    } else {
        if (r <= 1) {
            const I = (Math.floor(Math.random() * 8) + 2) * m;
            const R = Math.floor(Math.random() * 12) + 3;
            const V = I * R;
            return { q: `موصل مقاومته ${R} أوم يمر به تيار شدته ${I} أمبير، فإن فرق الجهد بين طرفيه = ...... فولت.`, ...makeOptions(V, [V + 5, I + R, V * 2, Math.abs(V - 4)]) };
        } else {
            const R1 = (Math.floor(Math.random() * 6) + 2) * m;
            const req = R1 / 2;
            return { q: `مقاومتان متساويتان قيمة كل منهما ${R1} أوم متصلتان معاً على التوازي، فإن المقاومة المكافئة = ...... أوم.`, ...makeOptions(req, [R1 * 2, R1, req + 2, R1 + 4]) };
        }
    }
}

// 3. مولد ملايين مسائل الكيمياء
function genChemistryQuestion(level, diff) {
    const m = diff === 'سهل' ? 1 : (diff === 'متوسط' ? 2 : 3);
    const elements = [
        { name: "الكربون (C = 12)", mass: 12 },
        { name: "الأكسجين (O = 16)", mass: 16 },
        { name: "الصوديوم (Na = 23)", mass: 23 },
        { name: "المغنيسيوم (Mg = 24)", mass: 24 },
        { name: "الكبريت (S = 32)", mass: 32 },
        { name: "الكالسيوم (Ca = 40)", mass: 40 },
        { name: "الحديد (Fe = 56)", mass: 56 }
    ];
    const el = elements[Math.floor(Math.random() * elements.length)];
    const moles = (Math.floor(Math.random() * 5) + 2) * m;
    const totalMass = el.mass * moles;
    return { q: `احسب كتلة ${moles} مول من ذرات ${el.name} بالجرام:`, ...makeOptions(totalMass, [totalMass + el.mass, totalMass - 4, el.mass + moles, totalMass * 2]) };
}
const curriculumBank = {
    "primary_low_لغة عربية": [
        { q: "اسم الإشارة المناسب لكلمة (معلمة) هو...", options: ["هذا", "هذه", "هؤلاء", "ذلك"], answer: 1 },
        { q: "كلمة (عصافير) مفردها...", options: ["عصفور", "عصفورة", "عصفوران", "معصفر"], answer: 0 },
        { q: "الحرف الذي يلي حرف (الشين) في الترتيب الهجائي هو...", options: ["السين", "الصاد", "الضاد", "الطاء"], answer: 1 },
        { q: "كلمة (كتاب) بها مد بـ...", options: ["الياء", "الواو", "الألف", "لا يوجد مد"], answer: 2 },
        { q: "الضمير المناسب لجملة (...... تلاميذ مجتهدون) هو...", options: ["أنا", "نحن", "هو", "هي"], answer: 1 },
        { q: "مضاد كلمة (كبير) هو...", options: ["ضخم", "طويل", "صغير", "واسع"], answer: 2 },
        { q: "نوع الكلمة (يلعب) هو...", options: ["اسم", "فعل", "حرف", "ضمير"], answer: 1 }
    ],
    "primary_high_لغة عربية": [
        { q: "تُعرب الكلمة التي تقع بعد حرف الجر...", options: ["فاعلاً مرفوعاً", "اسماً مجروراً", "مفعولاً به", "مبتدأ"], answer: 1 },
        { q: "جمع كلمة (مكتبة) هو...", options: ["مكاتب", "مكتبات", "كتب", "كاتبون"], answer: 1 },
        { q: "الجملة الاسمية تتكون من ركنين أساسيين هما...", options: ["فعل وفاعل", "مبتدأ وخبر", "جار ومجرور", "صفة وموصوف"], answer: 1 },
        { q: "علامة رفع الفاعل المفرد هي...", options: ["الفتحة", "الكسرة", "الضمة", "السكون"], answer: 2 },
        { q: "كلمة (المهندسون) جمع...", options: ["تكسير", "مؤنث سالم", "مذكر سالم", "مثنى"], answer: 2 }
    ],
    "prep_لغة عربية": [
        { q: "من الأسماء الخمسة وتُرفع بالواو...", options: ["أبوك", "أبيك", "أباك", "أبوان"], answer: 0 },
        { q: "الفعل (ينتصرون) فعل مضارع مرفوع وعلامة رفعه...", options: ["الضمة الظاهرة", "ثبوت النون", "الواو", "الألف"], answer: 1 },
        { q: "نكشف في المعجم عن كلمة (استخراج) في مادة...", options: ["س خ ر", "خ ر ج", "ت خ ر", "ج ر خ"], answer: 1 },
        { q: "اسم الفاعل من الفعل (كتب) هو...", options: ["مكتوب", "كاتب", "كتابة", "مكتب"], answer: 1 }
    ],
    "sec_لغة عربية": [
        { q: "المحسن البديعي بين (الليل والنهار) يُسمى...", options: ["جناساً", "طباقاً", "سجعاً", "تورية"], answer: 1 },
        { q: "قولنا (الجندي أسد في المعركة) يُعد...", options: ["تشبيهاً بليغاً", "استعارة مكنية", "كناية", "مجازاً مرسلاً"], answer: 0 },
        { q: "الفعل (عسى) من أفعال...", options: ["الشروع", "المقاربة", "الرجاء", "اليقين"], answer: 2 },
        { q: "تُرفع الأفعال الخمسة بـ...", options: ["الضمة المقدرة", "ثبوت النون", "حذف النون", "الواو"], answer: 1 }
    ],
    "primary_high_علوم": [
        { q: "العضو المسؤول عن ضخ الدم إلى جميع أجزاء الجسم هو...", options: ["الرئتان", "القلب", "المعدة", "الكبد"], answer: 1 },
        { q: "تتحول المادة من الحالة السائلة إلى الحالة الغازية بعملية...", options: ["التجمد", "الانصهار", "التبخر", "التكثف"], answer: 2 },
        { q: "تستخدم النباتات غاز ...... في عملية البناء الضوئي.", options: ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيدروجين"], answer: 2 },
        { q: "القوة التي تجذب الأجسام نحو مركز الأرض هي...", options: ["الاحتكاك", "الجاذبية", "المغناطيسية", "الطفو"], answer: 1 },
        { q: "المصدر الرئيسي للضوء والحرارة على سطح الأرض هو...", options: ["القمر", "الشمس", "النجوم", "المصابيح"], answer: 1 }
    ],
    "prep_علوم": [
        { q: "وحدة قياس القوة في النظام الدولي هي...", options: ["الجول", "النيوتن", "الباسكال", "الوات"], answer: 1 },
        { q: "المرآة التي تُكوّن دائماً صورة تقديرية معتدلة مصغرة هي المرآة...", options: ["المستوية", "المقعرة", "المحدبة", "الأسطوانية"], answer: 2 },
        { q: "يحدث الانقسام الميوزي في خلايا...", options: ["الكبد", "المناسل", "الجلد", "العضلات"], answer: 1 },
        { q: "الغاز الذي يعكر ماء الجير الرائق هو...", options: ["الأكسجين", "الهيدروجين", "ثاني أكسيد الكربون", "النيتروجين"], answer: 2 },
        { q: "تتجمع النجوم في تجمعات هائلة تُعرف باسم...", options: ["الكواكب", "المجرات", "الأقمار", "المذنبات"], answer: 1 }
    ],
    "primary_high_دراسات اجتماعية": [
        { q: "تقع مصر في الركن ...... من قارة أفريقيا.", options: ["الشمالي الغربي", "الشمالي الشرقي", "الجنوبي الشرقي", "الجنوبي الغربي"], answer: 1 },
        { q: "أعلى قمة جبلية في مصر هي قمة جبل...", options: ["العوينات", "سانت كاترين", "الشايب", "المقطم"], answer: 1 },
        { q: "أداة تُستخدم لتحديد الاتجاهات الأصلية والفرعية على الخريطة...", options: ["مقياس الرسم", "وردة البوصلة", "مفتاح الخريطة", "شبكة الإحداثيات"], answer: 1 },
        { q: "بنى المصريون القدماء الأهرامات في عصر الدولة...", options: ["القديمة", "الوسطى", "الحديثة", "المتأخرة"], answer: 0 }
    ],
    "prep_دراسات اجتماعية": [
        { q: "مؤسس الأسرة الأولى وموحد القطرين عام 3200 ق.م هو الملك...", options: ["خوفو", "مينا (نارمر)", "أحمس", "تحتمس الثالث"], answer: 1 },
        { q: "أكبر قارات العالم مساحة هي قارة...", options: ["أفريقيا", "أوروبا", "آسيا", "أمريكا الشمالية"], answer: 2 },
        { q: "تخلص محمد علي من المماليك نهائياً في...", options: ["حملة فريزر", "مذبحة القلعة 1811", "حروب الشام", "ثورة القاهرة"], answer: 1 },
        { q: "يمر مدار السرطان في جنوب دولة...", options: ["ليبيا", "مصر", "تونس", "الجزائر"], answer: 1 }
    ],
    "sec_أحياء": [
        { q: "العضية المسؤولة عن إنتاج الطاقة (ATP) في الخلية هي...", options: ["الريبوسومات", "الميتوكوندريا", "جسم جولجي", "الليسوسومات"], answer: 1 },
        { q: "الهرمون المسؤول عن خفض نسبة السكر في الدم هو...", options: ["الجلوكاجون", "الأنسولين", "الأدرينالين", "الثايروكسين"], answer: 1 },
        { q: "تُعرف وحدة بناء الحمض النووي DNA باسم...", options: ["الحمض الأميني", "النيوكليوتيدة", "الجلوكوز", "الحمض الدهني"], answer: 1 },
        { q: "عدد عظام الهيكل العظمي في الإنسان البالغ...", options: ["206 عظمة", "215 عظمة", "195 عظمة", "250 عظمة"], answer: 0 }
    ],
    "sec_تاريخ": [
        { q: "تولى محمد علي حكم مصر بإرادة شعبية في مايو عام...", options: ["1801م", "1805م", "1811م", "1840م"], answer: 1 },
        { q: "ترتب على تصريح 28 فبراير 1922م تغيير لقب حاكم مصر من سلطان إلى...", options: ["خديوي", "ملك", "والي", "رئيس"], answer: 1 },
        { q: "انتصرت مصر في حرب أكتوبر المجيدة عام...", options: ["1967م", "1973م", "1956م", "1948م"], answer: 1 }
    ],
    "sec_جغرافيا": [
        { q: "تُعد دولة ...... من أمثلة الدول الحبيسة في قارة أفريقيا.", options: ["مصر", "إثيوبيا", "المغرب", "الصومال"], answer: 1 },
        { q: "مضيق يفصل بين قارتي آسيا وأفريقيا عند المدخل الجنوبي للبحر الأحمر...", options: ["مضيق هرمز", "مضيق باب المندب", "مضيق جبل طارق", "مضيق البسفور"], answer: 1 },
        { q: "أكبر دول العالم مساحة هي...", options: ["كندا", "الصين", "روسيا الاتحادية", "الولايات المتحدة"], answer: 2 }
    ]
};

function genEnglishQuestion(stage) {
    const grammarPool = {
        primary_low: [
            { q: "She ...... a happy girl.", ans: "is", w: ["am", "are", "were"] },
            { q: "I ...... two brothers.", ans: "have", w: ["has", "is", "am"] },
            { q: "They ...... playing football now.", ans: "are", w: ["is", "am", "was"] },
            { q: "...... is my father.", ans: "He", w: ["She", "It", "We"] },
            { q: "The cat is ...... the table.", ans: "on", w: ["in", "at", "to"] }
        ],
        primary_high: [
            { q: "Yesterday, we ...... to the zoo.", ans: "went", w: ["go", "goes", "going"] },
            { q: "Ahmed is ...... than Ali.", ans: "taller", w: ["tall", "tallest", "more tall"] },
            { q: "She ...... her homework every day.", ans: "does", w: ["do", "doing", "done"] },
            { q: "How ...... books do you have?", ans: "many", w: ["much", "old", "long"] }
        ],
        prep: [
            { q: "While I ...... TV, the phone rang.", ans: "was watching", w: ["watched", "watch", "am watching"] },
            { q: "If you study hard, you ...... the exam.", ans: "will pass", w: ["passed", "would pass", "passing"] },
            { q: "This is the house ...... I was born.", ans: "where", w: ["which", "who", "when"] },
            { q: "She has lived in Cairo ...... 2018.", ans: "since", w: ["for", "ago", "yet"] }
        ],
        sec: [
            { q: "By next year, I ...... my secondary school.", ans: "will have finished", w: ["finish", "finished", "am finishing"] },
            { q: "Had he arrived early, he ...... the train.", ans: "would have caught", w: ["will catch", "caught", "would catch"] },
            { q: "The thief denied ...... the money.", ans: "stealing", w: ["to steal", "stole", "steal"] },
            { q: "Hardly ...... the station when the train left.", ans: "had I reached", w: ["I had reached", "I reached", "reach"] }
        ]
    };
    const list = grammarPool[stage] || grammarPool.prep;
    const item = list[Math.floor(Math.random() * list.length)];
    return { q: `Choose the correct answer: ${item.q}`, ...makeOptions(item.ans, item.w) };
}
let selectedGradeObj = null;
let selectedSubject = "";
let selectedDifficulty = "";
let currentSchoolQuestions = [];
let schoolQIndex = 0;
let schoolScore = 0;
let isSchoolLocked = false;

function initSchoolGame() {
    renderGradeSelection();
}

function renderGradeSelection() {
    const container = document.getElementById('school-content');
    let html = `<h3 style="margin-bottom:20px; text-align:center;">1. اختر مرحلتك وصفك الدراسي</h3>`;
    for (let stage in schoolGrades) {
        html += `<h4 style="color:var(--accent); margin:15px 0 10px;">${stage}</h4><div class="grid-options" style="margin-top:0;">`;
        schoolGrades[stage].forEach(g => {
            html += `<button class="option-btn" onclick="selectGrade('${stage}', '${g.id}')">${g.name}</button>`;
        });
        html += `</div>`;
    }
    container.innerHTML = html;
}

function selectGrade(stage, gradeId) {
    selectedGradeObj = schoolGrades[stage].find(g => g.id === gradeId);
    renderSubjectSelection();
}

function renderSubjectSelection() {
    const container = document.getElementById('school-content');
    let btns = selectedGradeObj.subjects.map(sub => `
        <button class="option-btn" onclick="selectSubject('${sub}')">📖 ${sub}</button>
    `).join('');

    container.innerHTML = `
        <div style="margin-bottom:15px;">
            <button class="btn-back" onclick="renderGradeSelection()">⬅ تغيير الصف</button>
        </div>
        <h3 style="text-align:center; margin-bottom:10px;">الصف المختار: <span style="color:var(--primary);">${selectedGradeObj.name}</span></h3>
        <p style="text-align:center; color:var(--text-muted); margin-bottom:20px;">2. اختر المادة الدراسية:</p>
        <div class="grid-options">${btns}</div>
    `;
}

function selectSubject(subject) {
    selectedSubject = subject;
    renderDifficultySelection();
}

function renderDifficultySelection() {
    const container = document.getElementById('school-content');
    container.innerHTML = `
        <div style="margin-bottom:15px;">
            <button class="btn-back" onclick="renderSubjectSelection()">⬅ تغيير المادة</button>
        </div>
        <h3 style="text-align:center; margin-bottom:10px;">${selectedGradeObj.name} - مادة ${selectedSubject}</h3>
        <p style="text-align:center; color:var(--text-muted); margin-bottom:20px;">3. اختر مستوى صعوبة الأسئلة:</p>
        <div class="grid-options">
            <button class="option-btn" style="border-color:var(--accent);" onclick="startSchoolQuiz('سهل')">🟢 مستوى سهل</button>
            <button class="option-btn" style="border-color:var(--gold);" onclick="startSchoolQuiz('متوسط')">🟡 مستوى متوسط</button>
            <button class="option-btn" style="border-color:var(--danger);" onclick="startSchoolQuiz('صعب')">🔴 مستوى صعب</button>
        </div>
    `;
}

function startSchoolQuiz(diff) {
    selectedDifficulty = diff;
    currentSchoolQuestions = [];

    if (selectedSubject === "رياضيات") {
        for (let i = 0; i < 5; i++) currentSchoolQuestions.push(genMathQuestion(selectedGradeObj.level, diff));
    } else if (selectedSubject === "فيزياء") {
        for (let i = 0; i < 5; i++) currentSchoolQuestions.push(genPhysicsQuestion(selectedGradeObj.level, diff));
    } else if (selectedSubject === "كيمياء") {
        for (let i = 0; i < 5; i++) currentSchoolQuestions.push(genChemistryQuestion(selectedGradeObj.level, diff));
    } else if (selectedSubject === "لغة إنجليزية") {
        let usedEn = new Set();
        while (currentSchoolQuestions.length < 4) {
            let q = genEnglishQuestion(selectedGradeObj.stage);
            if (!usedEn.has(q.q)) {
                usedEn.add(q.q);
                currentSchoolQuestions.push(q);
            }
        }
    } else {
        const key = `${selectedGradeObj.stage}_${selectedSubject}`;
        const pool = curriculumBank[key] || [];
        let usedKey = 's_used_' + key;
        let used = JSON.parse(localStorage.getItem(usedKey) || '[]');
        let available = pool.filter(item => !used.includes(item.q));
        if (available.length < 3) {
            used = [];
            available = [...pool];
        }
        currentSchoolQuestions = available.sort(() => Math.random() - 0.5).slice(0, 4);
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
    const prizeMoney = (schoolQIndex + 1) * 100;

    let optionsHTML = qObj.options.map((opt, idx) => `
        <button class="option-btn" id="s-opt-${idx}" onclick="checkSchoolAnswer(${idx})">${opt}</button>
    `).join('');

    container.innerHTML = `
        <div style="display:flex; justify-content:space-between; background:#0f172a; padding:12px 20px; border-radius:12px; margin-bottom:20px;">
            <span>${selectedGradeObj.name} | ${selectedSubject} (${selectedDifficulty})</span>
            <span style="color:var(--gold); font-weight:bold;">الجائزة: ${prizeMoney} نقطة 🏆</span>
        </div>
        <h3 style="font-size:1.4rem; text-align:center; margin-bottom:20px; line-height:1.6;">${qObj.q}</h3>
        <div class="grid-options">${optionsHTML}</div>
    `;
}

function checkSchoolAnswer(selectedIdx) {
    if (isSchoolLocked) return;
    isSchoolLocked = true;

    const qObj = currentSchoolQuestions[schoolQIndex];
    const selectedBtn = document.getElementById(`s-opt-${selectedIdx}`);
    const correctBtn = document.getElementById(`s-opt-${qObj.answer}`);

    if (selectedIdx === qObj.answer) {
        selectedBtn.classList.add('correct');
        schoolScore += (schoolQIndex + 1) * 100;
        setTimeout(() => {
            schoolQIndex++;
            isSchoolLocked = false;
            if (schoolQIndex < currentSchoolQuestions.length) {
                renderSchoolQuestion();
            } else {
                showSchoolResult(true);
            }
        }, 1000);
    } else {
        selectedBtn.classList.add('wrong');
        correctBtn.classList.add('correct');
        setTimeout(() => {
            showSchoolResult(false);
        }, 1300);
    }
}

function showSchoolResult(completed) {
    const container = document.getElementById('school-content');
    container.innerHTML = `
        <div style="text-align:center; padding:20px;">
            <div style="font-size:4rem; margin-bottom:10px;">${completed ? '🎓🏆' : '📚💡'}</div>
            <h2 style="font-size:1.8rem; margin-bottom:10px; color:${completed ? 'var(--accent)' : 'var(--danger)'};">
                ${completed ? 'ممتاز! أتممت الجولة بنجاح!' : 'حاول مرة تانية يا بطل!'}
            </h2>
            <p style="font-size:1.2rem; color:var(--text-muted); margin-bottom:25px;">
                مجموع نقاطك: <strong style="color:var(--gold);">${schoolScore} نقطة</strong>
            </p>
            <button class="btn btn-gold" onclick="startSchoolQuiz('${selectedDifficulty}')">أسئلة جديدة في نفس المادة 🔄</button>
            <button class="btn" onclick="renderGradeSelection()">تغيير الصف أو المادة 📚</button>
        </div>
    `;
}
