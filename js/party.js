const PARTY_API_KEY = "AQ.Ab8RN6KUiC11wdoRIbVlgFlPZLnNQhmZf7CSdJvegebDYdpm9g";
const P_HOST = "https://generativelanguage.googleapis.com/v1beta/interactions";

let partyQuestionsPool = [];
let askedPartyHistory = [];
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
        <div style="text-align:center; margin-top:20px;">
            <button class="btn btn-gold" onclick="startPartyMatch()">ابدأ السباق الآن 🏁</button>
        </div>
    `;
}

async function startPartyMatch() {
    const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];
    partyPlayers = [];
    for (let i = 0; i < partyCount; i++) {
        let nameVal = document.getElementById(`party-name-${i}`).value.trim() || `اللاعب ${i + 1}`;
        partyPlayers.push({ name: nameVal, score: 0, color: colors[i] });
    }

    const totalNeeded = partyCount * totalPartyRounds;
    const container = document.getElementById('party-content');
    container.innerHTML = `
        <div style="text-align:center; padding:40px;">
            <div class="logo-pulse" style="font-size:3.5rem;">🎲</div>
            <h3 style="margin-top:15px;">جاري تجهيز ${totalNeeded} سؤال ترفيهي وثقافي جديد للمتسابقين...</h3>
        </div>
    `;

    try {
        const avoidText = askedPartyHistory.slice(-20).join(" | ");
        const prompt = `اكتب ${totalNeeded} سؤال ثقافي وترفيهي ورياضي ممتع للتجمعات الشبابية باللغة العربية.
        تجنب تكرار هذه الأسئلة: [${avoidText}].
        أرجع النتيجة بصيغة JSON Array فقط بدون أي كلام إضافي بهذا الشكل:
        [{"q": "نص السؤال", "options": ["اختيار1", "اختيار2", "اختيار3", "اختيار4"], "answer": 0}]`;

        const dynamicUrl = "https://" + P_HOST + "/v1beta/models/gemini-2.5-flash:generateContent?key=" + PARTY_API_KEY;
        const response = await fetch(dynamicUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const rawText = data.candidates[0].content.parts[0].text.replace(/```json|```/g, "").trim();
        partyQuestionsPool = JSON.parse(rawText);
        partyQuestionsPool.forEach(item => askedPartyHistory.push(item.q));
    } catch (error) {
        partyQuestionsPool = [
            { q: `خطأ في الاتصال: (${error.message}) - تأكد من المفتاح والإنترنت.`, options: ["إعادة المحاولة", "تأكد من المفتاح", "تأكد من الإنترنت", "موافق"], answer: 0 }
        ];
    }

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
    const qObj = partyQuestionsPool.shift() || { q: "كم عدد ألوان قوس قزح؟", options: ["5", "6", "7", "8"], answer: 2 };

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
            <button class="btn btn-gold" onclick="initPartyGame()">مباراة جديدة بأسئلة جديدة 🔄</button>
        </div>
    `;
}
