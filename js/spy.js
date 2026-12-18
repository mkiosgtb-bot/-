const spyCategories = {
    "حيوانات 🦁": ["أسد", "زرافة", "فيل", "بطريق", "تمساح", "كنغر", "دولفين", "نمر", "قرد", "غزال"],
    "أكلات ومشروبات 🍕": ["كشري", "بيتزا", "ملوخية", "شاورما", "محشي", "برجر", "فلافل", "كبسة", "مانجو", "قهوة"],
    "ملابس 👕": ["بنطلون جينز", "جاكيت", "قميص", "فستان", "كوتشي", "شراب", "كاب", "بدلة", "بيجامة", "نظارة شمس"],
    "أماكن ودول 🌍": ["الأهرامات", "برج إيفل", "السعودية", "اليابان", "البرازيل", "المستشفى", "المدرسة", "المطار", "السينما", "الشاطئ"]
};

let spyPlayers = [];
let spyScores = {};
let spyCategory = "";
let secretWord = "";
let spyIndex = -1;
let revealStep = 0;
let questionPairs = [];
let currentPairIndex = 0;

let votingStep = 0;
let playerVotes = [];
let spyCurrentRound = 1;
let spyMaxRounds = 3;

function initSpyGame() {
    spyPlayers = [];
    spyScores = {};
    spyCurrentRound = 1;
    spyMaxRounds = 3;
    renderSpySetup();
}

function renderSpySetup() {
    const container = document.getElementById('spy-content');
    let catOptions = Object.keys(spyCategories).map(cat => `<option value="${cat}">${cat}</option>`).join('');

    container.innerHTML = `
        <h3 style="margin-bottom:15px;">1. اختر الإعدادات وأضف أسماء اللاعبين (3 لاعبين على الأقل)</h3>
        
        <label style="display:block; margin-bottom:5px; color:var(--text-muted);">فئة الكلمة السرية:</label>
        <select id="spy-cat-select">${catOptions}</select>

        <label style="display:block; margin:12px 0 5px; color:var(--text-muted);">عدد الجولات:</label>
        <select id="spy-rounds-select">
            <option value="1">جولة واحدة</option>
            <option value="3" selected>3 جولات</option>
            <option value="4">4 جولات</option>
            <option value="5">5 جولات</option>
            <option value="7">7 جولات</option>
            <option value="10">10 جولات</option>
        </select>

        <div style="display:flex; gap:10px; margin-top:15px;">
            <input type="text" id="spy-player-input" placeholder="اكتب اسم اللاعب هنا..." onkeypress="if(event.key==='Enter') addSpyPlayer()">
            <button class="btn btn-success" onclick="addSpyPlayer()" style="margin:0; white-space:nowrap;">إضافة +</button>
        </div>

        <div id="spy-players-list" style="display:flex; flex-wrap:wrap; gap:8px; margin:15px 0;"></div>

        <div style="text-align:center; margin-top:20px;">
            <button class="btn btn-gold" onclick="startSpyMatch()">ابدأ المباراة 🕵️‍♂️</button>
        </div>
    `;
    updateSpyPlayersUI();
}
function addSpyPlayer() {
    const input = document.getElementById('spy-player-input');
    const name = input.value.trim();
    if (name && !spyPlayers.includes(name)) {
        spyPlayers.push(name);
        spyScores[name] = 0;
        input.value = "";
        updateSpyPlayersUI();
    }
}

