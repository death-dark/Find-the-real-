// بيانات الأسئلة
const questions = {
    easy: [
        {
            id: 1,
            type: "خبر",
            content: "شرب 8 أكواب من الماء يومياً ضروري لصحة الإنسان.",
            image: "",
            answer: "fake", // حقيقي أو مزيف
            explanation: "لا يوجد دليل علمي قاطع على ضرورة شرب 8 أكواب من الماء يومياً. احتياجات الجسم تختلف حسب الوزن والنشاط والمناخ.",
            commonMistake: "الاعتقاد بأن هناك كمية ثابتة من الماء يجب شربها يومياً للجميع.",
            factCheckTips: "التحقق من المصادر العلمية الموثوقة مثل منظمة الصحة العالمية أو المجلات الطبية المحكمة.",
            hint: "فكر في اختلاف احتياجات الأجسام من الماء حسب عدة عوامل."
        },
        {
            id: 2,
            type: "صورة",
            content: "هذه الصورة التقطت من محطة الفضاء الدولية وتظهر انحناء الأرض بوضوح.",
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            answer: "real",
            explanation: "الصور الحقيقية الملتقطة من محطة الفضاء الدولية تظهر بالفعل انحناء الأرض، وهذه إحدى الطرق التي تؤكد أن الأرض كروية.",
            commonMistake: "الاعتقاد بأن الصور التي تظهر انحناء الأرض مفبركة.",
            factCheckTips: "مقارنة الصورة مع الصور الرسمية لوكالات الفضاء مثل ناسا.",
            hint: "فكر في الصور الرسمية التي نشرتها وكالات الفضاء العالمية."
        },
        {
            id: 3,
            type: "معلومة",
            content: "الليمون يحتوي على فيتامين C أكثر من البرتقال.",
            answer: "real",
            explanation: "صحيح، الليمون يحتوي على حوالي 53 ملغ من فيتامين C لكل 100 جرام، بينما البرتقال يحتوي على حوالي 45 ملغ.",
            commonMistake: "الاعتقاد بأن البرتقال هو أغنى مصدر طبيعي بفيتامين C.",
            factCheckTips: "الرجوع إلى قواعد البيانات الغذائية الموثوقة مثل قاعدة بيانات USDA.",
            hint: "تحقق من القيم الغذائية للفواكه الحمضية المختلفة."
        },
        {
            id: 4,
            type: "خبر",
            content: "القهوة تسبب الجفاف للجسم.",
            answer: "fake",
            explanation: "بينما الكافيين مدر للبول، فإن الكمية الموجودة في فنجان القهوة لا تسبب جفافاً للجسم. الجسم يعتاد على الكافيين مع الاستهلاك المنتظم.",
            commonMistake: "الاعتقاد بأن المشروبات التي تحتوي على كافيين تسبب الجفاف.",
            factCheckTips: "البحث عن الدراسات العلمية حول تأثير الكافيين على توازن السوائل.",
            hint: "فكر في عدد الأشخاص الذين يشربون القهوة بانتظام دون مشاكل جفاف."
        },
        {
            id: 5,
            type: "صورة",
            content: "هذه صورة حقيقية لكوكب المريخ التقطها المسبار كيوريوسيتي.",
            image: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            answer: "fake",
            explanation: "هذه صورة أرضية التقطت في صحراء وادي رم بالأردن، وليس على كوكب المريخ. تضاريس وادي رم تشبه تضاريس المريخ.",
            commonMistake: "تصديق أي صورة صحراوية حمراء بأنها من المريخ.",
            factCheckTips: "التحقق من مصدر الصورة وبياناتها الوصفية (metadata).",
            hint: "الأرض تحتوي على أماكن تشبه تضاريس الكواكب الأخرى."
        }
    ],
    medium: [
        {
            id: 6,
            type: "خبر",
            content: "دراسة: استخدام الهواتف الذكية قبل النوم لا يؤثر على جودة النوم.",
            answer: "fake",
            explanation: "الضوء الأزرق المنبعث من الشاشات يؤخر إفراز الميلاتونين (هرمون النوم)، مما يؤثر سلباً على جودة النوم.",
            commonMistake: "التقليل من تأثير التكنولوجيا على الصحة البدنية.",
            factCheckTips: "البحث عن الدراسات العلمية المنشورة في مجلات محكمة حول تأثير الضوء الأزرق على النوم.",
            hint: "فكر في تجربتك الشخصية عند استخدام الهاتف قبل النوم."
        },
        {
            id: 7,
            type: "معلومة",
            content: "الذباب يعيش فقط 24 ساعة.",
            answer: "fake",
            explanation: "هذه معلومة خاطئة، فمتوسط عمر الذبابة المنزلية هو 28 يوم، وذبابة الفاكهة تعيش حوالي 40-50 يوم.",
            commonMistake: "تصديق المعلومات الشائعة دون التحقق منها علمياً.",
            factCheckTips: "الرجوع إلى المراجع العلمية في علم الحشرات.",
            hint: "هل رأيت ذبابة تموت بعد يوم واحد من ظهورها؟"
        },
        {
            id: 8,
            type: "صورة",
            content: "هذه صورة لمومياء مصرية مع هاتف ذكي في يدها.",
            image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            answer: "fake",
            explanation: "الصورة مفبركة بواسطة الفوتوشوب، وهي من أشهر الصور المزيفة المنتشرة على الإنترنت.",
            commonMistake: "تصديق الصور الغريبة دون التفكير في منطقية الموقف.",
            factCheckTips: "البحث عن الصورة الأصلية باستخدام البحث العكسي عن الصور.",
            hint: "فكر في التطور التكنولوجي وزمن الحضارة المصرية القديمة."
        },
        {
            id: 9,
            type: "خبر",
            content: "القراءة في ضوء خافت تضر بالعينين بشكل دائم.",
            answer: "fake",
            explanation: "القراءة في ضوء خافت قد تسبب إجهاداً مؤقتاً للعينين، لكنها لا تسبب ضرراً دائماً أو فقداناً للبصر.",
            commonMistake: "الاعتقاد بأن إجهاد العين المؤقت هو ضرر دائم.",
            factCheckTips: "التحقق من آراء أطباء العيون والمصادر الطبية الموثوقة.",
            hint: "فكر في كيفية قراءة الناس قبل اختراع الكهرباء."
        },
        {
            id: 10,
            type: "معلومة",
            content: "الخفافيش عمياء ولا تستطيع الرؤية.",
            answer: "fake",
            explanation: "معظم أنواع الخفافيش لديها عيون وتستطيع الرؤية، خاصة الخفافيش الكبيرة. وتعتمد على نظام السونار (الموجات فوق الصوتية) للتنقل في الظلام.",
            commonMistake: "تعميم خاصية نوع واحد من الخفافيش على جميع الأنواع.",
            factCheckTips: "البحث في المراجع العلمية عن خصائص الخفافيش.",
            hint: "الحيوانات تتكيف مع بيئاتها بطرق مختلفة."
        }
    ],
    hard: [
        {
            id: 11,
            type: "خبر",
            content: "دراسة: الأشخاص الذين يتناولون الشوكولاتة الداكنة بانتظام يعيشون أطول من غيرهم.",
            answer: "real",
            explanation: "دراسات عدة ربطت بين تناول الشوكولاتة الداكنة الغنية بمضادات الأكسدة وانخفاض خطر الإصابة بأمراض القلب، مما قد يساهم في إطالة العمر.",
            commonMistake: "اعتبار كل الدراسات حول فوائد الأطعمة غير موثوقة.",
            factCheckTips: "البحث عن الدراسات المنشورة في مجلات طبية محكمة والتمييز بين الارتباط والسببية.",
            hint: "الشوكولاتة الداكنة تحتوي على مركبات مفيدة معروفة."
        },
        {
            id: 12,
            type: "معلومة",
            content: "الدماغ البشري يستخدم فقط 10% من طاقته الكلية.",
            answer: "fake",
            explanation: "هذه خرافة منتشرة. تقنيات التصوير الدماغي تظهر أن معظم مناطق الدماغ نشطة حتى أثناء الراحة.",
            commonMistake: "تصديق الخرافات العلمية الشائعة دون التحقق منها.",
            factCheckTips: "الرجوع إلى مصادر علم الأعصاب الموثوقة.",
            hint: "فكر في التطور البيولوجي وكفاءة الجسم البشري."
        },
        {
            id: 13,
            type: "صورة",
            content: "هذه صورة حقيقية لشلال تحت الماء في موريشيوس.",
            image: "https://images.unsplash.com/photo-1589820296152-fd28d8a8b9f7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            answer: "real",
            explanation: "هذه الظاهرة الطبيعية في موريشيوس تنتج عن ترسبات الرمال والمعادن التي تعطي انطباعاً بوجود شلال تحت الماء.",
            commonMistake: "رفض الصور غير المألوفة باعتبارها مزيفة.",
            factCheckTips: "البحث عن الظواهر الطبيعية النادرة في المصادر الجغرافية الموثوقة.",
            hint: "الطبيعة تحتوي على العديد من الظواهر البصرية المدهشة."
        },
        {
            id: 14,
            type: "خبر",
            content: "القهوة يمكن أن تقلل من خطر الإصابة بمرض السكري من النوع الثاني.",
            answer: "real",
            explanation: "أظهرت عدة دراسات أن تناول القهوة بانتظام يرتبط بانخفاض خطر الإصابة بمرض السكري من النوع الثاني، ربما بسبب مضادات الأكسدة فيها.",
            commonMistake: "تعميم السلبيات دون النظر إلى الفوائد المحتملة.",
            factCheckTips: "التحقق من الدراسات الطبية طويلة المدى حول العلاقة بين القهوة والأمراض.",
            hint: "العديد من الأطعمة والمشروبات لها تأثيرات متنوعة على الصحة."
        },
        {
            id: 15,
            type: "معلومة",
            content: "تستطيع البطاريق الطيران لمسافات قصيرة.",
            answer: "fake",
            explanation: "البطاريق لا تستطيع الطيران على الإطلاق. زعانفها متكيفة للسباحة وليس للطيران.",
            commonMistake: "الخلط بين الطيور القادرة على الطيران والطيور الأخرى.",
            factCheckTips: "الرجوع إلى المراجع العلمية عن طيور البطريق وخصائصها.",
            hint: "فكر في الشكل الجسدي للبطريق وبيئته الطبيعية."
        }
    ]
};

