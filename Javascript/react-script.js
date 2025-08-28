const questions = [
  {
    question: "What are React components?",
    options: [
      "Reusable UI pieces",
      "Backend services",
      "Database connectors",
      "Style sheets"
    ],
    answer: 0
  },

  {
    question:
      "How do you create a state in a functional component?",
    options: [
      "useReducer",
      "useState",
      "useEffect",
      "useContext"
      ],
    answer: 1
  },

  {
    question:
      "What does JSX do in React?",
    options: [
     "Allow HTML-like syntax in js",
     "Compiles CSS",
     "Manages state",
     "Creates APIs",
    ],
    answer: 0
  },

  {
    question:
     "How do you pass data to a child component?",
    options: [
        "Via context",
        "Via state",
        "Via refs",
        "Via props",
    ],
    answer: 3
  },

//   {
//     question: "W",
//     options: [
//       "A class component",
//       "A lifecycle method",
//       "Funct",
//       "A CSS module",
//     ],
//     answer: 2
//   }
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