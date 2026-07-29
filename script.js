const questions = [
  { id: "developer", text: "Are you a developer?", trigger: true },
  { id: "horoscopes", text: "Do you believe in horoscopes?", trigger: true },
  { id: "pilates", text: "Did you do a pilates class today?", trigger: false },
  {
    id: "matPilates",
    text: "Was it a mat class?",
    trigger: true,
    parent: "pilates",
    requiredParentAnswer: "yes",
  },
];

const SHOWER_RESULT = "honey, sorry to break it to you but it's time to take a shower.";
const NO_SHOWER_RESULT = "oh girl ur soooo fine, no shower needed today, love. enjoy the day.";

let currentIndex = 0;

const questionText = document.getElementById("question-text");
const progressEl = document.getElementById("progress");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const resultEyebrow = document.getElementById("result-eyebrow");
const resultText = document.getElementById("result-text");
const restartBtn = document.getElementById("restart-btn");

function nextQuestionIndex(fromIndex) {
  let i = fromIndex;
  while (i < questions.length) {
    const q = questions[i];
    if (q.parent) {
      const parentIndex = questions.findIndex((p) => p.id === q.parent);
      const parentAnswer = questions[parentIndex].answer;
      if (parentAnswer !== q.requiredParentAnswer) {
        i++;
        continue;
      }
    }
    return i;
  }
  return -1;
}

function showQuestion(index) {
  currentIndex = index;
  const q = questions[index];
  questionText.textContent = q.text;
  progressEl.textContent = `question ${index + 1} of ${questions.length}`;
}

function showResult(isShower) {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  resultEyebrow.textContent = isShower ? "the verdict" : "the verdict";
  resultText.textContent = isShower ? SHOWER_RESULT : NO_SHOWER_RESULT;
}

function handleAnswer(answer) {
  const q = questions[currentIndex];
  q.answer = answer;

  if (q.trigger && answer === "yes") {
    showResult(true);
    return;
  }

  const next = nextQuestionIndex(currentIndex + 1);
  if (next === -1) {
    showResult(false);
    return;
  }
  showQuestion(next);
}

function restart() {
  questions.forEach((q) => delete q.answer);
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion(0);
}

document.querySelectorAll(".option-btn").forEach((btn) => {
  btn.addEventListener("click", () => handleAnswer(btn.dataset.answer));
});

restartBtn.addEventListener("click", restart);

showQuestion(0);
