/* -------------------------------------------------------------
   PulseHealth JS Logic Controller
   Features: 20-Question Survey Database, Scoring, Recommendations
   ------------------------------------------------------------- */

// 1. Question Database
const QUESTIONS = [
    // Category 0: Fitness (Physical Activity)
    {
        category: "Fitness",
        categoryIndex: 0,
        text: "How often do you engage in moderate-to-vigorous physical activity (e.g., brisk walking, running, cycling, swimming) per week?",
        options: [
            { text: "Rarely or never", score: 0 },
            { text: "1-2 times a week", score: 1 },
            { text: "3-4 times a week", score: 2 },
            { text: "5 or more times a week", score: 3 }
        ]
    },
    {
        category: "Fitness",
        categoryIndex: 0,
        text: "How much time do you spend sitting or being sedentary during a typical day?",
        options: [
            { text: "More than 8 hours", score: 0 },
            { text: "6-8 hours", score: 1 },
            { text: "4-6 hours", score: 2 },
            { text: "Less than 4 hours", score: 3 }
        ]
    },
    {
        category: "Fitness",
        categoryIndex: 0,
        text: "Do you incorporate strength/resistance training (e.g., weights, bodyweight exercises) into your routine?",
        options: [
            { text: "Never", score: 0 },
            { text: "Occasionally (1-2 times a month)", score: 1 },
            { text: "Regularly (1-2 times a week)", score: 2 },
            { text: "Consistently (3 or more times a week)", stroke: 3, score: 3 }
        ]
    },
    {
        category: "Fitness",
        categoryIndex: 0,
        text: "How do you feel physically after mild physical exertion (e.g., climbing 2 flights of stairs)?",
        options: [
            { text: "Completely exhausted and out of breath", score: 0 },
            { text: "Moderately tired and breathing heavily", score: 1 },
            { text: "Slightly winded but recover quickly", score: 2 },
            { text: "Energized and unaffected", score: 3 }
        ]
    },

    // Category 1: Nutrition
    {
        category: "Nutrition",
        categoryIndex: 1,
        text: "How many servings of fruits and vegetables do you consume on a typical day?",
        options: [
            { text: "None or less than 1 serving", score: 0 },
            { text: "1-2 servings", score: 1 },
            { text: "3-4 servings", score: 2 },
            { text: "5 or more servings", score: 3 }
        ]
    },
    {
        category: "Nutrition",
        categoryIndex: 1,
        text: "How often do you consume processed foods, fast food, or sugary snacks/drinks?",
        options: [
            { text: "Daily or multiple times a day", score: 0 },
            { text: "3-5 times a week", score: 1 },
            { text: "1-2 times a week", score: 2 },
            { text: "Rarely or never", score: 3 }
        ]
    },
    {
        category: "Nutrition",
        categoryIndex: 1,
        text: "What is your primary source of hydration throughout the day?",
        options: [
            { text: "Sugary sodas, energy drinks, or artificial juices", score: 0 },
            { text: "Caffeinated drinks (coffee/tea) or diet sodas", score: 1 },
            { text: "Water, but only when I feel actively thirsty", score: 2 },
            { text: "Plentiful water, consistently throughout the day", score: 3 }
        ]
    },
    {
        category: "Nutrition",
        categoryIndex: 1,
        text: "How regularly do you skip major meals (breakfast, lunch, or dinner) or experience overeating?",
        options: [
            { text: "Almost daily", score: 0 },
            { text: "Frequently (3-4 times a week)", score: 1 },
            { text: "Occasionally (1-2 times a week)", score: 2 },
            { text: "Rarely or never", score: 3 }
        ]
    },

    // Category 2: Sleep
    {
        category: "Sleep",
        categoryIndex: 2,
        text: "How many hours of sleep do you get on an average night?",
        options: [
            { text: "Less than 5 hours", score: 0 },
            { text: "5-6 hours", score: 1 },
            { text: "9+ hours (oversleeping) or highly fragmented sleep", score: 1 },
            { text: "7-8 hours of restful sleep", score: 3 }
        ]
    },
    {
        category: "Sleep",
        categoryIndex: 2,
        text: "How often do you wake up feeling refreshed and well-rested?",
        options: [
            { text: "Rarely or never", score: 0 },
            { text: "A few times a month", score: 1 },
            { text: "Most days of the week", score: 2 },
            { text: "Every single day", score: 3 }
        ]
    },
    {
        category: "Sleep",
        categoryIndex: 2,
        text: "What is your typical screen-time habit in the hour leading up to sleep?",
        options: [
            { text: "Active screen use (social media, gaming, working) until closing eyes", score: 0 },
            { text: "Watching TV or streaming videos in bed", score: 1 },
            { text: "Limited screen use, mostly winding down", score: 2 },
            { text: "No screen time; reading, meditating, or quiet relaxing instead", score: 3 }
        ]
    },
    {
        category: "Sleep",
        categoryIndex: 2,
        text: "Do you experience difficulty falling asleep or staying asleep during the night?",
        options: [
            { text: "Yes, almost every night", score: 0 },
            { text: "Frequently (3-4 times a week)", score: 1 },
            { text: "Occasionally (1-2 times a week)", score: 2 },
            { text: "Rarely or never", score: 3 }
        ]
    },

    // Category 3: Mind
    {
        category: "Mind",
        categoryIndex: 3,
        text: "How would you rate your average daily stress level?",
        options: [
            { text: "Extremely high; I feel overwhelmed constantly", score: 0 },
            { text: "Moderate to high; I struggle to manage it at times", score: 1 },
            { text: "Manageable; I experience stress but cope well", score: 2 },
            { text: "Low; I feel calm and balanced", score: 3 }
        ]
    },
    {
        category: "Mind",
        categoryIndex: 3,
        text: "How often do you take time for relaxation, mindfulness, or hobbies that make you happy?",
        options: [
            { text: "Rarely or never", score: 0 },
            { text: "Once or twice a month", score: 1 },
            { text: "A few times a week", score: 2 },
            { text: "Every day", score: 3 }
        ]
    },
    {
        category: "Mind",
        categoryIndex: 3,
        text: "How connected do you feel to a supportive network of friends, family, or community?",
        options: [
            { text: "Very isolated; I have no one to rely on", score: 0 },
            { text: "Somewhat isolated; I have limited support", score: 1 },
            { text: "Moderately connected; I have people I can talk to", score: 2 },
            { text: "Highly connected; I feel strongly supported", score: 3 }
        ]
    },
    {
        category: "Mind",
        categoryIndex: 3,
        text: "How often do you experience persistent feelings of anxiety, sadness, or hopelessness?",
        options: [
            { text: "Almost constantly", score: 0 },
            { text: "Frequently (several times a week)", score: 1 },
            { text: "Occasionally (a few times a month)", score: 2 },
            { text: "Rarely or never", score: 3 }
        ]
    },

    // Category 4: Lifestyle
    {
        category: "Lifestyle",
        categoryIndex: 4,
        text: "What are your habits regarding tobacco, vaping, or excessive alcohol consumption?",
        options: [
            { text: "Regular user of tobacco/vape or frequent heavy alcohol consumption", score: 0 },
            { text: "Occasional user or moderate alcohol consumption", score: 1 },
            { text: "Former user, or very rare consumption", score: 2 },
            { text: "Non-user; completely avoid tobacco and limit/avoid alcohol", score: 3 }
        ]
    },
    {
        category: "Lifestyle",
        categoryIndex: 4,
        text: "How regularly do you undergo routine health check-ups (e.g., annual physicals, dental visits, blood work)?",
        options: [
            { text: "I haven't seen a doctor or dentist in years", score: 0 },
            { text: "Only when I am actively sick or in pain", score: 1 },
            { text: "Somewhat regularly, but skip years occasionally", score: 2 },
            { text: "Consistently on an annual or recommended basis", score: 3 }
        ]
    },
    {
        category: "Lifestyle",
        categoryIndex: 4,
        text: "How mindful are you of your posture and physical ergonomics during daily tasks?",
        options: [
            { text: "Not at all; I often slouch or experience pain from poor setup", score: 0 },
            { text: "Rarely mindful; I notice discomfort before correcting it", score: 1 },
            { text: "Moderately mindful; I try to maintain good posture and take breaks", score: 2 },
            { text: "Highly mindful; I use ergonomic setups and stretch/move frequently", score: 3 }
        ]
    },
    {
        category: "Lifestyle",
        categoryIndex: 4,
        text: "How would you describe your daily exposure to natural sunlight and fresh air?",
        options: [
            { text: "Minimal; I spend almost all day indoors with artificial light", score: 0 },
            { text: "Occasional; brief exposure during commutes", score: 1 },
            { text: "Moderate; 15-30 minutes of outdoor time daily", score: 2 },
            { text: "Excellent; 30+ minutes of direct sunlight and fresh air daily", score: 3 }
        ]
    }
];

