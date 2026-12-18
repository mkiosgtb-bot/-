const millionPool = {
    easy: [
        { q: "ما هو الشيء الذي كلما أخذت منه كبر؟", options: ["الحفرة", "البحر", "الجبل", "الظل"], answer: 0 },
        { q: "كم عدد ألوان قوس قزح؟", options: ["5 ألوان", "6 ألوان", "7 ألوان", "8 ألوان"], answer: 2 },
        { q: "ما هو الكوكب الملقب بالكوكب الأحمر؟", options: ["الزهرة", "المريخ", "المشتري", "عطارد"], answer: 1 },
        { q: "ما هو الحيوان الذي لا يملك أحبالاً صوتية؟", options: ["الزرافة", "الفيل", "التمساح", "الثعلب"], answer: 0 },
        { q: "كم عدد أيام السنة الكبيسة؟", options: ["364 يوماً", "365 يوماً", "366 يوماً", "360 يوماً"], answer: 2 },
        { q: "ما هو الشيء الذي يمشي بلا رجلين ويبكي بلا عينين؟", options: ["النهر", "السحاب", "الرياح", "القلم"], answer: 1 },
        { q: "أي من هذه الحيوانات يبيض ولا يلد؟", options: ["الخفاش", "الدولفين", "البطريق", "الحوت"], answer: 2 },
        { q: "ما هي عاصمة المملكة العربية السعودية؟", options: ["جدة", "مكة المكرمة", "الرياض", "الدمام"], answer: 2 },
        { q: "كم عدد قارات العالم؟", options: ["5 قارات", "6 قارات", "7 قارات", "8 قارات"], answer: 2 },
        { q: "ما هو الطائر الذي يُضرب به المثل في قوة البصر؟", options: ["البومة", "الصقر", "الهدهد", "الغراب"], answer: 1 },
        { q: "ما هو الحيوان الملقب بسفينة الصحراء؟", options: ["الحصان", "الجمل", "الأسد", "الفيل"], answer: 1 },
        { q: "كم عدد شهور السنة الميلادية؟", options: ["10 شهور", "11 شهراً", "12 شهراً", "13 شهراً"], answer: 2 },
        { q: "ما هو الشيء الذي له أسنان ولا يعض؟", options: ["المشط", "المنشار", "السكين", "الشوكة"], answer: 0 },
        { q: "أي كوكب نعيش عليه؟", options: ["المريخ", "الأرض", "الزهرة", "عطارد"], answer: 1 },
        { q: "ما هو الشيء الذي يكتب ولا يقرأ؟", options: ["الكتاب", "القلم", "السبورة", "الورقة"], answer: 1 },
        { q: "كم عدد أرجل العنكبوت؟", options: ["6 أرجل", "8 أرجل", "10 أرجل", "12 رجلاً"], answer: 1 },
        { q: "ما هو أسرع حيوان بري في العالم؟", options: ["الأسد", "الفهد (الشيتا)", "الغزال", "النمر"], answer: 1 },
        { q: "ما هي أكبر دولة عربية من حيث المساحة؟", options: ["مصر", "السعودية", "الجزائر", "السودان"], answer: 2 },
        { q: "ما هو الشيء الذي له عين واحدة ولا يرى؟", options: ["الإبرة", "الكاميرا", "الساعة", "المرآة"], answer: 0 },
        { q: "كم عدد السور في القرآن الكريم؟", options: ["110 سورة", "112 سورة", "114 سورة", "116 سورة"], answer: 2 }
    ],
    medium: [
        { q: "في أي قارة تقع دولة البرازيل؟", options: ["أوروبا", "أفريقيا", "أمريكا الجنوبية", "آسيا"], answer: 2 },
        { q: "ما هو العنصر الكيميائي الذي رمزه Au؟", options: ["الفضة", "الذهب", "النحاس", "الحديد"], answer: 1 },
        { q: "كم عدد قلوب الأخطبوط؟", options: ["قلب واحد", "قلبان", "3 قلوب", "4 قلوب"], answer: 2 },
        { q: "من هو مخترع المصباح الكهربائي؟", options: ["نيوتن", "توماس إديسون", "أينشتاين", "تسلا"], answer: 1 },
        { q: "ما هي أكبر صحراء في العالم؟", options: ["الصحراء الكبرى", "الربع الخالي", "القارة القطبية الجنوبية", "صحراء جوبي"], answer: 2 },
        { q: "ما هو أسرع طائر في العالم عند الانقضاض؟", options: ["النسر الذهبي", "صقر الشاهين", "النعامة", "البومة"], answer: 1 },
        { q: "ما هي وحدة قياس سرعة السفن؟", options: ["الميل", "العقدة", "الكيلومتر", "الياردة"], answer: 1 },
        { q: "أي دولة تُلقب بأرض الشمس المشرقة؟", options: ["الصين", "كوريا الجنوبية", "اليابان", "تايلاند"], answer: 2 },
        { q: "ما هو الغاز الأكثر وفرة في الغلاف الجوي للأرض؟", options: ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين", "الهيدروجين"], answer: 2 },
        { q: "كم عدد أضلاع الشكل السداسي؟", options: ["5 أضلاع", "6 أضلاع", "7 أضلاع", "8 أضلاع"], answer: 1 },
        { q: "ما هو أطول نهر في العالم؟", options: ["الأمازون", "النيل", "الفرات", "المسيسيبي"], answer: 1 },
        { q: "ما هي عاصمة إسبانيا؟", options: ["برشلونة", "مدريد", "إشبيلية", "فالنسيا"], answer: 1 },
        { q: "كم عدد لاعبي فريق كرة اليد في الملعب؟", options: ["5 لاعبين", "6 لاعبين", "7 لاعبين", "8 لاعبين"], answer: 2 },
        { q: "ما هو الحيوان الذي ينام وإحدى عينيه مفتوحة؟", options: ["الدولفين", "الأسد", "القط", "البومة"], answer: 0 },
        { q: "ما هو أكبر محيط في العالم؟", options: ["المحيط الأطلسي", "المحيط الهندي", "المحيط الهادئ", "المحيط المتجمد"], answer: 2 },
        { q: "ما هي العملة الرسمية لدولة اليابان؟", options: ["اليوان", "الين", "الوون", "الروبية"], answer: 1 },
        { q: "كم عدد حلقات العلم الأولمبي؟", options: ["4 حلقات", "5 حلقات", "6 حلقات", "7 حلقات"], answer: 1 },
        { q: "ما هو الطائر الذي يستطيع الطيران إلى الخلف؟", options: ["النسر", "الطنان", "الحمامة", "الببغاء"], answer: 1 }
    ],
    hard: [
        { q: "كم عظمة في جسم الإنسان البالغ؟", options: ["206 عظمة", "250 عظمة", "190 عظمة", "300 عظمة"], answer: 0 },
        { q: "ما هي اللغة الرسمية في دولة النمسا؟", options: ["الفرنسية", "الإيطالية", "الألمانية", "الإنجليزية"], answer: 2 },
        { q: "في أي عام هبط الإنسان على سطح القمر لأول مرة؟", options: ["1965", "1969", "1972", "1959"], answer: 1 },
        { q: "ما هو المعدن الوحيد الذي يوجد في الحالة السائلة في درجة حرارة الغرفة؟", options: ["الزئبق", "الرصاص", "الألومنيوم", "الزنك"], answer: 0 },
        { q: "كم عدد الأسنان الدائمة عند الإنسان البالغ؟", options: ["28 سناً", "30 سناً", "32 سناً", "34 سناً"], answer: 2 },
        { q: "ما هو الكوكب الذي يدور حول نفسه في اتجاه معاكس لباقي الكواكب؟", options: ["المريخ", "الزهرة", "زحل", "نبتون"], answer: 1 },
        { q: "من هو العالم المسلم الذي أسس علم الجبر؟", options: ["ابن سينا", "الخوارزمي", "ابن الهيثم", "الفارابي"], answer: 1 },
        { q: "ما هي أصغر دولة في العالم من حيث المساحة؟", options: ["موناكو", "الفاتيكان", "سان مارينو", "مالطا"], answer: 1 },
        { q: "ما هو الفيتامين الذي ينتجه الجسم عند التعرض لأشعة الشمس؟", options: ["فيتامين A", "فيتامين C", "فيتامين D", "فيتامين K"], answer: 2 },
        { q: "كم عدد السور المدنية في القرآن الكريم؟", options: ["28 سورة", "30 سورة", "86 سورة", "20 سورة"], answer: 0 },
        { q: "من هو مكتشف الدورة الدموية الصغرى؟", options: ["ابن سينا", "ابن النفيس", "الرازي", "الزهراوي"], answer: 1 },
        { q: "ما هو أصلب معدن طبيعي على وجه الأرض؟", options: ["الذهب", "الألماس", "البلاتين", "التيتانيوم"], answer: 1 },
        { q: "كم عدد العضلات التي يستخدمها الإنسان عندما يتكلم؟", options: ["20 عضلة", "44 عضلة", "72 عضلة", "100 عضلة"], answer: 2 },
        { q: "ما هي الدولة التي تضم أكبر عدد من البحيرات الطبيعية في العالم؟", options: ["روسيا", "كندا", "البرازيل", "فنلندا"], answer: 1 }
    ]
};
function generateMillionSmartRiddle() {
    const type = Math.floor(Math.random() * 3);
    if (type === 0) {
        const a = Math.floor(Math.random() * 25) + 12;
        const b = Math.floor(Math.random() * 14) + 5;
        const c = Math.floor(Math.random() * 40) + 10;
        const ans = (a * b) + c;
        const opts = [...new Set([ans, ans + 10, ans - 5, ans + b])].sort(() => Math.random() - 0.5);
        return { q: `لغز حسابي سريع: ما هو ناتج (${a} × ${b}) + ${c} ؟`, options: opts.map(String), answer: opts.indexOf(ans) };
    } else if (type === 1) {
        const start = Math.floor(Math.random() * 10) + 2;
        const step = Math.floor(Math.random() * 6) + 3;
        const seq = [start, start + step, start + step * 2, start + step * 3];
        const ans = start + step * 4;
        const opts = [...new Set([ans, ans + step, ans - 1, ans + 2])].sort(() => Math.random() - 0.5);
        return { q: `أكمل المتتالية المنطقية: (${seq.join(" ، ")} ، ......)`, options: opts.map(String), answer: opts.indexOf(ans) };
    } else {
        const half = (Math.floor(Math.random() * 30) + 10) * 2;
        const ans = (half / 2) + 15;
        const opts = [...new Set([ans, half + 15, ans - 5, ans + 10])].sort(() => Math.random() - 0.5);
        return { q: `لغز ذكاء: ما هو العدد الذي يساوي (نصف العدد ${half} مضافاً إليه 15)؟`, options: opts.map(String), answer: opts.indexOf(ans) };
    }
}

const prizeLadder = ["100", "200", "400", "800", "1,600", "3,200", "6,400", "12,500", "25,000", "50,000", "100,000", "250,000", "500,000", "1,000,000"];

let currentMillionRun = [];
let currentMillionStep = 0;
let isMillionLocked = false;

function getUniqueFromPool(pool, count, storageKey) {
    let used = JSON.parse(localStorage.getItem(storageKey) || '[]');
    let available = pool.filter(item => !used.includes(item.q));
    if (available.length < count) {
        used = [];
        available = [...pool];
    }
    let picked = available.sort(() => Math.random() - 0.5).slice(0, count);
    picked.forEach(item => used.push(item.q));
    localStorage.setItem(storageKey, JSON.stringify(used));
    return picked;
}

function initMillionGame() {
    const qEasy = getUniqueFromPool(millionPool.easy, 5, 'm_used_easy_v2');
    const qMed = getUniqueFromPool(millionPool.medium, 4, 'm_used_med_v2');
    const qRiddles = [generateMillionSmartRiddle(), generateMillionSmartRiddle()];
    const qHard = getUniqueFromPool(millionPool.hard, 3, 'm_used_hard_v2');

    currentMillionRun = [...qEasy, ...qMed, ...qRiddles, ...qHard];
    currentMillionStep = 0;
    isMillionLocked = false;
    renderMillionQuestion();
}

function renderMillionQuestion() {
    const container = document.getElementById('million-content');
    const item = currentMillionRun[currentMillionStep];
    const currentPrize = prizeLadder[currentMillionStep];

    let optionsHTML = item.options.map((opt, idx) => `
        <button class="option-btn" id="m-opt-${idx}" onclick="checkMillionAnswer(${idx})">${opt}</button>
    `).join('');

    container.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; background:#0f172a; padding:12px 20px; border-radius:12px;">
            <span>السؤال: <strong>${currentMillionStep + 1} / ${prizeLadder.length}</strong></span>
            <span style="color:var(--gold); font-size:1.2rem; font-weight:900;">قيمة السؤال: ${currentPrize} 🪙</span>
        </div>
        <h3 style="font-size:1.4rem; margin-bottom:20px; text-align:center; line-height:1.6;">${item.q}</h3>
        <div class="grid-options">${optionsHTML}</div>
    `;
}

function checkMillionAnswer(selectedIdx) {
    if (isMillionLocked) return;
    isMillionLocked = true;

    const item = currentMillionRun[currentMillionStep];
    const selectedBtn = document.getElementById(`m-opt-${selectedIdx}`);
    const correctBtn = document.getElementById(`m-opt-${item.answer}`);

    if (selectedIdx === item.answer) {
        selectedBtn.classList.add('correct');
        setTimeout(() => {
            currentMillionStep++;
            isMillionLocked = false;
            if (currentMillionStep < currentMillionRun.length) {
                renderMillionQuestion();
            } else {
                showMillionEnd(true, "1,000,000");
            }
        }, 1000);
    } else {
        selectedBtn.classList.add('wrong');
        correctBtn.classList.add('correct');
        setTimeout(() => {
            const wonAmount = currentMillionStep === 0 ? "0" : prizeLadder[currentMillionStep - 1];
            showMillionEnd(false, wonAmount);
        }, 1300);
    }
}

function showMillionEnd(isWinner, amount) {
    const container = document.getElementById('million-content');
    container.innerHTML = `
        <div style="text-align:center; padding:20px;">
            <div style="font-size:4rem; margin-bottom:10px;">${isWinner ? '👑' : '💥'}</div>
            <h2 style="font-size:1.8rem; margin-bottom:10px; color:${isWinner ? 'var(--gold)' : 'var(--danger)'};">
                ${isWinner ? 'مبرووووك! أصبحت مليونيراً!' : 'للأسف إجابة خاطئة!'}
            </h2>
            <p style="font-size:1.2rem; color:var(--text-muted); margin-bottom:25px;">
                ${isWinner ? 'لقد أجبت على جميع أسئلة الذكاء بنجاح ساحق.' : `رصيدك النهائي: ${amount} نقطة.`}
            </p>
            <button class="btn btn-gold" onclick="initMillionGame()">العب تاني بأسئلة جديدة 🔄</button>
        </div>
    `;
}
