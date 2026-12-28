
"use strict";

// ========================================
// 1. QUESTION BANK
// ========================================

const questions = [

  // ==========================================
  // 1. PROFIT & LOSS
  // ==========================================

  {
    topic: "Profit & Loss",
    question: "A shopkeeper marks an article 40% above its cost price. He allows two successive discounts of 10% and x%. If he still earns a profit of 8%, find x.",
    options: ["12.5%", "14.28%", "15%", "16.67%"],
    correctAnswer: 1
  },
  {
    topic: "Profit & Loss",
    question: "A person sells two articles for ₹960 each. On one article, he gains 20%, while on the other, he incurs a loss of 20%. What is his overall profit or loss percentage?",
    options: ["2% loss", "4% loss", "2% profit", "No profit, no loss"],
    correctAnswer: 1
  },
  {
    topic: "Profit & Loss",
    question: "A dishonest dealer claims to sell goods at cost price but uses a weight of 900 grams instead of 1 kilogram. What is his actual gain percentage?",
    options: ["10%", "11.11%", "12.5%", "9.09%"],
    correctAnswer: 1
  },
  {
    topic: "Profit & Loss",
    question: "A trader buys 20 articles for ₹1,200 and sells 15 articles for ₹1,080. What is his profit percentage?",
    options: ["15%", "18%", "20%", "25%"],
    correctAnswer: 2
  },
  {
    topic: "Profit & Loss",
    question: "An article is marked 25% above its cost price. The seller gives successive discounts of 12% and 8%. Find his final profit percentage.",
    options: ["1.2%", "2%", "3.5%", "4%"],
    correctAnswer: 0
  },

  // ==========================================
  // 2. PERCENTAGE
  // ==========================================

  {
    topic: "Percentage",
    question: "The salary of A is 25% more than that of B. A's salary is reduced by 20%, while B's salary is increased by 10%. By what percentage is A's new salary less than B's new salary?",
    options: ["8.33%", "9.09%", "10%", "12.5%"],
    correctAnswer: 1
  },
  {
    topic: "Percentage",
    question: "The population of a town increases by 20% in the first year and decreases by 16⅔% in the second year. What is the net percentage change?",
    options: ["2% increase", "No change", "1⅔% decrease", "2% decrease"],
    correctAnswer: 1
  },
  {
    topic: "Percentage",
    question: "In an examination, 35% of students fail in Mathematics, 25% fail in English, and 10% fail in both subjects. What percentage of students pass in both subjects?",
    options: ["40%", "45%", "50%", "55%"],
    correctAnswer: 2
  },
  {
    topic: "Percentage",
    question: "The price of a commodity increases by 25%. By what percentage must its consumption be reduced so that the total expenditure remains unchanged?",
    options: ["16%", "18%", "20%", "25%"],
    correctAnswer: 2
  },
  {
    topic: "Percentage",
    question: "If X is 40% of Y and Y is 25% of Z, then X is what percentage of Z?",
    options: ["8%", "10%", "12.5%", "15%"],
    correctAnswer: 1
  },

  // ==========================================
  // 3. PROBLEMS ON TRAINS
  // ==========================================

  {
    topic: "Problems on Trains",
    question: "A train 180 metres long crosses a stationary pole in 12 seconds. How much time will it take to cross a platform 270 metres long?",
    options: ["25 seconds", "28 seconds", "30 seconds", "32 seconds"],
    correctAnswer: 2
  },
  {
    topic: "Problems on Trains",
    question: "Two trains of lengths 150 metres and 200 metres are moving in opposite directions at speeds of 54 km/h and 72 km/h respectively. Find the time taken by them to cross each other completely.",
    options: ["8 seconds", "10 seconds", "12 seconds", "14 seconds"],
    correctAnswer: 1
  },
  {
    topic: "Problems on Trains",
    question: "A train 240 metres long crosses a man walking in the same direction at 6 km/h in 18 seconds. What is the speed of the train?",
    options: ["48 km/h", "50 km/h", "54 km/h", "60 km/h"],
    correctAnswer: 2
  },
  {
    topic: "Problems on Trains",
    question: "Two trains of lengths 120 metres and 180 metres are moving in the same direction at speeds of 54 km/h and 72 km/h respectively. How long will the faster train take to overtake the slower train completely?",
    options: ["50 seconds", "55 seconds", "60 seconds", "65 seconds"],
    correctAnswer: 2
  },
  {
    topic: "Problems on Trains",
    question: "A train crosses a platform 300 metres long in 30 seconds and a pole in 12 seconds. Find the length of the train.",
    options: ["180 metres", "200 metres", "220 metres", "240 metres"],
    correctAnswer: 1
  },

  // ==========================================
  // 4. TIME, SPEED & DISTANCE
  // ==========================================

  {
    topic: "Time, Speed & Distance",
    question: "A person travels from A to B at 60 km/h and returns from B to A at 40 km/h. What is his average speed for the entire journey?",
    options: ["45 km/h", "48 km/h", "50 km/h", "52 km/h"],
    correctAnswer: 1
  },
  {
    topic: "Time, Speed & Distance",
    question: "A person covers a distance of 300 km. If he increases his speed by 5 km/h, he takes 2 hours less to complete the journey. Find his original speed.",
    options: ["20 km/h", "25 km/h", "30 km/h", "35 km/h"],
    correctAnswer: 1
  },
  {
    topic: "Time, Speed & Distance",
    question: "A vehicle covers one-third of a journey at 30 km/h and the remaining two-thirds at 60 km/h. Find its average speed for the entire journey.",
    options: ["40 km/h", "42 km/h", "45 km/h", "48 km/h"],
    correctAnswer: 2
  },
  {
    topic: "Time, Speed & Distance",
    question: "A starts travelling from a point at 9:00 AM at a speed of 40 km/h. B starts from the same point at 10:00 AM at a speed of 60 km/h in the same direction. At what time will B catch A?",
    options: ["11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM"],
    correctAnswer: 2
  },
  {
    topic: "Time, Speed & Distance",
    question: "A person travels 40 km at 75% of his usual speed and takes 20 minutes more than his usual time. Find his usual speed.",
    options: ["36 km/h", "40 km/h", "45 km/h", "48 km/h"],
    correctAnswer: 1
  },

  // ==========================================
  // 5. RATIO & PROPORTION
  // ==========================================

  {
    topic: "Ratio & Proportion",
    question: "If A:B = 3:4 and B:C = 5:6, and the difference between C and A is 27, find the sum of A, B and C.",
    options: ["159", "168", "177", "186"],
    correctAnswer: 2
  },
  {
    topic: "Ratio & Proportion",
    question: "Divide ₹920 among A, B and C in the ratio 1/2 : 2/3 : 3/4. Find the share of C.",
    options: ["₹320", "₹340", "₹360", "₹380"],
    correctAnswer: 2
  },
  {
    topic: "Ratio & Proportion",
    question: "The incomes of A and B are in the ratio 5:4, and their expenditures are in the ratio 3:2. If A saves ₹1,800 and B saves ₹1,600, find the income of A.",
    options: ["₹2,800", "₹3,000", "₹3,200", "₹3,500"],
    correctAnswer: 1
  },
  {
    topic: "Ratio & Proportion",
    question: "A container contains milk and water in the ratio 7:3. If 20 litres of the mixture are removed and replaced with water, the resulting ratio becomes 7:5. What was the original quantity of the mixture?",
    options: ["100 litres", "110 litres", "120 litres", "140 litres"],
    correctAnswer: 2
  },
  {
    topic: "Ratio & Proportion",
    question: "The present ages of A and B are in the ratio 4:5. After 6 years, their ages will be in the ratio 5:6. Find the sum of their present ages.",
    options: ["45 years", "48 years", "54 years", "60 years"],
    correctAnswer: 2
  },

  // ==========================================
  // 6. CALENDAR
  // ==========================================

  {
    topic: "Calendar",
    question: "If 1 January 2024 was Monday, what day of the week was 1 March 2024?",
    options: ["Wednesday", "Thursday", "Friday", "Saturday"],
    correctAnswer: 2
  },
  {
    topic: "Calendar",
    question: "If the first day of a 31-day month is Wednesday, how many Sundays will occur in that month?",
    options: ["4", "5", "6", "Cannot be determined"],
    correctAnswer: 0
  },
  {
    topic: "Calendar",
    question: "Which of the following years is a leap year according to the Gregorian calendar?",
    options: ["1700", "1800", "1900", "2000"],
    correctAnswer: 3
  },
  {
    topic: "Calendar",
    question: "If 15 August 1947 was Friday, what day of the week was 26 January 1950?",
    options: ["Tuesday", "Wednesday", "Thursday", "Friday"],
    correctAnswer: 2
  },
  {
    topic: "Calendar",
    question: "Which of the following years has the same calendar as 2021?",
    options: ["2025", "2026", "2027", "2028"],
    correctAnswer: 2
  },

  // ==========================================
  // 7. CODING & DECODING
  // ==========================================

  {
    topic: "Coding & Decoding",
    question: "In a certain coding system, each letter of a word is shifted forward by consecutive positions starting from +1. The first letter moves one position forward, the second two positions forward, and so on. How will TABLE be coded?",
    options: ["UCEPJ", "UCFPJ", "VCEPJ", "UDEQJ"],
    correctAnswer: 0
  },
  {
    topic: "Coding & Decoding",
    question: "If the word PLANE is coded as UQFSJ by shifting every letter forward by 5 positions, how will BRIGHT be coded using the same rule?",
    options: ["GWNLMY", "GWNLMZ", "HWOMNY", "GVNLMY"],
    correctAnswer: 0
  },
  {
    topic: "Coding & Decoding",
    question: "In a certain code, every word is written in reverse order and then each letter is shifted one position forward in the alphabet. How will GARDEN be coded?",
    options: ["OFESBH", "OFESBI", "NEDRAG", "OFDSBH"],
    correctAnswer: 0
  },
  {
    topic: "Coding & Decoding",
    question: "In a coding language: red blue green = ka na pa; blue white black = na sa ta; green black pink = pa ta ma. Which code represents black?",
    options: ["ka", "na", "pa", "ta"],
    correctAnswer: 3
  },
  {
    topic: "Coding & Decoding",
    question: "In a certain code language: 'bring the book' = 'zo ki pa'; 'bring the pen' = 'zo ki ru'; 'read the book' = 'ma ki pa'. Which code represents read?",
    options: ["zo", "ki", "ma", "pa"],
    correctAnswer: 2
  },

  // ==========================================
  // 8. BLOOD RELATIONS
  // ==========================================

  {
    topic: "Blood Relations",
    question: "A is the mother of B. C is the brother of B. D is the father of A, and E is the mother of D. How is E related to C?",
    options: ["Grandmother", "Great-grandmother", "Aunt", "Mother"],
    correctAnswer: 1
  },
  {
    topic: "Blood Relations",
    question: "P is the son of Q. Q is the sister of R, and R is the father of S. How is P related to S?",
    options: ["Brother", "Uncle", "Cousin", "Nephew"],
    correctAnswer: 2
  },
  {
    topic: "Blood Relations",
    question: "Pointing towards a man, Neha said, 'His mother is the only daughter of my mother's father.' How is the man related to Neha?",
    options: ["Brother", "Son", "Nephew", "Cousin"],
    correctAnswer: 0
  },
  {
    topic: "Blood Relations",
    question: "A's father is the son of B. If B is a female, how is A related to B?",
    options: ["Son", "Daughter", "Grandchild", "Nephew"],
    correctAnswer: 2
  },
  {
    topic: "Blood Relations",
    question: "M is the sister of N. N is the father of P, and P is the mother of Q. How is M related to Q?",
    options: ["Aunt", "Grandmother", "Great-aunt", "Sister"],
    correctAnswer: 2
  },

  // ==========================================
  // 9. DIRECTION & SENSE
  // ==========================================

  {
    topic: "Direction & Sense",
    question: "A person walks 8 metres north, turns right and walks 6 metres, then turns right again and walks 8 metres. Finally, he turns left and walks 3 metres. How far and in which direction is he from his starting point?",
    options: ["6 metres East", "9 metres East", "9 metres West", "3 metres South"],
    correctAnswer: 1
  },
  {
    topic: "Direction & Sense",
    question: "A person is initially facing south. He turns 135° clockwise and then 90° anticlockwise. Which direction is he facing now?",
    options: ["North-West", "South-West", "South-East", "North-East"],
    correctAnswer: 1
  },
  {
    topic: "Direction & Sense",
    question: "A person walks 10 metres east, then 6 metres north, then 10 metres west, and finally 2 metres south. How far is he from his starting point?",
    options: ["2 metres", "4 metres", "6 metres", "8 metres"],
    correctAnswer: 1
  },
  {
    topic: "Direction & Sense",
    question: "Q is 5 km north of P. R is 12 km east of Q, and S is 5 km south of R. In which direction is S with respect to P?",
    options: ["North", "South", "East", "South-East"],
    correctAnswer: 2
  },
  {
    topic: "Direction & Sense",
    question: "A person is facing east. He turns 45° left, then 180° right, and finally 90° left. Which direction is he facing?",
    options: ["North-East", "South-West", "South-East", "North-West"],
    correctAnswer: 2
  },

  // ==========================================
  // 10. VERBS
  // ==========================================

  {
    topic: "Verbs",
    question: "Neither the manager nor the employees _____ willing to accept the proposal.",
    options: ["was", "were", "is", "has been"],
    correctAnswer: 1
  },
  {
    topic: "Verbs",
    question: "Hardly had the train _____ the station when it started raining heavily.",
    options: ["leave", "leaving", "left", "leaves"],
    correctAnswer: 2
  },
  {
    topic: "Verbs",
    question: "If I _____ in your position, I would reconsider the decision.",
    options: ["am", "was", "were", "have been"],
    correctAnswer: 2
  },
  {
    topic: "Verbs",
    question: "Each of the candidates, along with their supporters, _____ required to submit the documents.",
    options: ["are", "were", "have been", "is"],
    correctAnswer: 3
  },
  {
    topic: "Verbs",
    question: "The manager insisted that every employee _____ present at the meeting.",
    options: ["is", "was", "be", "has been"],
    correctAnswer: 2
  },

  // ==========================================
  // 11. ARTICLES
  // ==========================================

  {
    topic: "Articles",
    question: "She has _____ unique ability to solve complex mathematical problems.",
    options: ["a", "an", "the", "No article"],
    correctAnswer: 0
  },
  {
    topic: "Articles",
    question: "He is _____ MBA graduate from a reputed university.",
    options: ["a", "an", "the", "No article"],
    correctAnswer: 1
  },
  {
    topic: "Articles",
    question: "The board appointed her _____ treasurer of the organization.",
    options: ["a", "an", "the", "No article"],
    correctAnswer: 3
  },
  {
    topic: "Articles",
    question: "_____ rich should contribute towards the welfare of _____ poor.",
    options: ["A, the", "The, the", "The, a", "No article, the"],
    correctAnswer: 1
  },
  {
    topic: "Articles",
    question: "He was sent to _____ prison as punishment for committing the offence.",
    options: ["a", "an", "the", "No article"],
    correctAnswer: 3
  }

];

// Verify total question count
console.log("Total Questions:", questions.length);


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
                (answer === questions[index].answer ? 1 : 0);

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

