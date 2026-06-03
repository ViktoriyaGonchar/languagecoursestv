document.addEventListener("DOMContentLoaded", () => {
  initModals();
  initPayTabs();
  if (document.getElementById("lang-grid")) {
    renderLanguageGrid("lang-grid");
  }
  highlightCurrentNav();
});

function highlightCurrentNav() {
  const page = document.body.dataset.page;
  if (!page) return;
  document.querySelectorAll(".nav-main a").forEach((a) => {
    if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
  });
}

function initModals() {
  document.querySelectorAll("[data-modal-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-modal-open");
      const overlay = document.getElementById(id);
      if (overlay) overlay.classList.add("open");
    });
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("open");
    });
    const close = overlay.querySelector(".modal-close");
    if (close) {
      close.addEventListener("click", () => overlay.classList.remove("open"));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.open").forEach((o) => {
        o.classList.remove("open");
      });
    }
  });
}

function initPayTabs() {
  const tabs = document.querySelectorAll(".pay-tab");
  const panels = document.querySelectorAll(".pay-panel");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      tabs.forEach((t) => t.classList.toggle("active", t === tab));
      panels.forEach((p) => {
        p.classList.toggle("active", p.id === "panel-" + target);
      });
    });
  });
}
