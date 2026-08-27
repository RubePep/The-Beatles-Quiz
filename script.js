const questions = [
    {
        question: "On 31st December 1960, which venue in Liverpool did The Beatles perform at?",
        answers: [
            { text: "Casbah Coffee Club", correct: true},
            { text: "Blue Angel", correct: false},
            { text: "The Jacaranda", correct: false},
            { text: "The Cavern", correct: false},
        ]
    },
    {
        question: "Who produced their first recording session with Tony Sheridan in Hamburg on 22nd June 1961?",
        answers: [
            { text: "Bruno Koschmider", correct: false},
            { text: "Bert Kaempfert", correct: true},
            { text: "Howie Casey", correct: false},
            { text: "Allan Williams", correct: false},
        ]
    },
    {
        question: "What was the B-side of The Beatles' debut single, 'Love Me Do'?",
        answers: [
            { text: "Chains", correct: false},
            { text: "How Do You Do It?", correct: false},
            { text: "P.S. I Love You", correct: true},
            { text: "Ask Me Why", correct: false},
        ]
    },
    {
        question: "Which weekly radio show dedicated to them ran for 15 episodes on the BBC Light Programme in 1963?",
        answers: [
            { text: "From Us To You", correct: false},
            { text: "Beat Show", correct: false},
            { text: "It's Beatle Time", correct: false},
            { text: "Pop Go The Beatles", correct: true},
        ]
    },
    {
        question: "On 9th February 1964, which US TV show did The Beatles perform on?",
        answers: [
            { text: "The Ed Sullivan Show", correct: true},
            { text: "American Bandstand", correct: false},
            { text: "The Smothers Brothers Comedy Hour", correct: false},
            { text: "Shindig!", correct: false},
        ]
    },
    {
        question: "How many people attended their record-breaking performance at Shea Stadium on 15th August 1965?",
        answers: [
            { text: "25,000", correct: false},
            { text: "55,600", correct: true},
            { text: "10,000", correct: false},
            { text: "20,300", correct: false},
        ]
    },
    {
        question: "On 20th May 1966, The Beatles filmed promo clips in Chiswick House in London for which two songs?",
        answers: [
            { text: "Yellow Submarine and Eleanor Rigby", correct: false},
            { text: "Can't Buy Me Love and Things We Said Today", correct: false},
            { text: "Paperback Writer and Rain", correct: true},
            { text: "Doctor Robert and For No One", correct: false},
        ]
    },
    {
        question: "Which pop artist, along with his wife Jann Haworth, designed the album cover for 'Sgt Pepper's Lonely Hearts Club Band'?",
        answers: [
            { text: "Andy Warhol", correct: false},
            { text: "Roy Lichtenstein", correct: false},
            { text: "Michael Cooper", correct: false},
            { text: "Peter Blake", correct: true},
        ]
    },
    {
        question: "'Hey Jude' was The Beatles' first release on which record label in August 1968?",
        answers: [
            { text: "Apple", correct: true},
            { text: "Philips", correct: false},
            { text: "Polydor", correct: false},
            { text: "Eric", correct: false},
        ]
    },
    {
        question: "Who took the photograph that was used on the front cover of 'Abbey Road'?",
        answers: [
            { text: "Linda McCartney", correct: false},
            { text: "Iain Macmillan", correct: true},
            { text: "Ethan Russell", correct: false},
            { text: "Dezo Hoffmann", correct: false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNumber = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNumber + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}


function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    if (isCorrect) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You got ${score} out of ${questions.length}! `;
    nextButton.innerHTML = "Start Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();