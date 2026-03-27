const questions = [
  {
    type: "single",
    question: "Which language is used for web development?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
  },
  {
    type: "multi",
    question: "Select frontend technologies:",
    options: ["HTML", "CSS", "Node.js", "JavaScript"],
    answer: ["HTML", "CSS", "JavaScript"]
  },
  {
    type: "fill",
    question: "HTML stands for ______.",
    answer: "HyperText Markup Language"
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const fillInput = document.getElementById("fillInput");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

// LOAD QUESTION
function loadQuestion() {
  const q = questions[currentIndex];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  fillInput.style.display = "none";

  // SINGLE SELECT
  if (q.type === "single") {
    q.options.forEach(opt => {
      const div = document.createElement("div");
      div.classList.add("option");
      div.textContent = opt;

      div.addEventListener("click", () => {
        document.querySelectorAll(".option").forEach(el => el.classList.remove("selected"));
        div.classList.add("selected");

        // store selected value
        div.dataset.selected = opt;
      });

      optionsEl.appendChild(div);
    });
  }

  // MULTI SELECT
  else if (q.type === "multi") {
    q.options.forEach(opt => {
      const div = document.createElement("div");
      div.classList.add("option");
      div.textContent = opt;

      div.addEventListener("click", () => {
        div.classList.toggle("selected");
      });

      optionsEl.appendChild(div);
    });
  }

  // FILL IN THE BLANK
  else if (q.type === "fill") {
    fillInput.style.display = "block";
    fillInput.value = "";
  }
}

// CHECK ANSWER
function checkAnswer() {
  const q = questions[currentIndex];

  // SINGLE
  if (q.type === "single") {
    const selected = document.querySelector(".option.selected");
    if (selected && selected.textContent === q.answer) {
      score++;
    }
  }

  // MULTI
  else if (q.type === "multi") {
    const selected = [...document.querySelectorAll(".option.selected")]
      .map(el => el.textContent);

    if (JSON.stringify(selected.sort()) === JSON.stringify(q.answer.sort())) {
      score++;
    }
  }

  // FILL (CASE-SENSITIVE)
  else if (q.type === "fill") {
    if (fillInput.value.trim() === q.answer) {
      score++;
    }
  }
}

// NEXT BUTTON
nextBtn.addEventListener("click", () => {
  checkAnswer();
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz-box").style.display = "none";
    resultEl.style.display = "block";
    resultEl.textContent = `Your Score: ${score} / ${questions.length}`;
  }
});

// INITIAL LOAD
loadQuestion();