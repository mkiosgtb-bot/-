const spyCategories = {
    "حيوانات 🦁": ["أسد", "زرافة", "فيل", "بطريق", "تمساح", "كنغر", "دولفين", "نمر", "قرد", "غزال"],
    "أكلات ومشروبات 🍕": ["كشري", "بيتزا", "ملوخية", "شاورما", "محشي", "برجر", "فلافل", "كبسة", "مانجو", "قهوة"],
    "ملابس 👕": ["بنطلون جينز", "جاكيت", "قميص", "فستان", "كوتشي", "شراب", "كاب", "بدلة", "بيجامة", "نظارة شمس"],
    "أماكن ودول 🌍": ["الأهرامات", "برج إيفل", "السعودية", "اليابان", "البرازيل", "المستشفى", "المدرسة", "المطار", "السينما", "الشاطئ"]
};

let spyPlayers = [];
let spyCategory = "";
let secretWord = "";
let spyIndex = -1;
let revealStep = 0;
let questionPairs = [];
let currentPairIndex = 0;

function initSpyGame() {
    spyPlayers = [];
    renderSpySetup();
}

function renderSpySetup() {
    const container = document.getElementById('spy-content');
    let catOptions = Object.keys(spyCategories).map(cat => `<option value="${cat}">${cat}</option>`).join('');

    container.innerHTML = `
        <h3 style="margin-bottom:15px;">1. اختر الفئة وأضف أسماء اللاعبين (3 لاعبين على الأقل)</h3>
        <label style="display:block; margin-bottom:5px; color:var(--text-muted);">فئة الكلمة السرية:</label>
        <select id="spy-cat-select">${catOptions}</select>

        <div style="display:flex; gap:10px; margin-top:10px;">
            <input type="text" id="spy-player-input" placeholder="اكتب اسم اللاعب هنا..." onkeypress="if(event.key==='Enter') addSpyPlayer()">
            <button class="btn btn-success" onclick="addSpyPlayer()" style="margin:0; white-space:nowrap;">إضافة +</button>
        </div>

        <div id="spy-players-list" style="display:flex; flex-wrap:wrap; gap:8px; margin:15px 0;"></div>

        <div style="text-align:center; margin-top:20px;">
            <button class="btn btn-gold" onclick="startSpyRoles()">ابدأ توزيع الأدوار 🕵️‍♂️</button>
        </div>
    `;
    updateSpyPlayersUI();
}

function addSpyPlayer() {
    const input = document.getElementById('spy-player-input');
    const name = input.value.trim();
    if (name && !spyPlayers.includes(name)) {
        spyPlayers.push(name);
        input.value = "";
        updateSpyPlayersUI();
    }
}

function removeSpyPlayer(index) {
    spyPlayers.splice(index, 1);
    updateSpyPlayersUI();
}

function updateSpyPlayersUI() {
    const list = document.getElementById('spy-players-list');
    if (!list) return;
    list.innerHTML = spyPlayers.map((p, i) => `
        <span style="background:#1e293b; padding:8px 14px; border-radius:20px; border:1px solid #334155; display:inline-flex; align-items:center; gap:8px;">
            ${p} <b style="color:var(--danger); cursor:pointer;" onclick="removeSpyPlayer(${i})">×</b>
        </span>
    `).join('');
}

function startSpyRoles() {
    if (spyPlayers.length < 3) {
        alert("لازم تضيف 3 لاعبين على الأقل عشان تبدأ اللعبة!");
        return;
    }
    spyCategory = document.getElementById('spy-cat-select').value;
    const words = spyCategories[spyCategory];
    secretWord = words[Math.floor(Math.random() * words.length)];
    spyIndex = Math.floor(Math.random() * spyPlayers.length);
    revealStep = 0;

    renderSpyPassPhone();
}

function renderSpyPassPhone() {
    const container = document.getElementById('spy-content');
    const player = spyPlayers[revealStep];

    container.innerHTML = `
        <div style="text-align:center; padding:20px;">
            <span class="badge">الفئة: ${spyCategory}</span>
            <h2 style="font-size:1.8rem; margin:20px 0;">اعطِ الجهاز للاعب: <span style="color:var(--accent);">${player}</span></h2>
            <p style="color:var(--text-muted); margin-bottom:25px;">تأكد إن مفيش حد تاني باصص على الشاشة غيرك!</p>
            <button class="btn" onclick="revealSpyCard()">اضغط هنا لمعرفة دورك 👁️</button>
        </div>
    `;
}

function revealSpyCard() {
    const container = document.getElementById('spy-content');
    const isSpy = (revealStep === spyIndex);

    container.innerHTML = `
        <div style="text-align:center; padding:20px;">
            <div style="font-size:4rem; margin-bottom:10px;">${isSpy ? '🕵️‍♂️' : '🤫'}</div>
            <h2 style="font-size:1.8rem; color:${isSpy ? 'var(--danger)' : 'var(--accent)'}; margin-bottom:10px;">
                ${isSpy ? 'أنت الجاسوس (برا السالفة)!' : `الكلمة السرية هي: "${secretWord}"`}
            </h2>
            <p style="color:var(--text-muted); margin-bottom:25px;">
                ${isSpy ? 'حاول تفهم الموضوع من أسئلة أصحابك ومتخليش حد يشك فيك!' : 'اسأل أسئلة ذكية عشان تكشف الجاسوس من غير ما تحرق الكلمة!'}
            </p>
            <button class="btn btn-success" onclick="nextSpyReveal()">فهمت، اخفِ الشاشة 🙈</button>
        </div>
    `;
}