// متغيرات اللعبة
let currentDifficulty = 'easy';
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let totalTime = 0;
let gameQuestions = [];
let timerInterval;
let timeLeft = 30;
let gameActive = false;

// عناصر DOM
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const resultScreen = document.getElementById('resultScreen');
const endScreen = document.getElementById('endScreen');
const startGameBtn = document.getElementById('startGame');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const scoreElement = document.getElementById('score');
const currentQuestionElement = document.getElementById('currentQuestion');
const totalQuestionsElement = document.getElementById('totalQuestions');
const progressFill = document.getElementById('progressFill');
const timerElement = document.getElementById('timer');
const questionContent = document.getElementById('questionContent');
const questionImage = document.getElementById('questionImage');
const typeIndicator = document.getElementById('typeIndicator');
const realBtn = document.getElementById('realBtn');
const fakeBtn = document.getElementById('fakeBtn');
const hintBtn = document.getElementById('hintBtn');
const nextBtn = document.getElementById('nextBtn');
const correctResult = document.getElementById('correctResult');
const wrongResult = document.getElementById('wrongResult');
const explanationText = document.getElementById('explanationText');
const commonMistakeText = document.getElementById('commonMistakeText');
const factCheckTips = document.getElementById('factCheckTips');
const continueBtn = document.getElementById('continueBtn');
const retryBtn = document.getElementById('retryBtn');
const finalScore = document.getElementById('finalScore');
const maxScore = document.getElementById('maxScore');
const scorePercentage = document.getElementById('scorePercentage');
const correctAnswersElement = document.getElementById('correctAnswers');
const wrongAnswersElement = document.getElementById('wrongAnswers');
const averageTimeElement = document.getElementById('averageTime');
const rankTitle = document.getElementById('rankTitle');
const rankDescription = document.getElementById('rankDescription');
const rankIcon = document.getElementById('rankIcon');
const improvementTips = document.getElementById('improvementTips');
const playAgainBtn = document.getElementById('playAgainBtn');
const shareBtn = document.getElementById('shareBtn');
const hintModal = document.getElementById('hintModal');
const hintText = document.getElementById('hintText');
const closeHint = document.getElementById('closeHint');

