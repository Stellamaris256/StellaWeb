const questions = [
  {
    question: "What does typeof null return?",
    options: [
      "Object",
      "null",
      "underfined",
      "string"
    ],
    answer: 0
  },

  {
    question:
      "What is a promise in JS?",
    options: [
      "An object for async computation",
      "A synchronouus function",
      "A variable declaration",
      "A loop type"
      ],
    answer: 0
  },

  {
    question:
      "How do you call a function test() ?",
    options: [
     "execute test()",
     "test()",
     "null()",
     "call()",
    ],
    answer: 1
  },

  {
    question:
     "What does Array.prototype.map() do?",
    options: [
        "Sorts elements",
        "Adds elements",
        "Remove elements",
        "Transform elements",
    ],
    answer: 3
  },

  {
    question: "How do you declare a variable in JS (ES6+)?",
    options: [
      "var x = 10",
      "const x = undefined",
      "let x = 10",
      "variable x = 10",
    ],
    answer: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("nextButton");
const scoreElement = document.getElementById("result");


function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;
  optionsElement.innerHTML = "";
    
  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.innerText = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectAnswer(index));
    optionsElement.appendChild(button);
  });

  nextButton.style.display = "none";
}

function selectAnswer(selectedIndex) {
  const currentQuestion = questions[currentQuestionIndex];
  const options = document.querySelectorAll(".option");
  if (selectedIndex === currentQuestion.answer) {
    options[selectedIndex].classList.add("correct");
    score++;
  } else {
    options[selectedIndex].classList.add("wrong");
    options[currentQuestion.answer].classList.add("correct");
  }
  disableOptions();
}

function disableOptions() {
  const options = document.querySelectorAll(".option");
  options.forEach((option) => (option.disabled = true));
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("result");
  scoreElement.classList.remove("result");
  scoreElement.innerHTML =  `
    <h2>Result</h2>
    <p id="score">Your score: ${score}</p>
    <button onclick="quizReload()">Restart Quiz</button>
  `;
}

function quizReload () {
  currentQuestionIndex = 0;
  score = 0;
  scoreElement.classList.add("result");
  document.getElementById("quiz").classList.remove("result");
  loadQuestion();
}

loadQuestion();