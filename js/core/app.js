/* ==========================================================================
   FILE: app.js | GENZ PORTAL / CORE | VERSION: 0.2.0
   CODE INDEX
   [01] DOM REFERENCES – THAM CHIẾU GIAO DIỆN
   [02] TOAST – THÔNG BÁO
   [03] MOBILE NAVIGATION – ĐIỀU HƯỚNG DI ĐỘNG
   [04] THEME – CHẾ ĐỘ SÁNG TỐI
   [05] FONT SCALE – ĐIỀU CHỈNH CỠ CHỮ
   [06] NOTIFICATION PANEL – BẢNG THÔNG BÁO
   [07] PORTAL SEARCH – TÌM KIẾM
   [08] PLACEHOLDER ACTIONS – CHỨC NĂNG CHỜ KẾT NỐI
   ========================================================================== */
"use strict";
/* [01] DOM REFERENCES */
const menuToggle=document.getElementById("menuToggle");
const primaryNav=document.getElementById("primaryNav");
const themeToggle=document.getElementById("themeToggle");
const toast=document.getElementById("toast");
const searchForm=document.getElementById("siteSearch");
const searchInput=document.getElementById("searchInput");
const searchResults=document.getElementById("searchResults");
const notificationToggle=document.getElementById("notificationToggle");
const notificationPanel=document.getElementById("notificationPanel");
let toastTimer;
/* [02] TOAST */
function showToast(message){
  if(!toast)return;
  toast.textContent=message;toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer=window.setTimeout(()=>toast.classList.remove("show"),3400);
}
/* [03] MOBILE NAVIGATION */
if(menuToggle&&primaryNav){
  menuToggle.addEventListener("click",()=>{
    const open=primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded",String(open));
    menuToggle.setAttribute("aria-label",open?"Đóng menu":"Mở menu");
  });
  primaryNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    primaryNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
  }));
}
/* [04] THEME */
if(themeToggle)themeToggle.addEventListener("click",()=>{
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=next;
  showToast(next==="dark"?"Đã chuyển sang chế độ tối.":"Đã chuyển sang chế độ sáng.");
});
/* [05] FONT SCALE */
let fontScale=1;
function applyFontScale(){document.documentElement.style.setProperty("--base-size",`${17*fontScale}px`)}
document.getElementById("fontUp")?.addEventListener("click",()=>{
  fontScale=Math.min(1.25,fontScale+.05);applyFontScale();showToast("Đã tăng cỡ chữ.");
});
document.getElementById("fontDown")?.addEventListener("click",()=>{
  fontScale=Math.max(.9,fontScale-.05);applyFontScale();showToast("Đã giảm cỡ chữ.");
});
/* [06] NOTIFICATION PANEL */
if(notificationToggle&&notificationPanel){
  notificationToggle.addEventListener("click",()=>{
    const opening=notificationPanel.hidden;
    notificationPanel.hidden=!opening;
    notificationToggle.setAttribute("aria-expanded",String(opening));
  });
  document.addEventListener("click",event=>{
    if(!event.target.closest(".header-popover-wrap")){
      notificationPanel.hidden=true;notificationToggle.setAttribute("aria-expanded","false");
    }
  });
}
document.getElementById("markRead")?.addEventListener("click",()=>{
  document.querySelector(".unread-dot")?.remove();showToast("Đã đánh dấu thông báo mẫu là đã đọc.");
});
/* [07] PORTAL SEARCH */
const searchableItems=Array.from(document.querySelectorAll("[data-search]")).map(element=>({
  element,keywords:(element.dataset.search||"").toLocaleLowerCase("vi"),
  title:element.querySelector("h3")?.textContent?.trim()||element.textContent.trim(),
  href:element.getAttribute("href")||"#spaces"
}));
if(searchForm&&searchInput&&searchResults){
  searchForm.addEventListener("submit",event=>{
    event.preventDefault();const query=searchInput.value.trim().toLocaleLowerCase("vi");
    if(!query){showToast("Vui lòng nhập từ khóa cần tìm.");searchInput.focus();return;}
    const matches=searchableItems.filter(item=>item.keywords.includes(query)||item.title.toLocaleLowerCase("vi").includes(query));
    searchResults.replaceChildren();searchResults.hidden=false;
    const summary=document.createElement("p");
    summary.textContent=matches.length?`Tìm thấy ${matches.length} kết quả phù hợp:`:`Chưa tìm thấy kết quả phù hợp với “${searchInput.value.trim()}”.`;
    searchResults.append(summary);
    matches.forEach(item=>{const link=document.createElement("a");link.href=item.href;link.textContent=item.title;searchResults.append(link)});
    if(!matches.length)showToast("Thử từ khóa khác hoặc tìm theo tên không gian.");
  });
}
/* [08] PLACEHOLDER ACTIONS */
document.querySelectorAll("[data-notice]").forEach(button=>button.addEventListener("click",()=>showToast(button.dataset.notice)));