// تعريف الألقاب والتقييمات
const ranks = [
    {
        minScore: 0,
        maxScore: 40,
        title: "😅 سهل الخداع",
        icon: "fa-meh",
        description: "أنت تميل إلى تصديق ما تراه أو تقرأه بسرعة. حاول أن تكون أكثر تشككاً وتحققاً من المعلومات قبل تصديقها."
    },
    {
        minScore: 41,
        maxScore: 70,
        title: "🧠 محلل ذكي",
        icon: "fa-user",
        description: "لديك قدرة جيدة على التحليل والتفكير النقدي، لكن يمكنك تطوير مهاراتك أكثر بالتعمق في التحقق من المصادر."
    },
    {
        minScore: 71,
        maxScore: 90,
        title: "🕵️‍♂️ محقق محترف",
        icon: "fa-user-secret",
        description: "ممتاز! أنت قادر على التمييز بين الحقائق والمعلومات المضللة بدرجة عالية. لديك عقلية نقدية متطورة."
    },
    {
        minScore: 91,
        maxScore: 100,
        title: "🧠💎 خبير التفكير النقدي",
        icon: "fa-crown",
        description: "رائع! أنت خبير في اكتشاف المعلومات المضللة. مهاراتك في التحليل والتفكير النقدي استثنائية."
    }
];

