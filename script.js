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
const restartBtn = document.getElementById("restart-btn");
const terminalStatus = document.getElementById("terminal-status");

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
  terminalStatus.textContent = "awaiting input from user...";
  terminalStatus.classList.remove("verdict");
}

function showResult(isShower) {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  terminalStatus.textContent = isShower ? SHOWER_RESULT : NO_SHOWER_RESULT;
  terminalStatus.classList.add("verdict");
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

document.querySelectorAll(".quiz-btn").forEach((btn) => {
  btn.addEventListener("click", () => handleAnswer(btn.dataset.answer));
});

restartBtn.addEventListener("click", restart);

showQuestion(0);

// ---------- visitor counter ----------

const COUNTER_BASE = 487;
const storedCount = parseInt(localStorage.getItem("shower-visit-count") || "0", 10);
const visitCount = storedCount > 0 ? storedCount + 1 : COUNTER_BASE;
localStorage.setItem("shower-visit-count", String(visitCount));

const paddedCount = String(visitCount).padStart(6, "0");
const marqueeCount = document.getElementById("marquee-count");
if (marqueeCount) {
  marqueeCount.textContent = paddedCount;
}

// ---------- taskbar clock ----------

function updateClock() {
  const clockEl = document.getElementById("taskbar-clock");
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  clockEl.textContent = `${hours}:${minutes} ${ampm}`;
}

updateClock();
setInterval(updateClock, 1000 * 30);

// ---------- guestbook ----------

const guestbookForm = document.getElementById("guestbook-form");
const guestbookName = document.getElementById("guestbook-name");
const guestbookEntries = document.getElementById("guestbook-entries");

const GUESTBOOK_REACTIONS = [
  "showered immediately. thank you for your service.",
  "did not shower. rebel.",
  "bookmarked this on my Trapper Keeper.",
  "told 3 friends about this site via AIM.",
  "still thinking about it tbh.",
];

guestbookForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = guestbookName.value.trim();
  if (!name) return;

  const reaction = GUESTBOOK_REACTIONS[Math.floor(Math.random() * GUESTBOOK_REACTIONS.length)];
  const entry = document.createElement("li");
  const strong = document.createElement("strong");
  strong.textContent = `${name}:`;
  entry.appendChild(strong);
  entry.appendChild(document.createTextNode(` ${reaction}`));
  guestbookEntries.prepend(entry);

  guestbookName.value = "";
});
