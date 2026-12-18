const partyQuestions = [
    { q: "ما هو الحيوان الملقب بسفينة الصحراء؟", options: ["الحصان", "الجمل", "الأسد", "الفهد"], answer: 1 },
    { q: "كم عدد لاعبي فريق كرة القدم الأساسيين في الملعب؟", options: ["9", "10", "11", "12"], answer: 2 },
    { q: "ما هو اللون الناتج عن خلط اللونين الأصفر والأزرق؟", options: ["الأخضر", "البنفسجي", "البرتقالي", "البني"], answer: 0 },
    { q: "أين يقع برج خليفة؟", options: ["الرياض", "الدوحة", "دبي", "أبوظبي"], answer: 2 },
    { q: "ما هو أسرع حيوان بري في العالم؟", options: ["الأسد", "الفهد (الشيتا)", "الغزال", "النمر"], answer: 1 },
    { q: "كم شهراً في السنة الميلادية يحتوي على 28 يوماً؟", options: ["شهر واحد", "6 شهور", "كل الشهور (12 شهر)", "لا يوجد"], answer: 2 },
    { q: "ما هي أكبر دولة عربية من حيث المساحة؟", options: ["مصر", "السعودية", "الجزائر", "السودان"], answer: 2 },
    { q: "ما هو الشيء الذي يكتب ولا يقرأ؟", options: ["الكتاب", "القلم", "السبورة", "الكمبيوتر"], answer: 1 },
    { q: "كم عدد أجنحة النحلة؟", options: ["جناحان", "4 أجنحة", "6 أجنحة", "لا أجنحة لها"], answer: 1 },
    { q: "ما هي عاصمة فرنسا؟", options: ["روما", "مدريد", "باريس", "لندن"], answer: 2 },
    { q: "أي كوكب يشتهر بحلقاته الجميلة حوله؟", options: ["المشتري", "زحل", "أورانوس", "نبتون"], answer: 1 },
    { q: "ما هو أطول نهر في العالم؟", options: ["نهر الأمازون", "نهر النيل", "نهر المسيسيبي", "نهر الفرات"], answer: 1 },
    { q: "كم عدد أرجل العنكبوت؟", options: ["6 أرجل", "8 أرجل", "10 أرجل", "12 رجلاً"], answer: 1 },
    { q: "ما هو الحيوان الذي ينام وإحدى عينيه مفتوحة؟", options: ["الدولفين", "الأسد", "القط", "البومة"], answer: 0 },
    { q: "في أي رياضة يُستخدم مصطلح (هاتريك)؟", options: ["كرة السلة", "التنس", "كرة القدم", "السباحة"], answer: 2 },
    { q: "ما هو أكبر محيط في العالم؟", options: ["المحيط الأطلسي", "المحيط الهندي", "المحيط الهادئ", "المحيط المتجمد"], answer: 2 },
    { q: "كم عدد حلقات العلم الأولمبي؟", options: ["4 حلقات", "5 حلقات", "6 حلقات", "7 حلقات"], answer: 1 },
    { q: "ما هو الطائر الذي يستطيع الطيران إلى الخلف؟", options: ["النسر", "الطنان", "الحمامة", "الببغاء"], answer: 1 },
    { q: "ما هي العملة الرسمية لدولة اليابان؟", options: ["اليوان", "الين", "الوون", "الروبية"], answer: 1 },
    { q: "كم عدد اللاعبين في فريق كرة السلة داخل الملعب؟", options: ["5 لاعبين", "6 لاعبين", "7 لاعبين", "8 لاعبين"], answer: 0 }
];

function generatePartySpeedMath() {
    const x = Math.floor(Math.random() * 15) + 6;
    const y = Math.floor(Math.random() * 12) + 4;
    const ans = x * y;
    const opts = [...new Set([ans, ans + x, ans - y, ans + 10])].sort(() => Math.random() - 0.5);
    return { q: `تحدي السرعة: ما هو ناتج ${x} × ${y} ؟`, options: opts.map(String), answer: opts.indexOf(ans) };
}

let partyCount = 2;
let partyPlayers = [];
let currentPartyTurn = 0;
let totalPartyRounds = 3;
let currentRound = 1;
let currentWheelReward = 0;

function initPartyGame() {
    renderPartyCountSelect();
}

