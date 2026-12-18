const MILLION_API_KEY = "AQ.Ab8RN6KUiC11wdoRIbVlgFlPZLnNQhmZf7CSdJvegebDYdpm9g";
const M_HOST = "https://generativelanguage.googleapis.com/v1beta/interactions";

const prizeLadder = ["100", "200", "400", "800", "1,600", "3,200", "6,400", "12,500", "25,000", "50,000", "100,000", "250,000", "500,000", "1,000,000"];

let currentMillionRun = [];
let currentMillionStep = 0;
let isMillionLocked = false;
let askedMillionHistory = [];

async function initMillionGame() {
    const container = document.getElementById('million-content');
    container.innerHTML = `
        <div style="text-align:center; padding:40px;">
            <div class="logo-pulse" style="font-size:3.5rem;">💎</div>
            <h3 style="margin-top:15px;">جاري تحضير 14 سؤال ذكاء ومعلومات عامة جديدة...</h3>
            <p style="color:var(--text-muted);">متدرجة الصعوبة من 100 وحتى المليون</p>
        </div>
    `;

    try {
        const avoidText = askedMillionHistory.slice(-20).join(" | ");
        const prompt = `اكتب 14 سؤال ذكاء وألغاز ومعلومات عامة باللغة العربية متدرجة الصعوبة جداً (أول 5 سهلة، ثم 5 متوسطة، ثم 4 صعبة) لمسابقة مثل من سيربح المليون.
        تجنب تكرار هذه الأسئلة: [${avoidText}].
        أرجع النتيجة بصيغة JSON Array فقط بدون أي كلام إضافي بهذا الشكل:
        [{"q": "نص السؤال", "options": ["اختيار1", "اختيار2", "اختيار3", "اختيار4"], "answer": 0}]`;

        const dynamicUrl = "https://" + M_HOST + "/v1beta/models/gemini-2.5-flash:generateContent?key=" + MILLION_API_KEY;
        const response = await fetch(dynamicUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const rawText = data.candidates[0].content.parts[0].text.replace(/```json|```/g, "").trim();
        currentMillionRun = JSON.parse(rawText);
        currentMillionRun.forEach(item => askedMillionHistory.push(item.q));
    } catch (error) {
        currentMillionRun = [
            { q: `خطأ في الاتصال: (${error.message}) - تأكد من المفتاح والإنترنت.`, options: ["إعادة المحاولة", "تأكد من المفتاح", "تأكد من الإنترنت", "موافق"], answer: 0 }
        ];
    }

    currentMillionStep = 0;
    isMillionLocked = false;
    renderMillionQuestion();
}

function renderMillionQuestion() {
    const container = document.getElementById('million-content');
    const item = currentMillionRun[currentMillionStep];
    const currentPrize = prizeLadder[currentMillionStep] || "1,000,000";

    let optionsHTML = item.options.map((opt, idx) => `
        <button class="option-btn" id="m-opt-${idx}" onclick="checkMillionAnswer(${idx})">${opt}</button>
    `).join('');

    container.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; background:#0f172a; padding:12px 20px; border-radius:12px;">
            <span>السؤال: <strong>${currentMillionStep + 1} / ${currentMillionRun.length}</strong></span>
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
            <button class="btn btn-gold" onclick="initMillionGame()">العب تاني بأسئلة جديدة تماماً 🔄</button>
        </div>
    `;
}
