/* ==========================================================================
   FILE: app.js | MODULE: GENZ PORTAL / CORE | VERSION: 1.0.0
   CODE INDEX
   [01] DOM REFERENCES – THAM CHIẾU GIAO DIỆN
   [02] TOAST NOTIFICATION – THÔNG BÁO
   [03] MOBILE NAVIGATION – ĐIỀU HƯỚNG DI ĐỘNG
   [04] THEME CONTROL – CHẾ ĐỘ SÁNG TỐI
   [05] PORTAL SEARCH – TÌM KIẾM CỔNG
   [06] PLACEHOLDER ACTIONS – CHỨC NĂNG ĐANG PHÁT TRIỂN
   ========================================================================== */

"use strict";

/* [01] DOM REFERENCES – THAM CHIẾU GIAO DIỆN */
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const themeToggle = document.getElementById("themeToggle");
const toast = document.getElementById("toast");
const searchForm = document.getElementById("siteSearch");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
let toastTimer;

/* [02] TOAST NOTIFICATION – THÔNG BÁO */
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

/* [03] MOBILE NAVIGATION – ĐIỀU HƯỚNG DI ĐỘNG */
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Mở menu");
    });
  });
}

/* [04] THEME CONTROL – CHẾ ĐỘ SÁNG TỐI */
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    showToast(nextTheme === "dark" ? "Đã chuyển sang chế độ tối." : "Đã chuyển sang chế độ sáng.");
  });
}

/* [05] PORTAL SEARCH – TÌM KIẾM CỔNG */
const searchableItems = Array.from(document.querySelectorAll("[data-search]")).map((item) => ({
  element: item,
  keywords: (item.dataset.search || "").toLocaleLowerCase("vi"),
  title: item.querySelector("h3")?.textContent?.trim() || item.textContent.trim(),
  href: item.getAttribute("href") || "#spaces"
}));

if (searchForm && searchInput && searchResults) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim().toLocaleLowerCase("vi");
    if (!query) {
      showToast("Vui lòng nhập từ khóa cần tìm.");
      searchInput.focus();
      return;
    }
    const matches = searchableItems.filter((item) =>
      item.keywords.includes(query) || item.title.toLocaleLowerCase("vi").includes(query)
    );
    searchResults.replaceChildren();
    searchResults.hidden = false;

    const summary = document.createElement("p");
    summary.textContent = matches.length
      ? `Tìm thấy ${matches.length} kết quả phù hợp:`
      : `Chưa tìm thấy kết quả phù hợp với “${searchInput.value.trim()}”.`;
    searchResults.append(summary);

    matches.forEach((item) => {
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = item.title;
      searchResults.append(link);
    });
    if (!matches.length) showToast("Thử từ khóa khác hoặc tìm theo tên không gian.");
  });
}

/* [06] PLACEHOLDER ACTIONS – CHỨC NĂNG ĐANG PHÁT TRIỂN */
document.querySelectorAll("[data-notice]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.notice));
});