function renderPartyCountSelect() {
    const container = document.getElementById('party-content');
    container.innerHTML = `
        <div style="text-align:center;">
            <h3 style="margin-bottom:10px;">اختر عدد اللاعبين (لا يمكن اللعب فردياً)</h3>
            <p style="color:var(--text-muted); margin-bottom:25px;">اللعبة مصممة للتحدي بين 2 إلى 4 لاعبين على نفس الجهاز:</p>
            <div class="grid-options">
                <button class="option-btn" onclick="setupPartyNames(2)">👥 2 لاعبين</button>
                <button class="option-btn" onclick="setupPartyNames(3)">👥 3 لاعبين</button>
                <button class="option-btn" onclick="setupPartyNames(4)">👥 4 لاعبين</button>
            </div>
        </div>
    `;
}

function setupPartyNames(count) {
    partyCount = count;
    const container = document.getElementById('party-content');
    let inputsHTML = "";
    const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

    for (let i = 0; i < count; i++) {
        inputsHTML += `
            <div style="margin-bottom:12px;">
                <label style="color:${colors[i]}; font-weight:bold;">اسم اللاعب ${i + 1}:</label>
                <input type="text" id="party-name-${i}" value="اللاعب ${i + 1}" placeholder="اكتب الاسم...">
            </div>
        `;
    }

    container.innerHTML = `
        <button class="btn-back" onclick="renderPartyCountSelect()" style="margin-bottom:15px;">⬅ تغيير العدد</button>
        <h3 style="margin-bottom:15px;">اكتب أسماء المتسابقين (${count} لاعبين):</h3>
        ${inputsHTML}
        
        <div style="margin:15px 0;">
            <label style="color:var(--gold); font-weight:bold; display:block; margin-bottom:5px;">عدد الأسئلة (الجولات) لكل لاعب:</label>
            <select id="party-rounds-select">
                <option value="3" selected>3 أسئلة لكل لاعب</option>
                <option value="5">5 أسئلة لكل لاعب</option>
                <option value="7">7 أسئلة لكل لاعب</option>
                <option value="10">10 أسئلة لكل لاعب</option>
            </select>
        </div>

        <div style="text-align:center; margin-top:20px;">
            <button class="btn btn-gold" onclick="startPartyMatch()">ابدأ السباق الآن 🏁</button>
        </div>
    `;
}

function startPartyMatch() {
    const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];
    partyPlayers = [];
    for (let i = 0; i < partyCount; i++) {
        let nameVal = document.getElementById(`party-name-${i}`).value.trim() || `اللاعب ${i + 1}`;
        partyPlayers.push({ name: nameVal, score: 0, color: colors[i] });
    }
    totalPartyRounds = parseInt(document.getElementById('party-rounds-select').value);
    currentPartyTurn = 0;
    currentRound = 1;
    renderPartyTurnScreen();
}


function renderPartyTurnScreen() {
    const container = document.getElementById('party-content');
    const activePlayer = partyPlayers[currentPartyTurn];

    let scoreboardHTML = partyPlayers.map((p, idx) => `
        <div style="background:#0f172a; padding:10px 15px; border-radius:10px; border:2px solid ${idx === currentPartyTurn ? p.color : '#1e293b'}; text-align:center; flex:1;">
            <div style="color:${p.color}; font-weight:bold;">${p.name}</div>
            <div style="font-size:1.2rem; font-weight:900;">${p.score} 🪙</div>
        </div>
    `).join('');

    container.innerHTML = `
        <div style="display:flex; gap:10px; margin-bottom:25px; flex-wrap:wrap;">${scoreboardHTML}</div>
        <div style="text-align:center; padding:20px; background:#0f172a; border-radius:15px;">
            <span class="badge">الجولة ${currentRound} من ${totalPartyRounds}</span>
            <h2 style="margin:15px 0; font-size:1.8rem;">دور: <span style="color:${activePlayer.color};">${activePlayer.name}</span></h2>
            <p style="color:var(--text-muted); margin-bottom:25px;">اضغط على الزرار لتحديد قيمة سؤالك من عجلة الحظ!</p>
            <button class="btn btn-gold" id="spin-btn" onclick="spinPartyWheel()" style="font-size:1.2rem; padding:15px 35px;">
                لف عجلة الحظ 🎡
            </button>
            <div id="wheel-result" style="margin-top:20px; font-size:1.4rem; font-weight:bold;"></div>
        </div>
    `;
}

