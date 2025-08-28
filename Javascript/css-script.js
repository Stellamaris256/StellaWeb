const questions = [
  {
    question: "What is full meaning of CSS?",
    options: [
      "Cacading Style Sheet.",
      "Cascading Sheet Style.",
      "Cascading Style Sheet.",
      "Cacading Sheet Style."
      
    ],
    answer: 2
  },

  {
    question:
      "What does box-sizing: border-box; do?",
    options: [
        "It inclues padding and border in element width/height",
        "It exclues padding and border from element width/height",
        "It adds margin to width/height",
        "It does nothing"
    ],
    answer: 0
  },

  {
    question:
      "What's the purpose of z-index?",
    options: [
      "To position elements vertically",
      "To control stacking order of positioned elements",
      "To add shadows",
      "To change text color"
    ],
    answer: 1
  },

  {
    question:
      "How do you make a flex container?",
    options: [
      "display: inline",
      "display: block",
      "display: flex",
      "display: auto",
    ],
    answer: 2
  },

  {
    question: "What does !important do in CSS?",
    options: [
    "Adds animation",
    "Removes styles",
    "Does nothing",
    "Overrides other style",
    ],
    answer: 3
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