/** Имитация чата Telegram: циклический диалог менеджера с двумя анонимами */
const AUTO_REPLY =
  "Ваша заявка принята. Для подробного и оперативного ответа, пожалуйста, воспользуйтесь формой обратной связи на этой странице.";

const CYCLE_SCRIPT = [
  { from: "anon1", name: "Аноним", text: "Добрый день! Подскажите, когда будет доступна полная версия материалов?", delay: 0 },
  { from: "manager", name: "Роман · менеджер", text: AUTO_REPLY, delay: 8000 },
  { from: "anon2", name: "Аноним", text: "Оплатил курс вчера вечером. Куда прислать данные чека?", delay: 18000 },
  { from: "manager", name: "Роман · менеджер", text: AUTO_REPLY, delay: 26000 },
  { from: "anon1", name: "Аноним", text: "Спасибо, отправлю через форму.", delay: 38000 },
  { from: "manager", name: "Роман · менеджер", text: "Будем рады помочь. Хорошего дня!", delay: 45000 },
];

let cycleTimers = [];
let cycleRunning = false;

document.addEventListener("DOMContentLoaded", () => {
  const widget = document.getElementById("tg-chat");
  if (!widget) return;

  const header = widget.querySelector(".tg-chat-header");
  const toggle = widget.querySelector(".tg-toggle");
  const sendBtn = document.getElementById("tg-send");
  const input = document.getElementById("tg-input");

  function toggleChat() {
    const wasCollapsed = widget.classList.contains("collapsed");
    widget.classList.toggle("collapsed");
    updateToggleIcon();
    if (wasCollapsed && !widget.classList.contains("collapsed") && !cycleRunning) {
      startCycle();
    }
  }

  function updateToggleIcon() {
    if (toggle) toggle.textContent = widget.classList.contains("collapsed") ? "▲" : "▼";
  }

  updateToggleIcon();

  header?.addEventListener("click", (e) => {
    if (e.target.closest(".tg-toggle")) return;
    toggleChat();
  });

  toggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleChat();
  });

  sendBtn?.addEventListener("click", () => sendUserMessage());
  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendUserMessage();
  });

  if (!widget.classList.contains("collapsed")) {
    startCycle();
  }

  const observer = new MutationObserver(() => {
    if (!widget.classList.contains("collapsed") && !cycleRunning) {
      startCycle();
    }
  });
  observer.observe(widget, { attributes: true, attributeFilter: ["class"] });
});

function startCycle() {
  stopCycle();
  cycleRunning = true;
  const body = document.getElementById("tg-messages");
  if (!body) return;
  body.innerHTML = "";

  const totalDuration = CYCLE_SCRIPT[CYCLE_SCRIPT.length - 1].delay + 12000;

  CYCLE_SCRIPT.forEach((item) => {
    const t = setTimeout(() => {
      appendMessage(body, item);
      scrollToBottom(body);
    }, item.delay);
    cycleTimers.push(t);
  });

  const loop = setTimeout(() => {
    cycleRunning = false;
    startCycle();
  }, totalDuration);
  cycleTimers.push(loop);
}

function stopCycle() {
  cycleTimers.forEach(clearTimeout);
  cycleTimers = [];
}

function appendMessage(container, { from, name, text }) {
  const div = document.createElement("div");
  div.className = "tg-msg " + (from === "manager" ? "in manager" : "out");
  div.innerHTML = `<div class="tg-name">${escapeHtml(name)}</div>${escapeHtml(text)}`;
  container.appendChild(div);
}

function sendUserMessage() {
  const input = document.getElementById("tg-input");
  const body = document.getElementById("tg-messages");
  if (!input || !body || !input.value.trim()) return;

  const text = input.value.trim();
  input.value = "";

  appendMessage(body, { from: "user", name: "Вы", text });
  scrollToBottom(body);

  setTimeout(() => {
    appendMessage(body, {
      from: "manager",
      name: "Роман · менеджер",
      text: AUTO_REPLY,
    });
    scrollToBottom(body);
  }, 1500 + Math.random() * 1000);
}

function scrollToBottom(el) {
  el.scrollTop = el.scrollHeight;
}

function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}