function spinPartyWheel() {
    const btn = document.getElementById('spin-btn');
    const resDiv = document.getElementById('wheel-result');
    btn.disabled = true;

    const rewards = [
        { label: "سؤال بـ 100 نقطة 🪙", points: 100 },
        { label: "سؤال بـ 200 نقطة 💰", points: 200 },
        { label: "سؤال ذهبي بـ 400 نقطة 💎", points: 400 },
        { label: "سؤال تحدي بـ 300 نقطة 🔥", points: 300 }
    ];

    resDiv.innerHTML = "جاري لف العجلة... ⏳";
    setTimeout(() => {
        const picked = rewards[Math.floor(Math.random() * rewards.length)];
        currentWheelReward = picked.points;
        resDiv.innerHTML = `<span style="color:var(--accent);">طلعلك: ${picked.label}</span>`;
        setTimeout(() => {
            showPartyQuestion();
        }, 1000);
    }, 900);
}

function showPartyQuestion() {
    const container = document.getElementById('party-content');
    const activePlayer = partyPlayers[currentPartyTurn];

    let qObj;
    if (Math.random() > 0.8) {
        qObj = generatePartySpeedMath();
    } else {
        let used = JSON.parse(localStorage.getItem('used_party_q_v3') || '[]');
        let available = partyQuestions.filter(item => !used.includes(item.q));
        if (available.length === 0) {
            used = [];
            available = [...partyQuestions];
        }
        qObj = available[Math.floor(Math.random() * available.length)];
        used.push(qObj.q);
        localStorage.setItem('used_party_q_v3', JSON.stringify(used));
    }

    let optionsHTML = qObj.options.map((opt, idx) => `
        <button class="option-btn" id="p-opt-${idx}" onclick="checkPartyAnswer(${idx}, ${qObj.answer})">${opt}</button>
    `).join('');

    container.innerHTML = `
        <div style="text-align:center; margin-bottom:15px;">
            <span class="badge" style="color:${activePlayer.color};">سؤال لـ ${activePlayer.name} (${currentWheelReward} نقطة)</span>
        </div>
        <h3 style="text-align:center; font-size:1.4rem; margin-bottom:20px;">${qObj.q}</h3>
        <div class="grid-options">${optionsHTML}</div>
    `;
}

function checkPartyAnswer(selectedIdx, correctIdx) {
    const selectedBtn = document.getElementById(`p-opt-${selectedIdx}`);
    const correctBtn = document.getElementById(`p-opt-${correctIdx}`);
    document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

    if (selectedIdx === correctIdx) {
        selectedBtn.classList.add('correct');
        partyPlayers[currentPartyTurn].score += currentWheelReward;
    } else {
        selectedBtn.classList.add('wrong');
        correctBtn.classList.add('correct');
    }

    setTimeout(() => {
        currentPartyTurn++;
        if (currentPartyTurn >= partyCount) {
            currentPartyTurn = 0;
            currentRound++;
        }

        if (currentRound <= totalPartyRounds) {
            renderPartyTurnScreen();
        } else {
            showPartyPodium();
        }
    }, 1300);
}

function showPartyPodium() {
    const container = document.getElementById('party-content');
    const sorted = [...partyPlayers].sort((a, b) => b.score - a.score);

    let rankingHTML = sorted.map((p, idx) => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:#0f172a; padding:15px 20px; border-radius:12px; margin-bottom:10px; border:2px solid ${idx === 0 ? 'var(--gold)' : '#1e293b'};">
            <span style="font-size:1.2rem; font-weight:bold;">
                ${idx === 0 ? '👑 المركز الأول:' : `#${idx + 1}`} <span style="color:${p.color};">${p.name}</span>
            </span>
            <span style="font-size:1.3rem; font-weight:900; color:var(--gold);">${p.score} نقطة</span>
        </div>
    `).join('');

    container.innerHTML = `
        <div style="text-align:center; margin-bottom:20px;">
            <div style="font-size:4rem;">🏆</div>
            <h2>انتهى السباق! الترتيب النهائي:</h2>
        </div>
        ${rankingHTML}
        <div style="text-align:center; margin-top:25px;">
            <button class="btn btn-gold" onclick="initPartyGame()">مباراة جديدة 🔄</button>
        </div>
    `;
}
