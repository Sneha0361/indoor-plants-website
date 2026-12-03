 
const questions = [
    {
        question: "Which plant is known for its purple flowers?",
        answer: "Lavender"
    },
    {
        question: "Which plant is known for its white flowers?",
        answer: "Peace Lily"
    },
    {
        question: "Which plant has tall, upright leaves?",
        answer: "Snake Plant"
    }
];

const userAnswers = [];
let currentQuestion = 0;

const questionDisplay = document.querySelector("#question");
const answerInput = document.querySelector("#answer");
const checkButton = document.querySelector("#check");
const restartButton = document.querySelector("#restart");
const resultDisplay = document.querySelector("#result");
const scoreDisplay = document.querySelector("#score");

// Displays the current quiz question.
function showQuestion() {
    questionDisplay.textContent = questions[currentQuestion].question;
    answerInput.value = "";
}

// Checks the selected answer and moves to the next question.
function checkAnswer() {
    const userAnswer = answerInput.value;

    if (userAnswer === "") {
        resultDisplay.textContent = "Please choose an answer.";
        return;
    }

    userAnswers.push(userAnswer);

    if (userAnswer === questions[currentQuestion].answer) {
        resultDisplay.textContent = "Correct!";
    } else {
        resultDisplay.textContent = "Incorrect. The correct answer is " + questions[currentQuestion].answer + ".";
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        questionDisplay.textContent = "Quiz completed!";
        answerInput.disabled = true;
        checkButton.disabled = true;
        showFinalScore();
    }
}

// Uses a loop to calculate the final quiz score.
function showFinalScore() {
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        if (userAnswers[i] === questions[i].answer) {
            score++;
        }
    }

    scoreDisplay.textContent = "Your final score is " + score + " out of " + questions.length + ".";
}

// Restarts the quiz from the first question.
function restartQuiz() {
    currentQuestion = 0;
    userAnswers.length = 0;

    answerInput.disabled = false;
    checkButton.disabled = false;

    resultDisplay.textContent = "";
    scoreDisplay.textContent = "";

    showQuestion();
}

// Displays the first question and listens for button clicks.
showQuestion();
checkButton.addEventListener("click", checkAnswer);
restartButton.addEventListener("click", restartQuiz);