// نصائح للتحسين
const improvementTipsList = [
    "تحقق دائمًا من مصدر المعلومة وسمعة الناشر",
    "انتبه للغة العاطفية المبالغ فيها والعناوين الجاذبة للانتباه",
    "ابحث عن المصادر الأصلية للمعلومات قبل نشرها",
    "استخدم أدوات التحقق من الحقائق الموثوقة",
    "تعلم كيفية إجراء البحث العكسي عن الصور لاكتشاف التلاعب",
    "انتبه لتواريخ النشر، فالمعلومات القديمة قد لا تكون دقيقة حالياً",
    "تفقد ما إذا كانت المعلومات مدعومة بأدلة وشواهد",
    "احذر من المعلومات التي تتفق مع تحيزاتك المسبقة"
];

// اختيار مستوى الصعوبة
difficultyBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        difficultyBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentDifficulty = this.getAttribute('data-level');
    });
});

// بدء اللعبة
startGameBtn.addEventListener('click', startGame);

function startGame() {
    // إعادة تعيين المتغيرات
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    totalTime = 0;
    gameActive = true;
    
    // اختيار الأسئلة حسب الصعوبة
    gameQuestions = [...questions[currentDifficulty]];
    
    // خلط الأسئلة عشوائياً
    gameQuestions = shuffleArray(gameQuestions);
    
    // تحديث واجهة اللعبة
    scoreElement.textContent = score;
    totalQuestionsElement.textContent = gameQuestions.length;
    
    // تبديل الشاشات
    startScreen.classList.remove('active');
    gameScreen.classList.add('active');
    resultScreen.classList.remove('active');
    endScreen.classList.remove('active');
    
    // تحميل السؤال الأول
    loadQuestion();
}

// تحميل السؤال
function loadQuestion() {
    if (currentQuestionIndex >= gameQuestions.length) {
        endGame();
        return;
    }
    
    const question = gameQuestions[currentQuestionIndex];
    
    // تحديث واجهة السؤال
    questionContent.innerHTML = `<p>${question.content}</p>`;
    typeIndicator.textContent = question.type;
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    
    // تحديث شريط التقدم
    const progressPercentage = ((currentQuestionIndex + 1) / gameQuestions.length) * 100;
    progressFill.style.width = `${progressPercentage}%`;
    
    // عرض الصورة إذا كانت موجودة
    if (question.image) {
        questionImage.src = question.image;
        questionImage.style.display = 'block';
    } else {
        questionImage.style.display = 'none';
    }
    
    // إعادة تعيين الأزرار
    realBtn.disabled = false;
    fakeBtn.disabled = false;
    realBtn.style.opacity = '1';
    fakeBtn.style.opacity = '1';
    nextBtn.disabled = true;
    
    // إعادة تعيين المؤقت
    resetTimer();
    startTimer();
    
    // تعيين نص التلميح
    hintText.textContent = question.hint;
}

