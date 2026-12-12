const quizzes = {
  pf: {
    title: "Programming Fundamentals",
    questions: [
      {
        q: "Which loop runs a known number of times?",
        options: ["while loop", "for loop", "infinite loop"],
        answer: 1
      },
      {
        q: "What does an 'if' statement do?",
        options: [
          "Repeats code forever",
          "Makes a decision based on a condition",
          "Deletes a variable"
        ],
        answer: 1
      },
      {
        q: "Which data type usually stores whole numbers?",
        options: ["String", "Integer", "Boolean"],
        answer: 1
      },
      {
        q: "What is a variable in programming?",
        options: [
          "A named box that stores data in memory",
          "A keyboard key",
          "A monitor cable"
        ],
        answer: 0
      }
    ]
  },
  aict: {
    title: "AICT",
    questions: [
      {
        q: "What does CPU stand for?",
        options: [
          "Central Processing Unit",
          "Computer Personal Unit",
          "Central Program Utility"
        ],
        answer: 0
      },
      {
        q: "Which memory loses its data when power is turned off?",
        options: ["ROM", "Hard Disk", "RAM"],
        answer: 2
      },
      {
        q: "Which device connects a local network to the internet?",
        options: ["Router", "Scanner", "Speaker"],
        answer: 0
      },
      {
        q: "Which software manages computer hardware and other programs?",
        options: ["Operating System", "Web Browser", "Spreadsheet"],
        answer: 0
      }
    ]
  },
  fe: {
    title: "Functional English",
    questions: [
      {
        q: "Which word is a verb in: 'Ali writes neat notes.'?",
        options: ["Ali", "writes", "notes"],
        answer: 1
      },
      {
        q: "Choose the grammatically correct sentence:",
        options: [
          "She don't like tea.",
          "She doesn't likes tea.",
          "She doesn't like tea."
        ],
        answer: 2
      },
      {
        q: "Which word is an adjective in: 'It was a sunny morning.'?",
        options: ["sunny", "morning", "was"],
        answer: 0
      },
      {
        q: "Which word is a noun in: 'Reading builds focus.'?",
        options: ["builds", "focus", "quickly"],
        answer: 1
      }
    ]
  }
};

let currentSubject = null;
let currentIndex = 0;
let userAnswers = [];

function startQuiz(subjectKey) {
  currentSubject = subjectKey;
  currentIndex = 0;
  userAnswers = new Array(quizzes[subjectKey].questions.length).fill(null);

  document.getElementById("quiz-title").textContent = quizzes[subjectKey].title;
  document.getElementById("result-box").classList.add("hidden");
  document.getElementById("result-box").innerHTML = "";
  document.getElementById("quiz-box").classList.remove("hidden");

  renderQuestion();
  updateProgress();
  document.getElementById("quiz-box").scrollIntoView({ behavior: "smooth" });
}

function renderQuestion() {
  const questions = quizzes[currentSubject].questions;
  const item = questions[currentIndex];
  const area = document.getElementById("single-question-area");

  document.getElementById("q-counter").textContent =
    "Question " + (currentIndex + 1) + " of " + questions.length;

  let optionsHtml = "";
  item.options.forEach((opt, idx) => {
    const checked = userAnswers[currentIndex] === idx ? "checked" : "";
    optionsHtml += `
      <label class="option-item">
        <input type="radio" name="currentOption" value="${idx}" ${checked} onchange="selectOption(${idx})" />
        <span>${opt}</span>
      </label>
    `;
  });

  area.innerHTML = `
    <p class="question-text">${currentIndex + 1}. ${item.q}</p>
    ${optionsHtml}
  `;

  document.getElementById("prev-btn").disabled = currentIndex === 0;

  const isLast = currentIndex === questions.length - 1;
  document.getElementById("next-btn").classList.toggle("hidden", isLast);
  document.getElementById("submit-btn").classList.toggle("hidden", !isLast);
}

function selectOption(optionIndex) {
  userAnswers[currentIndex] = optionIndex;
  updateProgress();
}

function updateProgress() {
  const total = quizzes[currentSubject].questions.length;
  const attempted = userAnswers.filter((ans) => ans !== null).length;
  const remaining = total - attempted;
  const percent = (attempted / total) * 100;

  document.getElementById("attempted-label").textContent = "Attempted: " + attempted;
  document.getElementById("remaining-label").textContent = "Remaining: " + remaining;
  document.getElementById("progress-fill").style.width = percent + "%";
}

function nextQuestion() {
  if (currentIndex < quizzes[currentSubject].questions.length - 1) {
    currentIndex++;
    renderQuestion();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

function submitQuiz() {
  const questions = quizzes[currentSubject].questions;
  let score = 0;

  questions.forEach((item, idx) => {
    if (userAnswers[idx] === item.answer) {
      score++;
    }
  });

  const attempted = userAnswers.filter((ans) => ans !== null).length;
  const resultBox = document.getElementById("result-box");
  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `
    <p>Score: ${score} / ${questions.length}</p>
    <p>Attempted: ${attempted} of ${questions.length} questions</p>
  `;
}

function closeQuiz() {
  document.getElementById("quiz-box").classList.add("hidden");
}