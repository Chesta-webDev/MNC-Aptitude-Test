
"use strict";

// ========================================
// 1. QUESTION BANK
// ========================================

"use strict";

// ========================================
// 1. QUESTION BANK WITH ANSWERS
// ========================================

const questions = [
  {
    id: 1,
    question: "The incomes of A and B are in the ratio 5:7 and their expenditures are in the ratio 3:5. If each saves ₹4,000, what is A's income?",
    options: ["A) ₹10,000", "B) ₹12,000", "C) ₹14,000", "D) ₹16,000"],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "A sum of ₹9,600 is divided among A, B and C such that A:B = 2:3 and B:C = 4:5. What is C's share?",
    options: ["A) ₹3,600", "B) ₹4,000", "C) ₹4,500", "D) ₹4,114.29"],
    correctAnswer: 3
  },
  {
    id: 3,
    question: "The present ages of a father and son are in the ratio 7:2. After 10 years, their ages will be in the ratio 9:4. What is the son's present age?",
    options: ["A) 8 years", "B) 10 years", "C) 12 years", "D) 14 years"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "A, B and C invest ₹60,000, ₹80,000 and ₹50,000 respectively. A invests for 8 months, B for 6 months and C for 12 months. If the total profit is ₹78,000, what is C's share?",
    options: ["A) ₹24,000", "B) ₹28,000", "C) ₹30,000", "D) ₹32,000"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "A container contains milk and water in the ratio 5:3. If 16 litres of the mixture are removed and replaced with 16 litres of water, the new ratio of milk to water becomes 5:7. What was the initial quantity of the mixture?",
    options: ["A) 40 litres", "B) 48 litres", "C) 56 litres", "D) 64 litres"],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "If A:B = 3:4 and B:C = 5:6, what is the ratio A:C?",
    options: ["A) 3:8", "B) 5:8", "C) 5:6", "D) 15:26"],
    correctAnswer: 1
  },
  {
    id: 7,
    question: "Two numbers are in the ratio 4:7. When 8 is added to each number, their ratio becomes 2:3. What is the larger original number?",
    options: ["A) 24", "B) 28", "C) 32", "D) 36"],
    correctAnswer: 1
  },
  {
    id: 8,
    question: "A quantity X varies directly as Y and inversely as the square of Z. If X = 18 when Y = 6 and Z = 2, what will be the value of X when Y = 10 and Z = 3?",
    options: ["A) 12", "B) 13⅓", "C) 15", "D) 16"],
    correctAnswer: 1
  },
  {
    id: 9,
    question: "12 men can complete a task in 15 days by working 8 hours per day. How many men are required to complete the same task in 10 days by working 9 hours per day?",
    options: ["A) 14", "B) 15", "C) 16", "D) 18"],
    correctAnswer: 2
  },
  {
    id: 10,
    question: "An alloy contains copper and zinc in the ratio 7:3. If 20 kg of zinc is added, the new ratio of copper to zinc becomes 7:5. What was the initial weight of the alloy?",
    options: ["A) 80 kg", "B) 90 kg", "C) 100 kg", "D) 120 kg"],
    correctAnswer: 2
  },
  {
    id: 11,
    question: "Two varieties of rice cost ₹36/kg and ₹60/kg. In what ratio should they be mixed to obtain a mixture worth ₹45/kg?",
    options: ["A) 5:3", "B) 3:5", "C) 2:3", "D) 4:5"],
    correctAnswer: 0
  },
  {
    id: 12,
    question: "In what ratio should 30% alcohol solution and 70% alcohol solution be mixed to obtain a 50% alcohol solution?",
    options: ["A) 2:1", "B) 1:1", "C) 3:2", "D) 1:2"],
    correctAnswer: 1
  },
  {
    id: 13,
    question: "A vessel contains 80 litres of milk. 20 litres are removed and replaced with water. The same operation is repeated once more. How much milk remains in the vessel?",
    options: ["A) 40 litres", "B) 45 litres", "C) 48 litres", "D) 50 litres"],
    correctAnswer: 1
  },
  {
    id: 14,
    question: "A vessel contains 60 litres of milk and water in the ratio 3:2. How much water must be added to make the ratio 3:4?",
    options: ["A) 18 litres", "B) 20 litres", "C) 24 litres", "D) 30 litres"],
    correctAnswer: 2
  },
  {
    id: 15,
    question: "A vessel contains 50 litres of a mixture of milk and water in the ratio 7:3. If 10 litres of the mixture are removed and replaced with 10 litres of water, what is the new ratio of milk to water?",
    options: ["A) 7:5", "B) 14:11", "C) 3:2", "D) 5:4"],
    correctAnswer: 1
  },
  {
    id: 16,
    question: "Vessel A contains 40 litres of a milk-water mixture in the ratio 3:1. Vessel B contains 60 litres of a milk-water mixture in the ratio 2:1. If both mixtures are combined, what will be the final ratio of milk to water?",
    options: ["A) 5:3", "B) 7:3", "C) 3:2", "D) 8:5"],
    correctAnswer: 1
  },
  {
    id: 17,
    question: "A milk seller purchases milk at ₹48 per litre and adds water equal to 25% of the quantity of milk. He sells the resulting mixture at ₹48 per litre. What is his profit percentage?",
    options: ["A) 20%", "B) 22%", "C) 25%", "D) 30%"],
    correctAnswer: 2
  },
  {
    id: 18,
    question: "A shopkeeper mixes 20 kg of rice costing ₹30/kg, 30 kg costing ₹50/kg and x kg costing ₹70/kg. If the average cost of the entire mixture is ₹50/kg, find x.",
    options: ["A) 15 kg", "B) 20 kg", "C) 25 kg", "D) 30 kg"],
    correctAnswer: 1
  },
  {
    id: 19,
    question: "A vessel contains 60 litres of a milk-water mixture in the ratio 2:1. If 15 litres of the mixture are removed and replaced with 15 litres of pure water, what will be the new ratio of milk to water?",
    options: ["A) 3:2", "B) 1:1", "C) 2:3", "D) 3:4"],
    correctAnswer: 1
  },
  {
    id: 20,
    question: "A container has 40 litres of milk and water in the ratio 4:1. How much water should be added to make the ratio 8:5?",
    options: ["A) 10 litres", "B) 12 litres", "C) 14 litres", "D) 16 litres"],
    correctAnswer: 1
  },
  {
    id: 21,
    question: "The price of a commodity increases by 25%. By what percentage must its consumption be reduced so that the expenditure remains unchanged?",
    options: ["A) 16%", "B) 18%", "C) 20%", "D) 25%"],
    correctAnswer: 2
  },
  {
    id: 22,
    question: "A's salary is 30% more than B's salary. A's salary decreases by 20%, while B's salary increases by 15%. By what percentage is B's new salary greater than A's new salary?",
    options: ["A) 10.25%", "B) 10.5769%", "C) 11.25%", "D) 12.5%"],
    correctAnswer: 1
  },
  {
    id: 23,
    question: "The population of a town increases by 10% in the first year, decreases by 10% in the second year, and increases by 20% in the third year. What is the overall percentage change?",
    options: ["A) 16.8% increase", "B) 18.8% increase", "C) 19.2% increase", "D) 20% increase"],
    correctAnswer: 1
  },
  {
    id: 24,
    question: "In an examination, 40% of students fail in Mathematics, 30% fail in English, and 15% fail in both subjects. What percentage of students pass in both subjects?",
    options: ["A) 35%", "B) 40%", "C) 45%", "D) 55%"],
    correctAnswer: 2
  },
  {
    id: 25,
    question: "The price of a product decreases by 20%, while its sales quantity increases by 30%. What is the percentage change in the total revenue?",
    options: ["A) 4% increase", "B) 4% decrease", "C) 6% increase", "D) No change"],
    correctAnswer: 0
  },
  {
    id: 26,
    question: "A shopkeeper marks an article 40% above its cost price and allows a discount of 15% on the marked price. Find his profit percentage.",
    options: ["A) 15%", "B) 17%", "C) 19%", "D) 21%"],
    correctAnswer: 2
  },
  {
    id: 27,
    question: "A person sells two articles for ₹1,200 each. On one article, he gains 20%, while on the other, he incurs a loss of 20%. Find the overall result.",
    options: ["A) 2% loss", "B) 4% loss", "C) 2% profit", "D) No profit, no loss"],
    correctAnswer: 1
  },
  {
    id: 28,
    question: "A dishonest shopkeeper claims to sell goods at cost price but uses a weight of 800 grams instead of 1 kilogram. What is his actual profit percentage?",
    options: ["A) 20%", "B) 22.5%", "C) 25%", "D) 30%"],
    correctAnswer: 2
  },
  {
    id: 29,
    question: "A shopkeeper offers two successive discounts of 25% and 20% on an article. What is the equivalent single discount?",
    options: ["A) 35%", "B) 40%", "C) 42%", "D) 45%"],
    correctAnswer: 1
  },
  {
    id: 30,
    question: "A shopkeeper sells an article at a loss of 10%. If he had sold it for ₹90 more, he would have earned a profit of 5%. Find the cost price.",
    options: ["A) ₹500", "B) ₹550", "C) ₹600", "D) ₹650"],
    correctAnswer: 2
  },
  {
    id: 31,
    question: "A person travels half of a journey at 40 km/h and the remaining half at 60 km/h. Find his average speed for the entire journey.",
    options: ["A) 45 km/h", "B) 48 km/h", "C) 50 km/h", "D) 52 km/h"],
    correctAnswer: 1
  },
  {
    id: 32,
    question: "A person covers one-third of a journey at 30 km/h, one-third at 45 km/h, and the remaining one-third at 60 km/h. Find his average speed.",
    options: ["A) 40 km/h", "B) 41.54 km/h", "C) 42.5 km/h", "D) 45 km/h"],
    correctAnswer: 1
  },
  {
    id: 33,
    question: "A person travelling at 5 km/h reaches his destination 10 minutes late. If he travels at 6 km/h, he reaches 5 minutes early. Find the distance travelled.",
    options: ["A) 6 km", "B) 7.5 km", "C) 8 km", "D) 9 km"],
    correctAnswer: 1
  },
  {
    id: 34,
    question: "Two cars start simultaneously from two places 180 km apart and move towards each other at speeds of 45 km/h and 55 km/h. After how much time will they meet?",
    options: ["A) 1.5 hours", "B) 1.8 hours", "C) 2 hours", "D) 2.25 hours"],
    correctAnswer: 1
  },
  {
    id: 35,
    question: "Two runners run on a circular track of length 300 metres in the same direction at speeds of 6 m/s and 4 m/s. After how much time will the faster runner overtake the slower runner for the first time?",
    options: ["A) 100 seconds", "B) 120 seconds", "C) 150 seconds", "D) 180 seconds"],
    correctAnswer: 2
  },
  {
    id: 36,
    question: "A train crosses a stationary pole in 12 seconds. If its length is 180 metres, find its speed.",
    options: ["A) 45 km/h", "B) 48 km/h", "C) 54 km/h", "D) 60 km/h"],
    correctAnswer: 2
  },
  {
    id: 37,
    question: "A train 180 metres long crosses a platform 220 metres long in 20 seconds. Find its speed.",
    options: ["A) 60 km/h", "B) 66 km/h", "C) 72 km/h", "D) 75 km/h"],
    correctAnswer: 2
  },
  {
    id: 38,
    question: "Two trains of lengths 150 metres and 250 metres travel in opposite directions at 54 km/h and 36 km/h respectively. Find the time taken to cross each other completely.",
    options: ["A) 12 seconds", "B) 14 seconds", "C) 16 seconds", "D) 18 seconds"],
    correctAnswer: 2
  },
  {
    id: 39,
    question: "Two trains of lengths 200 metres and 150 metres travel in the same direction at 72 km/h and 54 km/h respectively. How much time will the faster train take to overtake the slower train completely?",
    options: ["A) 60 seconds", "B) 65 seconds", "C) 70 seconds", "D) 75 seconds"],
    correctAnswer: 2
  },
  {
    id: 40,
    question: "A train 180 metres long crosses a man walking in the opposite direction at 6 km/h in 9 seconds. Find the speed of the train.",
    options: ["A) 60 km/h", "B) 64 km/h", "C) 66 km/h", "D) 72 km/h"],
    correctAnswer: 2
  },
  {
    id: 41,
    question: "A boat covers 48 km downstream in 3 hours and 36 km upstream in 3 hours. Find the speed of the boat in still water.",
    options: ["A) 12 km/h", "B) 13 km/h", "C) 14 km/h", "D) 15 km/h"],
    correctAnswer: 2
  },
  {
    id: 42,
    question: "A boat travels 60 km downstream in 3 hours and the same distance upstream in 5 hours. Find the speed of the stream.",
    options: ["A) 3 km/h", "B) 4 km/h", "C) 5 km/h", "D) 6 km/h"],
    correctAnswer: 1
  },
  {
    id: 43,
    question: "A boat's speed in still water is five times the speed of the stream. If its downstream speed is 30 km/h, find its upstream speed.",
    options: ["A) 18 km/h", "B) 20 km/h", "C) 24 km/h", "D) 25 km/h"],
    correctAnswer: 1
  },
  {
    id: 44,
    question: "A raft takes 8 hours to travel 24 km downstream. Find the speed of the stream.",
    options: ["A) 2 km/h", "B) 2.5 km/h", "C) 3 km/h", "D) 4 km/h"],
    correctAnswer: 2
  },
  {
    id: 45,
    question: "A boat covers 24 km upstream in 3 hours and 36 km downstream in 2 hours. Find its speed in still water.",
    options: ["A) 11 km/h", "B) 12 km/h", "C) 13 km/h", "D) 14 km/h"],
    correctAnswer: 2
  },
  {
    id: 46,
    question: "A woman points to a boy and says, \"He is the son of the only daughter of my mother.\" How is the boy related to the woman?",
    options: ["A) Brother", "B) Son", "C) Nephew", "D) Grandson"],
    correctAnswer: 1
  },
  {
    id: 47,
    question: "A man points to a photograph of a boy and says, \"The mother of this boy is the only daughter of my mother.\" How is the boy related to the man?",
    options: ["A) Son", "B) Nephew", "C) Brother", "D) Cousin"],
    correctAnswer: 1
  },
  {
    id: 48,
    question: "P is the brother of Q. Q is the mother of R. R is the father of S. How is P related to S?",
    options: ["A) Maternal uncle", "B) Paternal uncle", "C) Maternal great-uncle", "D) Grandfather"],
    correctAnswer: 2
  },
  {
    id: 49,
    question: "M is the sister of N. N is the son of O. O is the daughter of P. How is M related to P?",
    options: ["A) Daughter", "B) Niece", "C) Granddaughter", "D) Sister"],
    correctAnswer: 2
  },
  {
    id: 50,
    question: "A is the mother of B. C is the brother of A. D is the daughter of C. How is D related to B?",
    options: ["A) Paternal cousin", "B) Maternal first cousin", "C) Maternal aunt", "D) Sister"],
    correctAnswer: 1
  },
  {
    id: 51,
    question: "If 1 January 2024 was Monday, what day of the week was 1 March 2024?",
    options: ["A) Wednesday", "B) Thursday", "C) Friday", "D) Saturday"],
    correctAnswer: 2
  },
  {
    id: 52,
    question: "What day of the week was 29 February 2000?",
    options: ["A) Monday", "B) Tuesday", "C) Wednesday", "D) Thursday"],
    correctAnswer: 1
  },
  {
    id: 53,
    question: "If 1 January of a non-leap year is Monday, what day of the week will 31 December of that year be?",
    options: ["A) Sunday", "B) Monday", "C) Tuesday", "D) Wednesday"],
    correctAnswer: 1
  },
  {
    id: 54,
    question: "If today is Tuesday, what day of the week will it be after 100 days?",
    options: ["A) Wednesday", "B) Thursday", "C) Friday", "D) Saturday"],
    correctAnswer: 1
  },
  {
    id: 55,
    question: "What day of the week was 26 January 1950?",
    options: ["A) Wednesday", "B) Thursday", "C) Friday", "D) Saturday"],
    correctAnswer: 1
  },
  {
    id: 56,
    question: "A can complete a work in 12 days and B in 18 days. They work together for 4 days. What fraction of the work remains?",
    options: ["A) 4/9", "B) 5/9", "C) 2/3", "D) 1/3"],
    correctAnswer: 0
  },
  {
    id: 57,
    question: "A and B together can complete a work in 12 days. A alone can complete it in 20 days. How many days will B alone take?",
    options: ["A) 24 days", "B) 28 days", "C) 30 days", "D) 36 days"],
    correctAnswer: 2
  },
  {
    id: 58,
    question: "A, B and C can complete a work individually in 15, 20 and 30 days respectively. How many days will they take to complete the work together?",
    options: ["A) 5 days", "B) 6 days", "C) 6⅔ days", "D) 7½ days"],
    correctAnswer: 2
  },
  {
    id: 59,
    question: "A can complete one-third of a work in 5 days, while B can complete one-fourth of the same work in 6 days. How many days will they take to complete the entire work together?",
    options: ["A) 120/11 days", "B) 120/13 days", "C) 120/17 days", "D) 120/19 days"],
    correctAnswer: 1
  },
  {
    id: 60,
    question: "A can complete a work in 12 days and B in 18 days. They work on alternate days, starting with A. In how many days will the work be completed?",
    options: ["A) 14⅓ days", "B) 14½ days", "C) 15 days", "D) 15⅓ days"],
    correctAnswer: 0
  }
];

// Verify total question count
console.log("Total Questions:", questions.length);

// Verify total question count


// ========================================
// 2. EXAM CONFIGURATION
// ========================================

const TOTAL_QUESTIONS = questions.length;
const TOTAL_TIME = 90 * 60; // 10 minutes
const MARKS_PER_QUESTION = 1;


// ========================================
// 3. APPLICATION STATE
// ========================================

let currentQuestion = 0;

let userAnswers = Array(TOTAL_QUESTIONS).fill(null);

let examStarted = false;
let examSubmitted = false;

let startTime = null;
let endTime = null;
let timerInterval = null;
let deadline = null;


// ========================================
// 4. HTML ELEMENTS
// ========================================

const instructionPage = document.getElementById("instructionPage");
const examPage = document.getElementById("examPage");
const resultPage = document.getElementById("resultPage");

const agreeCheckbox = document.getElementById("agreeCheckbox");
const startBtn = document.getElementById("startBtn");

const timerElement = document.getElementById("timer");

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

const questionPalette = document.getElementById("questionPalette");


// ========================================
// 5. INITIALIZE TEST INFORMATION
// ========================================

document.getElementById("totalQuestions").textContent =
    TOTAL_QUESTIONS;

document.getElementById("maximumMarks").textContent =
    TOTAL_QUESTIONS * MARKS_PER_QUESTION;

document.getElementById("resultTotal").textContent =
    TOTAL_QUESTIONS;

document.getElementById("resultMarks").textContent =
    `0 / ${TOTAL_QUESTIONS}`;


// ========================================
// 6. START BUTTON VALIDATION
// ========================================

agreeCheckbox.addEventListener("change", function () {

    startBtn.disabled = !this.checked;

});


// ========================================
// 7. START EXAMINATION
// ========================================

startBtn.addEventListener("click", startExam);

function startExam() {

    if (!agreeCheckbox.checked || examStarted) {
        return;
    }

    examStarted = true;
    examSubmitted = false;

    currentQuestion = 0;

    userAnswers = Array(TOTAL_QUESTIONS).fill(null);

    startTime = Date.now();

    deadline = startTime + TOTAL_TIME * 1000;

    instructionPage.classList.add("hidden");

    examPage.classList.remove("hidden");

    resultPage.classList.add("hidden");

    renderQuestion();

    renderPalette();

    updateTimer();

    timerInterval = setInterval(updateTimer, 250);

}


// ========================================
// 8. COUNTDOWN TIMER
// ========================================

function updateTimer() {

    if (examSubmitted) {
        return;
    }

    const remainingMilliseconds = deadline - Date.now();

    const remainingSeconds = Math.max(
        0,
        Math.ceil(remainingMilliseconds / 1000)
    );

    const minutes = Math.floor(remainingSeconds / 60);

    const seconds = remainingSeconds % 60;

    timerElement.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    // Change timer color near expiry

    if (remainingSeconds <= 60) {

        timerElement.style.color = "#dc2626";

    }

    // Automatically submit when time expires

    if (remainingMilliseconds <= 0) {

        submitExam(true);

    }

}


// ========================================
// 9. DISPLAY CURRENT QUESTION
// ========================================

function renderQuestion() {

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${TOTAL_QUESTIONS}`;

    questionText.textContent = question.question;

    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {

        const label = document.createElement("label");

        label.className = "option";

        if (userAnswers[currentQuestion] === index) {
            label.classList.add("selected");
        }

        const radio = document.createElement("input");

        radio.type = "radio";

        radio.name = "answer";

        radio.value = index;

        radio.checked = userAnswers[currentQuestion] === index;

        const optionText = document.createElement("span");

        optionText.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        label.appendChild(radio);

        label.appendChild(optionText);

        radio.addEventListener("change", function () {

            if (examSubmitted) {
                return;
            }

            userAnswers[currentQuestion] = index;

            renderQuestion();

            renderPalette();

        });

        optionsContainer.appendChild(label);

    });


    // Previous button

    previousBtn.disabled = currentQuestion === 0;


    // Next button

    nextBtn.disabled = currentQuestion === TOTAL_QUESTIONS - 1;


    // Update progress bar

    updateProgress();

}


// ========================================
// 10. QUESTION PALETTE
// ========================================

function renderPalette() {

    questionPalette.innerHTML = "";

    questions.forEach((question, index) => {

        const button = document.createElement("button");

        button.textContent = index + 1;

        button.className = "palette-btn";

        // Answered questions

        if (userAnswers[index] !== null) {

            button.classList.add("answered");

        }

        // Current question

        if (currentQuestion === index) {

            button.classList.add("current");

        }

        button.addEventListener("click", function () {

            if (examSubmitted) {
                return;
            }

            currentQuestion = index;

            renderQuestion();

            renderPalette();

        });

        questionPalette.appendChild(button);

    });


    updateAttemptSummary();

}


// ========================================
// 11. UPDATE ATTEMPT SUMMARY
// ========================================

function updateAttemptSummary() {

    const attempted = userAnswers.filter(
        answer => answer !== null
    ).length;

    const unattempted = TOTAL_QUESTIONS - attempted;

    document.getElementById("answeredCount").textContent =
        attempted;

    document.getElementById("unansweredCount").textContent =
        unattempted;

}


// ========================================
// 12. UPDATE PROGRESS
// ========================================

function updateProgress() {

    const attempted = userAnswers.filter(
        answer => answer !== null
    ).length;

    const percentage =
        (attempted / TOTAL_QUESTIONS) * 100;

    document.getElementById("progressBar").style.width =
        percentage + "%";

}


// ========================================
// 13. PREVIOUS QUESTION
// ========================================

previousBtn.addEventListener("click", function () {

    if (examSubmitted || currentQuestion === 0) {
        return;
    }

    currentQuestion--;

    renderQuestion();

    renderPalette();

});


// ========================================
// 14. NEXT QUESTION
// ========================================

nextBtn.addEventListener("click", function () {

    if (
        examSubmitted ||
        currentQuestion === TOTAL_QUESTIONS - 1
    ) {
        return;
    }

    currentQuestion++;

    renderQuestion();

    renderPalette();

});


// ========================================
// 15. MANUAL SUBMISSION
// ========================================

submitBtn.addEventListener("click", function () {

    submitExam(false);

});


// ========================================
// 16. SUBMIT EXAMINATION
// ========================================

function submitExam(isAutomatic = false) {

    if (examSubmitted) {
        return;
    }

    // If the deadline has already passed, treat as automatic submission.

    if (Date.now() >= deadline) {
        isAutomatic = true;
    }

    // Ask confirmation for manual submission.

    if (!isAutomatic) {

        const confirmed = confirm(
            "Are you sure you want to submit the examination? You cannot change your answers afterwards."
        );

        if (!confirmed) {
            return;
        }

    }

    examSubmitted = true;

    endTime = Date.now();

    clearInterval(timerInterval);

    // Show final result.

    calculateResult(isAutomatic);

}


// ========================================
// 17. CALCULATE EXAMINATION RESULT
// ========================================

function calculateResult(isAutomatic) {

    let correctAnswers = 0;

    let incorrectAnswers = 0;

    let attemptedAnswers = 0;

    questions.forEach((question, index) => {

        const selectedAnswer = userAnswers[index];

        if (selectedAnswer !== null) {

            attemptedAnswers++;

            if (selectedAnswer === question.correctAnswer) {

                correctAnswers++;

            } else {

                incorrectAnswers++;

            }

        }

    });


    const unattemptedAnswers =
        TOTAL_QUESTIONS - attemptedAnswers;


    // Marking scheme: +1 correct, 0 otherwise.

    const totalMarks =
        correctAnswers * MARKS_PER_QUESTION;


    // Percentage formula.

    const percentage =
        (correctAnswers / TOTAL_QUESTIONS) * 100;


    // Time calculation.

    const timeTaken = Math.min(
        TOTAL_TIME,
        Math.floor((endTime - startTime) / 1000)
    );

    const timeRemaining = Math.max(
        0,
        TOTAL_TIME - timeTaken
    );


    // Display result.

    document.getElementById("resultTotal").textContent =
        TOTAL_QUESTIONS;

    document.getElementById("resultAttempted").textContent =
        attemptedAnswers;

    document.getElementById("resultUnattempted").textContent =
        unattemptedAnswers;

    document.getElementById("resultCorrect").textContent =
        correctAnswers;

    document.getElementById("resultIncorrect").textContent =
        incorrectAnswers;

    document.getElementById("resultMarks").textContent =
        `${totalMarks} / ${TOTAL_QUESTIONS}`;

    document.getElementById("finalScore").textContent =
        `${totalMarks} / ${TOTAL_QUESTIONS}`;


    // Performance percentage.

    document.getElementById("percentage").textContent =
        percentage.toFixed(2) + "%";

    document.getElementById("resultProgressBar").style.width =
        percentage + "%";


    // Performance message.

    let message = "";

    if (percentage >= 80) {

        message = "Excellent performance! Keep it up.";

    } else if (percentage >= 60) {

        message = "Good performance! Keep practising.";

    } else if (percentage >= 40) {

        message = "Fair performance. You can improve.";

    } else {

        message = "Keep learning and practising. Try again!";

    }

    document.getElementById("performanceMessage").textContent =
        message;


    // Time taken and remaining.

    document.getElementById("timeTaken").textContent =
        formatTime(timeTaken);

    document.getElementById("timeRemaining").textContent =
        formatTime(timeRemaining);


    // Display question-wise review.

    renderReview();


    // Show result page.

    examPage.classList.add("hidden");

    instructionPage.classList.add("hidden");

    resultPage.classList.remove("hidden");

    // Record how submission happened.

    if (isAutomatic) {

        document.getElementById("performanceMessage").textContent +=
            " The test was automatically submitted because time expired.";

    }

}


// ========================================
// 18. FORMAT TIME
// ========================================

function formatTime(totalSeconds) {

    const minutes = Math.floor(totalSeconds / 60);

    const seconds = totalSeconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0")
    );

}


// ========================================
// 19. QUESTION-WISE REVIEW
// ========================================

function renderReview() {

    const reviewContainer =
        document.getElementById("reviewContainer");

    reviewContainer.innerHTML = "";

    questions.forEach((question, index) => {

        const selectedAnswer = userAnswers[index];

        const isCorrect =
            selectedAnswer === question.correctAnswer;

        const card = document.createElement("div");

        card.className = "review-card";

        const title = document.createElement("h4");

        title.textContent =
            `Q${index + 1}. ${question.question}`;

        const userAnswer = document.createElement("p");

        userAnswer.textContent =
            "Your Answer: " +
            (
                selectedAnswer === null
                    ? "Not Attempted"
                    : `${String.fromCharCode(65 + selectedAnswer)}. ${question.options[selectedAnswer]}`
            );

        const correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            `Correct Answer: ${String.fromCharCode(65 + question.correctAnswer)}. ${question.options[question.correctAnswer]}`;

        const result = document.createElement("p");

        if (selectedAnswer === null) {

            result.textContent = "UNATTEMPTED · 0 MARKS";

            result.className = "incorrect";

        } else if (isCorrect) {

            result.textContent = "CORRECT · +1 MARK";

            result.className = "correct";

        } else {

            result.textContent = "INCORRECT · 0 MARKS";

            result.className = "incorrect";

        }

        card.appendChild(title);

        card.appendChild(userAnswer);

        card.appendChild(correctAnswer);

        card.appendChild(result);

        reviewContainer.appendChild(card);

    });

}


// ========================================
// 20. RESTART EXAMINATION
// ========================================

document.getElementById("restartBtn").addEventListener(
    "click",
    function () {

        clearInterval(timerInterval);

        currentQuestion = 0;

        userAnswers = Array(TOTAL_QUESTIONS).fill(null);

        examStarted = false;

        examSubmitted = false;

        startTime = null;

        endTime = null;

        deadline = null;

        timerElement.textContent = "90:00";

        timerElement.style.color = "";

        agreeCheckbox.checked = false;

        startBtn.disabled = true;

        resultPage.classList.add("hidden");

        examPage.classList.add("hidden");

        instructionPage.classList.remove("hidden");

    }
);


// ========================================
// 21. BASIC SCORING VALIDATION
// ========================================

function validateScoring() {

    const allCorrect = questions.map(
        question => question.correctAnswer
    );

    const allIncorrect = questions.map(
        question => (question.correctAnswer + 1) % 4
    );

    const allUnattempted =
        Array(TOTAL_QUESTIONS).fill(null);

    function getScore(answers) {

        return answers.reduce((score, answer, index) => {

            return score +
(answer === questions[index].correctAnswer ? 1 : 0)

        }, 0);

    }

    console.assert(
        getScore(allCorrect) === TOTAL_QUESTIONS,
        "All correct answers test failed"
    );

    console.assert(
        getScore(allIncorrect) === 0,
        "All incorrect answers test failed"
    );

    console.assert(
        getScore(allUnattempted) === 0,
        "All unattempted answers test failed"
    );

}

validateScoring();

