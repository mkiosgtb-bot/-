const SCHOOL_API_KEY = "AQ.Ab8RN6KUiC11wdoRIbVlgFlPZLnNQhmZf7CSdJvegebDYdpm9g";
const S_HOST = "https://generativelanguage.googleapis.com/v1beta/interactions";
const S_URL = "https://" + S_HOST + "/v1beta/models/gemini-2.5-flash:generateContent?key=" + SCHOOL_API_KEY;

const schoolGrades = {
    "المرحلة الابتدائية": [
        { id: "p1", name: "الصف الأول الابتدائي", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
        { id: "p2", name: "الصف الثاني الابتدائي", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
        { id: "p3", name: "الصف الثالث الابتدائي", subjects: ["لغة عربية", "رياضيات", "لغة إنجليزية"] },
        { id: "p4", name: "الصف الرابع الابتدائي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
        { id: "p5", name: "الصف الخامس الابتدائي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
        { id: "p6", name: "الصف السادس الابتدائي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] }
    ],
    "المرحلة الإعدادية": [
        { id: "m1", name: "الصف الأول الإعدادي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
        { id: "m2", name: "الصف الثاني الإعدادي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] },
        { id: "m3", name: "الصف الثالث الإعدادي", subjects: ["لغة عربية", "رياضيات", "علوم", "دراسات اجتماعية", "لغة إنجليزية"] }
    ],
    "المرحلة الثانوية": [
        { id: "s1", name: "الصف الأول الثانوي", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا"] },
        { id: "s2", name: "الصف الثاني الثانوي", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا"] },
        { id: "s3", name: "الصف الثالث الثانوي", subjects: ["لغة عربية", "رياضيات", "فيزياء", "كيمياء", "أحياء", "تاريخ", "جغرافيا"] }
    ]
};

let selectedGradeObj = null;
let selectedSubject = "";
let selectedDifficulty = "";
let currentSchoolQuestions = [];
let schoolQIndex = 0;
let schoolScore = 0;
let isSchoolLocked = false;
let askedSchoolHistory = [];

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

async function startSchoolQuiz(diff) {
    selectedDifficulty = diff;
    const container = document.getElementById('school-content');
    container.innerHTML = `
        <div style="text-align:center; padding:40px;">
            <div class="logo-pulse" style="font-size:3.5rem;">🧠</div>
            <h3 style="margin-top:15px;">جاري توليد أسئلة جديدة من منهج ${selectedSubject}...</h3>
            <p style="color:var(--text-muted);">(${selectedGradeObj.name} - مستوى ${diff})</p>
        </div>
    `;

    try {
        const avoidText = askedSchoolHistory.slice(-15).join(" | ");
        const prompt = `أنت معلم مصري خبير. اكتب 5 أسئلة اختيار من متعدد حقيقية ومبتكرة من المنهج المصري الفعلي لـ (${selectedGradeObj.name}) في مادة (${selectedSubject}) بمستوى صعوبة (${diff}).
        تجنب تكرار هذه الأسئلة: [${avoidText}].
        أرجع النتيجة بصيغة JSON Array فقط بدون أي كلام أو رموز إضافية بهذا الشكل بالضبط:
        [{"q": "نص السؤال", "options": ["اختيار1", "اختيار2", "اختيار3", "اختيار4"], "answer": 0}]`;

        const dynamicUrl = "https://" + S_HOST + "/v1beta/models/gemini-2.5-flash:generateContent?key=" + SCHOOL_API_KEY;
        const response = await fetch(dynamicUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const rawText = data.candidates[0].content.parts[0].text.replace(/```json|```/g, "").trim();
        currentSchoolQuestions = JSON.parse(rawText);
        currentSchoolQuestions.forEach(item => askedSchoolHistory.push(item.q));
    } catch (error) {
        currentSchoolQuestions = [
            { q: `حدث خطأ في الاتصال: (${error.message}) - تأكد من وضع المفتاح الصحيح والاتصال بالإنترنت.`, options: ["إعادة المحاولة", "تأكد من المفتاح", "تأكد من الإنترنت", "موافق"], answer: 0 }
        ];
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
        }, 1100);
    } else {
        selectedBtn.classList.add('wrong');
        correctBtn.classList.add('correct');
        setTimeout(() => {
            showSchoolResult(false);
        }, 1400);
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