function nextSpyReveal() {
    revealStep++;
    if (revealStep < spyPlayers.length) {
        renderSpyPassPhone();
    } else {
        generateQuestionPairs();
    }
}

// توليد ترتيب الأسئلة المنظم (فلان يسأل فلان)
function generateQuestionPairs() {
    let shuffled = [...spyPlayers].sort(() => Math.random() - 0.5);
    questionPairs = [];
    for (let i = 0; i < shuffled.length; i++) {
        let asker = shuffled[i];
        let target = shuffled[(i + 1) % shuffled.length];
        questionPairs.push({ asker, target });
    }
    currentPairIndex = 0;
    renderQuestionTurn();
}

function renderQuestionTurn() {
    const container = document.getElementById('spy-content');
    const pair = questionPairs[currentPairIndex];

    container.innerHTML = `
        <div style="text-align:center; padding:20px;">
            <span class="badge">سؤال ${currentPairIndex + 1} من ${questionPairs.length}</span>
            <div style="background:#0f172a; padding:25px; border-radius:15px; margin:20px 0; border:1px solid #334155;">
                <h2 style="font-size:1.6rem; line-height:1.8;">
                    <span style="color:var(--gold);">${pair.asker}</span> 
                    يسأل 
                    <span style="color:var(--primary);">${pair.target}</span>
                </h2>
            </div>
            <button class="btn" onclick="nextQuestionTurn()">
                ${currentPairIndex + 1 < questionPairs.length ? 'السؤال اللي بعده ⬅' : 'انتهت الأسئلة! يلا نصوّت 🗳️'}
            </button>
        </div>
    `;
}

function nextQuestionTurn() {
    currentPairIndex++;
    if (currentPairIndex < questionPairs.length) {
        renderQuestionTurn();
    } else {
        renderSpyVote();
    }
}

function renderSpyVote() {
    const container = document.getElementById('spy-content');
    let voteButtons = spyPlayers.map((p, idx) => `
        <button class="option-btn" onclick="checkSpyVote(${idx})">🕵️‍♂️ ${p}</button>
    `).join('');

    container.innerHTML = `
        <div style="text-align:center;">
            <h2 style="margin-bottom:10px;">وقت التصويت! مين الجاسوس؟</h2>
            <p style="color:var(--text-muted); margin-bottom:20px;">اختاروا الشخص اللي اتفقتوا إنه الجاسوس:</p>
            <div class="grid-options">${voteButtons}</div>
        </div>
    `;
}

function checkSpyVote(votedIdx) {
    const container = document.getElementById('spy-content');
    const realSpyName = spyPlayers[spyIndex];

    if (votedIdx === spyIndex) {
        // كشفوه! دلوقتي فرصة الجاسوس الأخيرة يخمن الكلمة
        let otherWords = spyCategories[spyCategory].filter(w => w !== secretWord).sort(() => Math.random() - 0.5).slice(0, 5);
        let choices = [...otherWords, secretWord].sort(() => Math.random() - 0.5);

        let choiceBtns = choices.map(word => `
            <button class="option-btn" onclick="spyFinalGuess('${word}')">${word}</button>
        `).join('');

        container.innerHTML = `
            <div style="text-align:center;">
                <h2 style="color:var(--accent); margin-bottom:10px;">برافو! فعلاً ${realSpyName} هو الجاسوس! 🎯</h2>
                <p style="margin-bottom:20px;">بس لسه قدامه فرصة أخيرة.. يا <strong>${realSpyName}</strong> خمن الكلمة السرية عشان تكسب:</p>
                <div class="grid-options">${choiceBtns}</div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div style="text-align:center; padding:20px;">
                <div style="font-size:4rem;">😈</div>
                <h2 style="color:var(--danger); margin:15px 0;">تصويت غلط! الجاسوس كسب الجولة!</h2>
                <p style="font-size:1.2rem; margin-bottom:20px;">الجاسوس الحقيقي كان: <strong>${realSpyName}</strong>، والكلمة كانت: <strong>"${secretWord}"</strong></p>
                <button class="btn btn-gold" onclick="initSpyGame()">العب جولة جديدة 🔄</button>
            </div>
        `;
    }
}

function spyFinalGuess(guessedWord) {
    const container = document.getElementById('spy-content');
    const spyWon = (guessedWord === secretWord);

    container.innerHTML = `
        <div style="text-align:center; padding:20px;">
            <div style="font-size:4rem;">${spyWon ? '🕵️‍♂️👑' : '🎉🏆'}</div>
            <h2 style="color:${spyWon ? 'var(--gold)' : 'var(--accent)'}; margin:15px 0;">
                ${spyWon ? 'الجاسوس خمن الكلمة صح وخطف الفوز!' : 'الجاسوس خمن غلط! الفريق كسب الجولة!'}
            </h2>
            <p style="font-size:1.2rem; margin-bottom:20px;">الكلمة السرية كانت: <strong>"${secretWord}"</strong></p>
            <button class="btn btn-gold" onclick="initSpyGame()">العب جولة جديدة 🔄</button>
        </div>
    `;
}