// خلط المصفوفة عشوائياً
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffched[j], shuffled[i]];
    }
    return shuffled;
}

// المؤقت
function startTimer() {
    timeLeft = 30;
    timerElement.textContent = timeLeft;
    
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    timerElement.textContent = timeLeft;
}

function handleTimeout() {
    // عند انتهاء الوقت، تعتبر الإجابة خاطئة
    realBtn.disabled = true;
    fakeBtn.disabled = true;
    
    // إظهار النتيجة
    showResult(false, gameQuestions[currentQuestionIndex]);
}

// اختيار الإجابة
realBtn.addEventListener('click', () => checkAnswer('real'));
fakeBtn.addEventListener('click', () => checkAnswer('fake'));

function checkAnswer(userAnswer) {
    clearInterval(timerInterval);
    
    const question = gameQuestions[currentQuestionIndex];
    const isCorrect = userAnswer === question.answer;
    
    // تحديث الإحصائيات
    if (isCorrect) {
        correctAnswers++;
        score += calculateScore(timeLeft);
    } else {
        wrongAnswers++;
    }
    
    totalTime += (30 - timeLeft);
    
    // تحديث النقاط
    scoreElement.textContent = score;
    
    // تعطيل أزرار الإجابة
    realBtn.disabled = true;
    fakeBtn.disabled = true;
    nextBtn.disabled = false;
    
    // إظهار النتيجة
    showResult(isCorrect, question);
}

// حساب النقاط بناءً على الوقت
function calculateScore(timeLeft) {
    // المزيد من النقاط للإجابات الأسرع
    if (timeLeft > 20) return 20;
    if (timeLeft > 10) return 15;
    return 10;
}

// إظهار نتيجة السؤال
function showResult(isCorrect, question) {
    // إخفاء شاشة اللعبة وإظهار شاشة النتيجة
    gameScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    // عرض الرسالة المناسبة
    if (isCorrect) {
        correctResult.style.display = 'block';
        wrongResult.style.display = 'none';
    } else {
        correctResult.style.display = 'none';
        wrongResult.style.display = 'block';
    }
    
    // عرض التفاصيل
    explanationText.textContent = question.explanation;
    commonMistakeText.textContent = question.commonMistake;
    factCheckTips.textContent = question.factCheckTips;
}

// الزر التالي
nextBtn.addEventListener('click', nextQuestion);
continueBtn.addEventListener('click', nextQuestion);

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < gameQuestions.length) {
        resultScreen.classList.remove('active');
        gameScreen.classList.add('active');
        loadQuestion();
    } else {
        endGame();
    }
}

// إعادة المحاولة
retryBtn.addEventListener('click', () => {
    resultScreen.classList.remove('active');
    gameScreen.classList.add('active');
    loadQuestion();
});

// نافذة التلميح
hintBtn.addEventListener('click', () => {
    hintModal.classList.add('active');
});

closeHint.addEventListener('click', () => {
    hintModal.classList.remove('active');
});

// إغلاق نافذة التلميح بالنقر خارجها
window.addEventListener('click', (e) => {
    if (e.target === hintModal) {
        hintModal.classList.remove('active');
    }
});

// إنهاء اللعبة
function endGame() {
    gameActive = false;
    clearInterval(timerInterval);
    
    // حساب النتائج
    const totalQuestions = gameQuestions.length;
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    // تحديث واجهة النهاية
    finalScore.textContent = score;
    maxScore.textContent = totalQuestions * 20; // أقصى نقاط ممكنة
    scorePercentage.textContent = `${percentage}%`;
    correctAnswersElement.textContent = correctAnswers;
    wrongAnswersElement.textContent = wrongAnswers;
    
    const avgTime = totalQuestions > 0 ? Math.round(totalTime / totalQuestions) : 0;
    averageTimeElement.textContent = `${avgTime} ثانية`;
    
    // تحديد اللقب
    const rank = getRank(percentage);
    rankTitle.textContent = rank.title;
    rankIcon.className = `fas ${rank.icon}`;
    rankDescription.textContent = rank.description;
    
    // إظهار نصائح للتحسين
    let tipsHTML = '';
    const tipsCount =