/** 40 языков — заглушки, ссылки ведут на библиотеку материалов */
const LANGUAGES = [
  { id: "en", name: "Английский" },
  { id: "de", name: "Немецкий" },
  { id: "fr", name: "Французский" },
  { id: "es", name: "Испанский" },
  { id: "it", name: "Итальянский" },
  { id: "pt", name: "Португальский" },
  { id: "zh", name: "Китайский" },
  { id: "ja", name: "Японский" },
  { id: "ko", name: "Корейский" },
  { id: "ar", name: "Арабский" },
  { id: "tr", name: "Турецкий" },
  { id: "pl", name: "Польский" },
  { id: "uk", name: "Украинский" },
  { id: "cs", name: "Чешский" },
  { id: "nl", name: "Нидерландский" },
  { id: "sv", name: "Шведский" },
  { id: "no", name: "Норвежский" },
  { id: "da", name: "Датский" },
  { id: "fi", name: "Финский" },
  { id: "el", name: "Греческий" },
  { id: "he", name: "Иврит" },
  { id: "hi", name: "Хинди" },
  { id: "th", name: "Тайский" },
  { id: "vi", name: "Вьетнамский" },
  { id: "id", name: "Индонезийский" },
  { id: "ms", name: "Малайский" },
  { id: "ro", name: "Румынский" },
  { id: "hu", name: "Венгерский" },
  { id: "bg", name: "Болгарский" },
  { id: "sr", name: "Сербский" },
  { id: "hr", name: "Хорватский" },
  { id: "sk", name: "Словацкий" },
  { id: "sl", name: "Словенский" },
  { id: "lt", name: "Литовский" },
  { id: "lv", name: "Латвийский" },
  { id: "et", name: "Эстонский" },
  { id: "fa", name: "Персидский" },
  { id: "sw", name: "Суахили" },
  { id: "ca", name: "Каталанский" },
  { id: "ga", name: "Ирландский" },
];

function renderLanguageGrid(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const base = "library.html";
  el.innerHTML = LANGUAGES.map(
    (lang) =>
      `<li><a href="${base}?course=${lang.id}">${lang.name}</a></li>`
  ).join("");
}

function getLangFromQuery() {
  const p = new URLSearchParams(window.location.search);
  return p.get("course") || "";
}

function getLangName(id) {
  const found = LANGUAGES.find((l) => l.id === id);
  return found ? found.name : "Общий каталог";
}

if (typeof module !== "undefined") module.exports = { LANGUAGES };
