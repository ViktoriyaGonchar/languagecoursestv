/** Имя файла ознакомления в каждой папке языка (можно заменить на .pdf) */
const PREVIEW_FILENAME = "oznakomlenie.txt";

function getPreviewPath(langId) {
  return `../books/preview/${langId}/${PREVIEW_FILENAME}`;
}

function getDownloadName(lang) {
  return `TIM-LILY-${lang.id}-oznakomlenie.txt`;
}

document.addEventListener("DOMContentLoaded", () => {
  const courseId = getLangFromQuery();
  const titleEl = document.getElementById("course-title");
  if (titleEl) {
    titleEl.textContent = courseId
      ? `Материалы: ${getLangName(courseId)}`
      : "Библиотека материалов по курсам";
  }
  renderBookList("book-list", courseId);
});

function renderBookList(containerId, courseFilter) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const books = LANGUAGES.map((lang, i) => ({
    lang,
    title: `Ознакомительная книга — ${lang.name}`,
    file: getPreviewPath(lang.id),
    downloadName: getDownloadName(lang),
    num: String(i + 1).padStart(2, "0"),
  }));

  const list = courseFilter
    ? books.filter((b) => b.lang.id === courseFilter)
    : books;

  el.innerHTML = list
    .map(
      (b) => `
    <li>
      <div>
        <strong>${b.title}</strong>
        <span class="placeholder-note"> · фрагмент для ознакомления</span>
      </div>
      <div class="book-actions">
        <span class="tag-preview">фрагмент</span>
        <a href="${b.file}" class="btn-secondary btn-download" download="${b.downloadName}">Скачать ознакомление</a>
      </div>
    </li>`
    )
    .join("");
}