function removeSpyPlayer(index) {
    const removedName = spyPlayers[index];
    delete spyScores[removedName];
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

function startSpyMatch() {
    if (spyPlayers.length < 3) {
        alert("لازم تضيف 3 لاعبين على الأقل عشان تبدأ اللعبة!");
        return;
    }
    spyCategory = document.getElementById('spy-cat-select').value;
    spyMaxRounds = parseInt(document.getElementById('spy-rounds-select').value, 10);
    spyCurrentRound = 1;
    spyPlayers.forEach(p => spyScores[p] = 0);
    startSpyRound();
}

function startSpyRound() {
    const words = spyCategories[spyCategory];
    secretWord = words[Math.floor(Math.random() * words.length)];
    spyIndex = Math.floor(Math.random() * spyPlayers.length);
    revealStep = 0;
    renderSpyPassPhone();
}

function getScoreboardHTML() {
    return `
        <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-bottom:15px; background:#0f172a; padding:10px; border-radius:12px;">
            ${spyPlayers.map(p => `
                <span style="background:#1e293b; padding:5px 12px; border-radius:8px; font-size:0.9rem;">
                    ${p}: <strong style="color:var(--gold);">${spyScores[p]} 🪙</strong>
                </span>
            `).join('')}
        </div>
    `;
}

function renderSpyPassPhone() {
    const container = document.getElementById('spy-content');
    const player = spyPlayers[revealStep];

    container.innerHTML = `
        ${getScoreboardHTML()}
        <div style="text-align:center; padding:15px;">
            <span class="badge">الجولة ${spyCurrentRound} من ${spyMaxRounds} | الفئة: ${spyCategory}</span>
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
        ${getScoreboardHTML()}
        <div style="text-align:center; padding:15px;">
            <span class="badge">سؤال ${currentPairIndex + 1} من ${questionPairs.length}</span>
            <div style="background:#0f172a; padding:25px; border-radius:15px; margin:20px 0; border:1px solid #334155;">
                <h2 style="font-size:1.6rem; line-height:1.8;">
                    <span style="color:var(--gold);">${pair.asker}</span> 
                    يسأل 
                    <span style="color:var(--primary);">${pair.target}</span>
                </h2>
            </div>
            <button class="btn" onclick="nextQuestionTurn()">
                ${currentPairIndex + 1 < questionPairs.length ? 'السؤال اللي بعده ⬅' : 'انتهت الأسئلة! يلا نصوّت فردي 🗳️'}
            </button>
        </div>
    `;
}

function nextQuestionTurn() {
    currentPairIndex++;
    if (currentPairIndex < questionPairs.length) {
        renderQuestionTurn();
    } else {
        votingStep = 0;
        playerVotes = [];
        renderIndividualVotePass();
    }
}

function renderIndividualVotePass() {
    const container = document.getElementById('spy-content');
    const voterName = spyPlayers[votingStep];

    container.innerHTML = `
        <div style="text-align:center; padding:20px;">
            <span class="badge">مرحلة التصويت الفردي (${votingStep + 1} / ${spyPlayers.length})</span>
            <h2 style="font-size:1.8rem; margin:20px 0;">اعطِ الجهاز لـ <span style="color:var(--gold);">${voterName}</span> عشان يصوّت سراً</h2>
            <p style="color:var(--text-muted); margin-bottom:25px;">ممنوع حد يشوف اختيارك!</p>
            <button class="btn btn-gold" onclick="renderIndividualVoteOptions()">أنا ${voterName}، افتح قائمة التصويت 🗳️</button>
        </div>
    `;
}

function renderIndividualVoteOptions() {
    const container = document.getElementById('spy-content');
    const voterName = spyPlayers[votingStep];

    let voteButtons = spyPlayers.map((p, idx) => {
        if (idx === votingStep) return '';
        return `<button class="option-btn" onclick="recordPlayerVote(${idx})">🕵️‍♂️ ${p}</button>`;
    }).join('');

    container.innerHTML = `
        <div style="text-align:center;">
            <h3 style="margin-bottom:10px;">يا <span style="color:var(--gold);">${voterName}</span>.. مين في دول هو الجاسوس؟</h3>
            <p style="color:var(--text-muted); margin-bottom:20px;">لو اخترت الجاسوس صح هتكسب 100 نقطة!</p>
            <div class="grid-options">${voteButtons}</div>
        </div>
    `;
}

function recordPlayerVote(suspectedIdx) {
    playerVotes.push({
        voterIndex: votingStep,
        voterName: spyPlayers[votingStep],
        suspectedIndex: suspectedIdx,
        suspectedName: spyPlayers[suspectedIdx]
    });

    votingStep++;
    if (votingStep < spyPlayers.length) {
        renderIndividualVotePass();
    } else {
        revealVotesAndSpyGuess();
    }
}function revealVotesAndSpyGuess() {
    const container = document.getElementById('spy-content');
    const realSpyName = spyPlayers[spyIndex];

    let votesSummaryHTML = playerVotes.map(v => {
        if (v.voterIndex === spyIndex) {
            return `<div style="padding:8px; color:var(--text-muted);">🕵️‍♂️ <strong>${v.voterName}</strong> (الجاسوس) موّه وصوّت لـ ${v.suspectedName}</div>`;
        }
        const isCorrect = (v.suspectedIndex === spyIndex);
        if (isCorrect) {
            spyScores[v.voterName] += 100;
        }
        return `
            <div style="padding:8px; border-bottom:1px solid #1e293b;">
                <strong>${v.voterName}</strong> اختار <strong>${v.suspectedName}</strong> 
                ${isCorrect ? '<span style="color:var(--accent); font-weight:bold;">✅ صح (+100 نقطة)</span>' : '<span style="color:var(--danger);">❌ غلط</span>'}
            </div>
        `;
    }).join('');

    let choices = [...spyCategories[spyCategory]].sort(() => Math.random() - 0.5);
    let choiceBtns = choices.map(word => `
        <button class="option-btn" onclick="handleSpyWordGuess('${word}')">${word}</button>
    `).join('');

    container.innerHTML = `
        <div style="text-align:center;">
            <h2 style="color:var(--danger); margin-bottom:10px;">الجاسوس الحقيقي هو: ${realSpyName} 🕵️‍♂️</h2>
            <div style="background:#0f172a; padding:15px; border-radius:12px; margin-bottom:20px; text-align:right;">
                ${votesSummaryHTML}
            </div>

            <div style="background:#1e293b; padding:15px; border-radius:12px; border:2px solid var(--gold);">
                <h3 style="color:var(--gold); margin-bottom:8px;">دور الجاسوس (${realSpyName}) الآن!</h3>
                <p style="margin-bottom:15px;">اختار الكلمة اللي طلعت لباقي اللاعبين عشان تاخد <strong>100 نقطة</strong>:</p>
                <div class="grid-options">${choiceBtns}</div>
            </div>
        </div>
    `;
}

function handleSpyWordGuess(guessedWord) {
    const container = document.getElementById('spy-content');
    const realSpyName = spyPlayers[spyIndex];
    const spyGuessedRight = (guessedWord === secretWord);

    if (spyGuessedRight) {
        spyScores[realSpyName] += 100;
    }

    const isLastRound = (spyCurrentRound >= spyMaxRounds);

    container.innerHTML = `
        <div style="text-align:center; padding:15px;">
            <div style="font-size:3.5rem; margin-bottom:10px;">${spyGuessedRight ? '🎯🕵️‍♂️' : '💥'}</div>
            <h2 style="color:${spyGuessedRight ? 'var(--gold)' : 'var(--danger)'}; margin-bottom:10px;">
                ${spyGuessedRight ? `عاش يا ${realSpyName}! اخترت الكلمة صح وأخدت 100 نقطة!` : `للأسف اختيار غلط يا ${realSpyName}! مخدتش نقط.`}
            </h2>
            <p style="font-size:1.2rem; margin-bottom:20px;">الكلمة السرية كانت: <strong style="color:var(--accent);">"${secretWord}"</strong></p>
            
            ${getScoreboardHTML()}

            <button class="btn btn-gold" onclick="${isLastRound ? 'showSpyFinalWinner()' : 'nextSpyRound()'}">
                ${isLastRound ? 'عرض النتيجة النهائية والفائز 🏆' : 'الجولة اللي بعدها ⬅'}
            </button>
        </div>
    `;
}

function nextSpyRound() {
    spyCurrentRound++;
    startSpyRound();
}

function showSpyFinalWinner() {
    const container = document.getElementById('spy-content');
    const sortedPlayers = [...spyPlayers].sort((a, b) => spyScores[b] - spyScores[a]);

    let rankingHTML = sortedPlayers.map((p, idx) => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:#0f172a; padding:15px 20px; border-radius:12px; margin-bottom:10px; border:2px solid ${idx === 0 ? 'var(--gold)' : '#1e293b'};">
            <span style="font-size:1.2rem; font-weight:bold;">
                ${idx === 0 ? '👑 الفائز:' : `#${idx + 1}`} ${p}
            </span>
            <span style="font-size:1.3rem; font-weight:900; color:var(--gold);">${spyScores[p]} نقطة</span>
        </div>
    `).join('');

    container.innerHTML = `
        <div style="text-align:center; margin-bottom:20px;">
            <div style="font-size:4rem;">🏆</div>
            <h2>انتهت الجولات (${spyMaxRounds})! الترتيب النهائي للنقاط:</h2>
        </div>
        ${rankingHTML}
        <div style="text-align:center; margin-top:25px;">
            <button class="btn btn-gold" onclick="initSpyGame()">العب مباراة جديدة 🔄</button>
        </div>
    `;
}
