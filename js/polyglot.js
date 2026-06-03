const PHRASES = [
  { ru: "Добрый день", en: "Good afternoon", wrong: ["Good night", "Good morning"] },
  { ru: "Спасибо", en: "Thank you", wrong: ["Please", "Sorry"] },
  { ru: "Пожалуйста", en: "Please", wrong: ["Thanks", "Hello"] },
  { ru: "Извините", en: "Excuse me", wrong: ["Welcome", "Goodbye"] },
  { ru: "До свидания", en: "Goodbye", wrong: ["Hello", "See you later"] },
  { ru: "Как дела?", en: "How are you?", wrong: ["What is your name?", "Where are you?"] },
  { ru: "Меня зовут…", en: "My name is…", wrong: ["I am fine", "Nice to meet you"] },
  { ru: "Очень приятно", en: "Nice to meet you", wrong: ["See you soon", "Take care"] },
  { ru: "Я не понимаю", en: "I don't understand", wrong: ["I agree", "I know"] },
  { ru: "Говорите, пожалуйста, медленнее", en: "Please speak more slowly", wrong: ["Speak louder", "Repeat that"] },
  { ru: "Сколько это стоит?", en: "How much does it cost?", wrong: ["What time is it?", "Where is it?"] },
  { ru: "Где находится…?", en: "Where is…?", wrong: ["When is…?", "Who is…?"] },
  { ru: "Мне нужна помощь", en: "I need help", wrong: ["I am busy", "I am ready"] },
  { ru: "Можно счёт, пожалуйста?", en: "Can I have the bill, please?", wrong: ["Can I have water?", "Can I sit here?"] },
  { ru: "Хорошего дня!", en: "Have a nice day!", wrong: ["Good luck!", "Sweet dreams!"] },
];

let clovers = 0;
let currentIndex = 0;
let shuffled = [];

document.addEventListener("DOMContentLoaded", () => {
  loadClovers();
  updateBalance();
  startRound();
  document.getElementById("btn-feed")?.addEventListener("click", feedTurtle);
  document.getElementById("btn-info")?.addEventListener("click", () => {
    document.getElementById("modal-tutorial")?.classList.add("open");
  });
});

function loadClovers() {
  const saved = localStorage.getItem("timlily_clovers");
  clovers = saved ? parseInt(saved, 10) || 0 : 0;
}

function saveClovers() {
  localStorage.setItem("timlily_clovers", String(clovers));
}

function updateBalance() {
  const el = document.getElementById("clover-count");
  if (el) el.textContent = String(clovers);
  const feed = document.getElementById("btn-feed");
  if (feed) feed.disabled = clovers < 1;
}

function shufflePhrases() {
  shuffled = [...PHRASES].sort(() => Math.random() - 0.5);
  currentIndex = 0;
}

function startRound() {
  if (!shuffled.length || currentIndex >= shuffled.length) shufflePhrases();
  const phrase = shuffled[currentIndex];
  const prompt = document.getElementById("phrase-prompt");
  const ru = document.getElementById("phrase-ru");
  const progress = document.getElementById("game-progress");
  const container = document.getElementById("answer-buttons");

  if (ru) ru.textContent = "Переведите на английский:";
  if (prompt) prompt.textContent = phrase.ru;
  if (progress) {
    progress.textContent = `Фраза ${currentIndex + 1} из ${PHRASES.length}`;
  }

  const options = [phrase.en, ...phrase.wrong].sort(() => Math.random() - 0.5);
  if (!container) return;
  container.innerHTML = "";

  options.forEach((text) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer-btn";
    btn.textContent = text;
    btn.addEventListener("click", () => handleAnswer(btn, text === phrase.en));
    container.appendChild(btn);
  });
}

function handleAnswer(btn, correct) {
  document.querySelectorAll(".answer-btn").forEach((b) => (b.disabled = true));
  if (correct) {
    btn.classList.add("correct");
    clovers += 1;
    saveClovers();
    updateBalance();
    showToast("🍀 Верно! +1 Клевер");
    setTimeout(() => {
      currentIndex += 1;
      if (currentIndex >= PHRASES.length) {
        showToast("Круг пройден! Начинаем снова 🍀");
        shufflePhrases();
      }
      startRound();
    }, 900);
  } else {
    btn.classList.add("wrong");
    showToast("Попробуйте ещё раз в следующей фразе");
    setTimeout(() => {
      currentIndex += 1;
      if (currentIndex >= PHRASES.length) shufflePhrases();
      startRound();
    }, 1200);
  }
}

function showToast(msg) {
  const t = document.getElementById("feedback-toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function feedTurtle() {
  if (clovers < 1) return;
  clovers -= 1;
  saveClovers();
  updateBalance();
  const reaction = document.getElementById("turtle-reaction");
  if (reaction) {
    reaction.textContent = "😊 🐢 😄";
    setTimeout(() => {
      reaction.textContent = "";
    }, 2500);
  }
}
