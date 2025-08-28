const questions = [
  {
    question: "What is dependency injection in Angular?",
    options: [
      "A way to handle routes",
      "A way to manage services",
      "A way to create directives",
      "A way to style components"
    ],
    answer: 1
  },

  {
    question:
      "How do you create a component in Angular",
    options: [
      "Writiong a service",
      "Creating a module",
      "Using Angular CLI ng generate component",
      "Defining a route"
      ],
    answer: 2
  },

  {
    question:
      "What is an Angular service?",
    options: [
     "A template",
     "A UI component",
     "A routing module",
     "Encapsulates reusable logic/data",
    ],
    answer: 3
  },

  {
    question:
     "How do you handle routing in Angular?",
    options: [
        "Using Services",
        "Using Directives",
        "Using RouterModule",
        "Using Pipes",
    ],
    answer: 2
  },

  {
    question: "What is an Angular module",
    options: [
      "Groups related components/services",
      "A single component",
      "A template file",
      "A service component",
    ],
    answer: 0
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