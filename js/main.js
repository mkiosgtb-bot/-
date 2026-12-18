// التحكم في شاشة التحميل الهادئة عند فتح الموقع
window.addEventListener('DOMContentLoaded', () => {
    let progress = 0;
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const subtitle = document.querySelector('.loader-subtitle');

    const loadingMessages = [
        "جاري تحضير بنك الأسئلة...",
        "تجهيز سلم المليون والذكاء...",
        "إعداد غرف التحدي والجاسوس...",
        "كل شيء جاهز للانطلاق!"
    ];

    // العداد يمشي بهدوء ونعومة (كل 45 ملي ثانية يزيد 1%)
    const interval = setInterval(() => {
        progress += 1;
        progressBar.style.width = progress + '%';
        progressText.innerText = progress + '%';

        // تغيير الرسالة التفاعلية حسب النسبة
        if (progress === 25) subtitle.innerText = loadingMessages[0];
        if (progress === 55) subtitle.innerText = loadingMessages[1];
        if (progress === 80) subtitle.innerText = loadingMessages[2];
        if (progress === 95) subtitle.innerText = loadingMessages[3];

        if (progress >= 100) {
            clearInterval(interval);
            // انتظار نصف ثانية بعد اكتمال 100% قبل الانتقال للشاشة الترحيبية
            setTimeout(() => {
                goToScreen('welcome-screen');
            }, 600);
        }
    }, 45);
});

// دالة التنقل بين الشاشات الرئيسية
function goToScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// دالة فتح اللعبة وتشغيل شاشة البداية الخاصة بها
function openGame(screenId) {
    goToScreen(screenId);
    if (screenId === 'school-screen' && typeof initSchoolGame === 'function') initSchoolGame();
    if (screenId === 'million-screen' && typeof initMillionGame === 'function') initMillionGame();
    if (screenId === 'party-screen' && typeof initPartyGame === 'function') initPartyGame();
    if (screenId === 'spy-screen' && typeof initSpyGame === 'function') initSpyGame();
}