// Recommendations Mapping
const RECOMMENDATIONS = {
    0: {
        title: "Physical Activity & Fitness",
        icon: `<svg class="rec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
        low: {
            headline: "Build a Foundation of Movement",
            text: "Your current physical activity levels are low. Focusing on simple daily movement will yield the highest benefit. Avoid sitting for prolonged periods.",
            actions: [
                "Start with a 10-15 minute daily walk at a comfortable pace.",
                "Set a timer to stand up, stretch, or walk around for 2 minutes every hour.",
                "Focus on consistency rather than intensity; forming the habit is step one."
            ]
        },
        medium: {
            headline: "Enhance Consistency and Strength",
            text: "You are moderately active. Taking your fitness to the next level will improve heart health, metabolic rate, and bone density.",
            actions: [
                "Aim for at least 150 minutes of moderate cardiovascular activity weekly (e.g., 30 mins, 5 days a week).",
                "Incorporate 2 dedicated resistance training sessions per week focusing on major muscle groups.",
                "Take the stairs whenever possible and increase functional daily steps."
            ]
        },
        optimal: {
            headline: "Optimize Performance & Recovery",
            text: "Your fitness habits are outstanding. Focus now on advanced stamina, mobility, and structured active recovery.",
            actions: [
                "Introduce 1 session of High-Intensity Interval Training (HIIT) to improve peak cardiovascular output.",
                "Incorporate deep mobility/flexibility work (e.g., yoga or targeted stretching) to protect joints.",
                "Ensure adequate nutrition and active rest days to prevent overtraining and promote cellular repair."
            ]
        }
    },
    1: {
        title: "Diet & Nutrition",
        icon: `<svg class="rec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path><path d="M2 12h20"></path></svg>`,
        low: {
            headline: "Simplify Food Choices & Hydrate First",
            text: "Your nutritional habits have room for improvement. Consuming high volumes of processed foods and sodas places stress on organs.",
            actions: [
                "Replace one sugary soda or beverage with a full glass of water each day.",
                "Incorporate a single portion of whole fruit or vegetables into at least one meal daily.",
                "Avoid skipping main meals to curb impulsive, low-nutrient snacking later."
            ]
        },
        medium: {
            headline: "Diversify Micronutrients & Limit Processing",
            text: "You eat relatively well, but minor shifts can boost digestion, daily energy, and immunity metrics.",
            actions: [
                "Increase daily fruit and vegetable intake to 4-5 total servings.",
                "Swap refined carbohydrates (white bread, white rice) for whole-grain alternatives (quinoa, oats, brown rice).",
                "Ensure a structured hydration goal, drinking at least 2 liters of pure water daily."
            ]
        },
        optimal: {
            headline: "Fine-tune and Maintain Whole-Food Focus",
            text: "Your diet is nutrient-dense and healthy. Support this by optimizing food diversity and aligning energy needs.",
            actions: [
                "Incorporate a 'rainbow' of vegetable colors to feed your gut microbiome diverse fibers.",
                "Focus on organic, minimally processed fats (e.g., extra virgin olive oil, wild-caught fish, nuts).",
                "Ensure your daily protein and carb ratios are adjusted to fit your workout recovery requirements."
            ]
        }
    },
    2: {
        title: "Sleep & Circadian Rhythm",
        icon: `<svg class="rec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
        low: {
            headline: "Establish a Nighttime Digital Boundary",
            text: "Your sleep metrics indicate chronic disruption. Quality sleep is essential for physical and cognitive restoration.",
            actions: [
                "Institute a strict 'no-screen' rule 45 minutes before turning off lights.",
                "Wake up and go to sleep at the same time every day to lock in your circadian rhythm.",
                "Keep your bedroom as cool (approx. 65°F/18°C) and pitch-black as possible."
            ]
        },
        medium: {
            headline: "Stabilize Sleep Hygiene",
            text: "You sleep fairly well, but occasional issues or sleep debt may impact daytime focus and resilience.",
            actions: [
                "Limit caffeine consumption to the morning (cut off intake at least 8-10 hours before bed).",
                "Develop a calming pre-sleep routine: light reading, journaling, or stretching.",
                "Avoid alcohol and heavy meals within 3 hours of sleep; they disrupt deep REM cycles."
            ]
        },
        optimal: {
            headline: "Enhance Melatonin Release & Sleep Depth",
            text: "Your sleep quality is excellent. Keep it consistent by reinforcing natural light cycles.",
            actions: [
                "Expose your eyes to natural sunlight for 10-15 minutes within 30 minutes of waking up.",
                "Audit your sleep duration to consistently hit the optimal window of 7.5 to 8 hours.",
                "Use earplugs or white noise machines if traveling or dealing with micro-disruptions."
            ]
        }
    },
    3: {
        title: "Mental Well-being & Stress",
        icon: `<svg class="rec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>`,
        low: {
            headline: "Schedule Decompression & Connect",
            text: "Your stress levels are high and/or emotional support feels distant. Prioritizing nervous system calming is essential.",
            actions: [
                "Dedicate just 5 minutes twice a day to diaphragmatic box breathing (inhale 4s, hold 4s, exhale 4s, hold 4s).",
                "Reach out to a trusted friend, relative, or professional counselor to verbalize your challenges.",
                "Practice saying 'no' to non-essential obligations to reduce cognitive load."
            ]
        },
        medium: {
            headline: "Active Coping & Work-Life Separation",
            text: "You manage stress moderately well, but periodic stressors could deplete your mental reserves.",
            actions: [
                "Block out dedicated time for creative hobbies, outdoor walks, or meditation 3 times a week.",
                "Turn off professional notifications during evening and weekend hours.",
                "Cultivate a gratitude practice by listing 3 specific things you are thankful for each morning."
            ]
        },
        optimal: {
            headline: "Cultivate Resilience & Lift Others",
            text: "You possess a balanced outlook and strong emotional resilience. Continue cultivating high-level mental wellbeing.",
            actions: [
                "Practice mindfulness or transcendental meditation to expand cognitive space and focus.",
                "Act as a active support node in your social circles, as helper behaviors improve long-term happiness.",
                "Challenge yourself with new, complex cognitive tasks or philosophy studies."
            ]
        }
    },
    4: {
        title: "Preventive Care & Habits",
        icon: `<svg class="rec-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
        low: {
            headline: "Schedule Essential Screening & Adjust Ergonomics",
            text: "Your general lifestyle indicates gaps in preventive health and physical posture maintenance.",
            actions: [
                "Schedule a basic medical check-up, blood panel, and dental clean-up if you haven't in over 12 months.",
                "Adjust your workspace setup: ensure your screen is at eye level and support your lower back.",
                "If using tobacco/vape products, access resources or consult a health expert to design a cessation plan."
            ]
        },
        medium: {
            headline: "Embrace Posture Audits & Outdoor Exposure",
            text: "Your lifestyle is healthy, but minor improvements in daily ergonomics and environmental exposure will boost longevity.",
            actions: [
                "Take a 15-minute walk outdoors in the middle of the day to receive fresh air and sunlight.",
                "Perform a posture audit every few hours: roll shoulders back, align chin, and unlock hips.",
                "Ensure you remain up to date on seasonal immunizations and basic annual screenings."
            ]
        },
        optimal: {
            headline: "Stay Proactive and Maintain Wellness",
            text: "You practice excellent preventive medicine and wellness routines. Continue monitoring and sharing these habits.",
            actions: [
                "Maintain your schedule of regular annual health audits and screenings.",
                "Continue avoiding toxic exposures (smoke, excess chemicals, heavy metals).",
                "Share your positive routines regarding workplace posture or environmental outdoor breaks with colleagues."
            ]
        }
    }
};

// 2. Application State Variables
let currentQuestionIndex = 0;
let answers = Array(QUESTIONS.length).fill(null); // stores selected option object or score index

// 3. DOM Cache
const welcomeView = document.getElementById("welcome-view");
const surveyView = document.getElementById("survey-view");
const resultsView = document.getElementById("results-view");

const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const retakeBtn = document.getElementById("retake-btn");
const exportBtn = document.getElementById("export-btn");
const printBtn = document.getElementById("print-btn");

const surveyProgress = document.getElementById("survey-progress");
const questionCounter = document.getElementById("question-counter");
const progressPercentage = document.getElementById("progress-percentage");
const questionBox = document.getElementById("question-box");
const categoryTabs = document.getElementById("category-tabs");

const totalScoreVal = document.getElementById("total-score-val");
const scoreRing = document.getElementById("score-ring");
const ratingBadge = document.getElementById("rating-badge");
const ratingTitle = document.getElementById("rating-title");
const ratingDescription = document.getElementById("rating-description");
const recommendationsList = document.getElementById("recommendations-list");
const statusTag = document.getElementById("survey-status-tag");

// 4. Initial Event Listeners
startBtn.addEventListener("click", startSurvey);
prevBtn.addEventListener("click", showPreviousQuestion);
nextBtn.addEventListener("click", showNextQuestion);
retakeBtn.addEventListener("click", resetSurvey);
exportBtn.addEventListener("click", exportJSONReport);
printBtn.addEventListener("click", () => window.print());

// 5. Survey Flow Controls
function startSurvey() {
    welcomeView.classList.add("hidden");
    surveyView.classList.remove("hidden");
    statusTag.textContent = "Analyzing Health Indicators";
    statusTag.style.background = "rgba(16, 185, 129, 0.1)";
    statusTag.style.color = "var(--accent-emerald)";
    statusTag.style.borderColor = "rgba(16, 185, 129, 0.2)";
    renderQuestion();
}

function renderQuestion() {
    const q = QUESTIONS[currentQuestionIndex];
    
    // Update active tab styling
    const tabs = categoryTabs.querySelectorAll(".tab-item");
    tabs.forEach((tab, index) => {
        tab.classList.remove("active");
        if (index === q.categoryIndex) {
            tab.classList.add("active");
        }
        
        // Mark previous categories completed
        if (index < q.categoryIndex) {
            tab.classList.add("completed");
        } else {
            tab.classList.remove("completed");
        }
    });

    // Populate question text and structure
    questionBox.innerHTML = `
        <div class="question-cat-tag cat-tag-${q.categoryIndex}">${q.category} Dimension</div>
        <h2 class="question-text">${q.text}</h2>
        <div class="choices-grid">
            ${q.options.map((opt, i) => `
                <div class="choice-option ${answers[currentQuestionIndex] === i ? 'selected' : ''}" data-index="${i}">
                    <div class="indicator"></div>
                    <span class="choice-text">${opt.text}</span>
                </div>
            `).join('')}
        </div>
    `;

    // Add click listeners to options
    const optionsEl = questionBox.querySelectorAll(".choice-option");
    optionsEl.forEach(opt => {
        opt.addEventListener("click", (e) => {
            const index = parseInt(opt.getAttribute("data-index"));
            selectOption(index);
        });
    });

    // Update progress elements
    updateProgress();
}

function selectOption(optionIndex) {
    answers[currentQuestionIndex] = optionIndex;
    
    // Visual update of choices
    const optionsEl = questionBox.querySelectorAll(".choice-option");
    optionsEl.forEach((opt, idx) => {
        if (idx === optionIndex) {
            opt.classList.add("selected");
        } else {
            opt.classList.remove("selected");
        }
    });

    // Enable next button since an option is selected
    nextBtn.removeAttribute("disabled");
}

function updateProgress() {
    // Current progress percentage
    const answeredCount = answers.filter(a => a !== null).length;
    const progressPercent = Math.round((answeredCount / QUESTIONS.length) * 100);
    
    surveyProgress.style.width = `${progressPercent}%`;
    progressPercentage.textContent = `${progressPercent}% Completed`;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${QUESTIONS.length}`;

    // Manage Next/Submit state and Back state
    if (currentQuestionIndex === 0) {
        prevBtn.setAttribute("disabled", "true");
    } else {
        prevBtn.removeAttribute("disabled");
    }

    // Check if the current question has an answer
    if (answers[currentQuestionIndex] !== null) {
        nextBtn.removeAttribute("disabled");
    } else {
        nextBtn.setAttribute("disabled", "true");
    }

    if (currentQuestionIndex === QUESTIONS.length - 1) {
        nextBtn.querySelector("span").textContent = "Submit Analysis";
    } else {
        nextBtn.querySelector("span").textContent = "Next Question";
    }
}

function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

function showNextQuestion() {
    if (answers[currentQuestionIndex] === null) return; // Prevent proceeding without answers

    if (currentQuestionIndex < QUESTIONS.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        calculateAndDisplayResults();
    }
}

// 6. Results Logic & Recommendation Engine
function calculateAndDisplayResults() {
    surveyView.classList.add("hidden");
    resultsView.classList.remove("hidden");
    statusTag.textContent = "Wellness Report Generated";
    statusTag.style.background = "rgba(6, 182, 212, 0.1)";
    statusTag.style.color = "var(--accent-cyan)";
    statusTag.style.borderColor = "rgba(6, 182, 212, 0.2)";

    // Calculate Scores
    let totalScore = 0;
    const categoryScores = [0, 0, 0, 0, 0]; // 5 categories

    answers.forEach((ansIndex, qIndex) => {
        const q = QUESTIONS[qIndex];
        const score = q.options[ansIndex].score;
        totalScore += score;
        categoryScores[q.categoryIndex] += score;
    });

    // Animate Circular Gauge
    // Total stroke-dasharray is 2 * PI * r = 2 * 3.14159 * 70 ≈ 440
    const dashOffset = 440 - (440 * (totalScore / 60));
    
    // Trigger redraw for animation to fire
    setTimeout(() => {
        scoreRing.style.strokeDashoffset = dashOffset;
    }, 100);

    totalScoreVal.textContent = totalScore;

    // Evaluate overall health classification
    let rating = "";
    let ratingClass = "";
    let title = "";
    let desc = "";

    if (totalScore <= 20) {
        rating = "Needs Action";
        ratingClass = "verdict-poor";
        title = "Fragile Wellness Profile";
        desc = "Your responses suggest critical wellness markers are currently compromised. Focusing on consistent sleep patterns, gentle movement, and basic dietary structure will aid recovery. Consider checking in with a physician to outline a guided health roadmap.";
    } else if (totalScore <= 40) {
        rating = "Moderate Health";
        ratingClass = "verdict-fair";
        title = "Balanced wellness, gaps present";
        desc = "You have established several positive health baselines, but significant lifestyle indicators are holding you back from peak energy levels. Targeting the specific category imbalances below will make the largest positive difference.";
    } else if (totalScore <= 50) {
        rating = "Good Health";
        ratingClass = "verdict-good";
        title = "Robust wellness profile";
        desc = "Congratulations! You maintain highly supportive habits across sleep, physical activity, and nutrition. Addressing minor gaps in ergonomics or stress management will optimize your vitality and health lifespan.";
    } else {
        rating = "Optimal Wellness";
        ratingClass = "verdict-excellent";
        title = "Elite health baseline";
        desc = "Outstanding job! Your dedication to nutrition, consistent physical activity, sleep hygiene, and stress mitigation places you in the upper tier of preventive health. Maintain this baseline and share your techniques with others!";
    }

    ratingBadge.className = `verdict-badge ${ratingClass}`;
    ratingBadge.textContent = rating;
    ratingTitle.textContent = title;
    ratingDescription.textContent = desc;

    // Display Category Score Breakdown Card
    categoryScores.forEach((catScore, index) => {
        const catBar = document.getElementById(`cat-bar-${index}`);
        const catScoreText = document.getElementById(`cat-score-${index}`);
        const catStatusText = document.getElementById(`cat-status-${index}`);

        const scorePercent = (catScore / 12) * 100;
        
        // Update bar width
        catBar.style.width = `${scorePercent}%`;
        catScoreText.textContent = `${catScore}/12`;

        // Update status text and styling colors dynamically
        if (catScore <= 5) {
            catStatusText.textContent = "Needs Work";
            catStatusText.style.color = "var(--accent-red)";
        } else if (catScore <= 9) {
            catStatusText.textContent = "Fair";
            catStatusText.style.color = "var(--accent-orange)";
        } else {
            catStatusText.textContent = "Optimal";
            catStatusText.style.color = "var(--accent-emerald)";
        }
    });

    // Generate Personalized Recommendations
    generateRecommendations(categoryScores);
}

function generateRecommendations(categoryScores) {
    recommendationsList.innerHTML = "";

    // Sort categories: Low scores first (needs priority action)
    const sortedCategories = categoryScores
        .map((score, index) => ({ score, index }))
        .sort((a, b) => a.score - b.score);

    sortedCategories.forEach(item => {
        const catIndex = item.index;
        const score = item.score;
        const config = RECOMMENDATIONS[catIndex];
        
        let priority = "";
        let priorityClass = "";
        let priorityText = "";
        let recDetail = null;

        if (score <= 5) {
            priority = "high";
            priorityClass = "rec-priority-high";
            priorityText = "High Priority Action";
            recDetail = config.low;
        } else if (score <= 9) {
            priority = "medium";
            priorityClass = "rec-priority-medium";
            priorityText = "Recommended Adjustment";
            recDetail = config.medium;
        } else {
            priority = "low";
            priorityClass = "rec-priority-low";
            priorityText = "Maintenance Goal";
            recDetail = config.optimal;
        }

        const recCard = document.createElement("div");
        recCard.className = `rec-card ${priorityClass}`;
        
        recCard.innerHTML = `
            <div class="rec-icon-box">
                ${config.icon}
            </div>
            <div class="rec-details">
                <span class="rec-badge">${priorityText}</span>
                <h3>${config.title} • ${recDetail.headline}</h3>
                <p>${recDetail.text}</p>
                <div class="rec-action-items">
                    ${recDetail.actions.map(action => `
                        <div class="rec-action-item">
                            <span class="rec-action-bullet">✓</span>
                            <span>${action}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        recommendationsList.appendChild(recCard);
    });
}

// 7. Export and Reset Actions
function resetSurvey() {
    currentQuestionIndex = 0;
    answers = Array(QUESTIONS.length).fill(null);
    
    // Hide results, show welcome
    resultsView.classList.add("hidden");
    welcomeView.classList.remove("hidden");
    
    // Reset status bar
    statusTag.textContent = "Interactive Survey";
    statusTag.style.background = "rgba(6, 182, 212, 0.1)";
    statusTag.style.color = "var(--accent-cyan)";
    statusTag.style.borderColor = "rgba(6, 182, 212, 0.2)";
    
    // Reset circular gauge offset
    scoreRing.style.strokeDashoffset = "440";
}

function exportJSONReport() {
    const reportData = {
        surveyName: "PulseHealth Wellness Survey",
        timestamp: new Date().toISOString(),
        scoreSummary: {
            totalPoints: answers.reduce((acc, ansIndex, idx) => acc + QUESTIONS[idx].options[ansIndex].score, 0),
            maxPoints: 60,
            rating: ratingBadge.textContent
        },
        responses: QUESTIONS.map((q, idx) => {
            const chosen = q.options[answers[idx]];
            return {
                questionIndex: idx + 1,
                category: q.category,
                questionText: q.text,
                selectedOption: chosen.text,
                scoreContribution: chosen.score
            };
        })
    };

    const blob = new Blob([JSON.stringify(reportData, null, 4)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pulsehealth_report_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
