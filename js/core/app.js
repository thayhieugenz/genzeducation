// [00] FILE HEADER – PORTAL INTERACTIONS / v0.3.0
// CODE INDEX: [01] Workspace map | [02] Navigation | [03] Utility panels | [04] Theme and typography | [05] Feedback

// [01] WORKSPACE MAP – MENU CHỨC NĂNG THEO KHÔNG GIAN
const workspaceMenus = {
  home: {label:"KHÔNG GIAN TỔNG QUAN", items:[["Tổng quan","#home"],["Các không gian","#spaces"],["Tin nổi bật","#featured"],["Truy cập nhanh","#quick"]] },
  blog: {label:"BLOG GENZ", items:[["Tổng quan","#blog"],["Bài viết mới","#blog"],["Chủ đề","#blog"],["Tác giả","#blog"],["Quản lý nội dung","#blog"]] },
  academy: {label:"HỌC VIỆN GENZ", items:[["Tổng quan","#academy"],["Lớp học","#academy"],["Khóa học","#academy"],["Chuyên đề & bài giảng","#academy"],["Bài tập & nhiệm vụ","#academy"],["Dự án học tập","#academy"],["Hồ sơ học tập","#academy"]] },
  arena: {label:"ĐẤU TRƯỜNG GENZ", items:[["Tổng quan","#arena"],["Ngân hàng câu hỏi","#arena"],["Luyện tập","#arena"],["Kiểm tra trực tuyến","#arena"],["Thi thử & kỳ thi","#arena"],["Cuộc thi","#arena"],["Kết quả & phân tích","#arena"]] },
  library: {label:"THƯ PHÒNG GENZ", items:[["Tổng quan","#library"],["Theo môn học","#library"],["Theo lớp 1–12","#library"],["Theo bộ sách","#library"],["Mục lục & bài học","#library"],["Sách & tài liệu","#library"],["Bài giảng & tư liệu","#library"]] },
  thayhieu: {label:"THẦY HIẾU GENZ · KHÔNG GIAN CÁ NHÂN", items:[["Tổng quan","#thayhieu"],["Lớp học của tôi","#thayhieu"],["Quản lý học sinh","#thayhieu"],["Bài giảng & học liệu","#thayhieu"],["Bài tập & kiểm tra","#thayhieu"],["Sáng tạo Ngữ văn","#thayhieu"],["Thống kê & báo cáo","#thayhieu"]] },
  settings: {label:"CÀI ĐẶT", items:[["Giao diện","#settings"],["Cỡ chữ","#settings"],["Thiết lập cá nhân","#settings"]] },
  account: {label:"TÀI KHOẢN", items:[["GenZ ID","#account"],["Hồ sơ cá nhân","#account"],["Bảo mật","#security"]] },
  security: {label:"BẢO MẬT TÀI KHOẢN", items:[["Tổng quan","#security"],["Phiên đăng nhập","#security"],["Xác thực nhiều lớp","#security"]] }
};

// [02] NAVIGATION – CHUYỂN KHÔNG GIAN VÀ HIỂN THỊ ĐIỀU HƯỚNG PHỤ
const views = [...document.querySelectorAll(".page-view")];
const primaryLinks = [...document.querySelectorAll(".nav-link")];
const workspaceLabel = document.getElementById("workspaceLabel");
const workspaceNav = document.getElementById("workspaceNav");
function renderWorkspace(space){
  const config = workspaceMenus[space] || workspaceMenus.home;
  workspaceLabel.textContent = config.label;
  workspaceNav.innerHTML = config.items.map(([label,href],i)=>`<a href="${href}" class="${i===0?"active":""}">${label}</a>`).join("");
}
function navigate(){
  const key = (location.hash || "#home").slice(1);
  const space = ["home","blog","academy","arena","library","thayhieu"].includes(key) ? key : (["settings","account","security"].includes(key) ? key : "home");
  const viewKey = ["home","blog","academy","arena","library","thayhieu","settings","account","security"].includes(key) ? key : "home";
  views.forEach(v=>v.classList.toggle("active",v.dataset.view===viewKey));
  primaryLinks.forEach(a=>a.classList.toggle("active",a.dataset.space===space));
  renderWorkspace(space);
  document.getElementById("primaryNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded","false");
  window.scrollTo({top:0,behavior:"smooth"});
}
window.addEventListener("hashchange",navigate);
navigate();

// [03] UTILITY PANELS – TÌM KIẾM, THÔNG BÁO, TÀI KHOẢN
const panelIds = ["searchPanel","notificationPanel","accountPanel"];
function closePanels(except=""){panelIds.forEach(id=>{if(id!==except)document.getElementById(id).hidden=true;});}
document.getElementById("searchToggle").addEventListener("click",()=>{const p=document.getElementById("searchPanel");const open=p.hidden;closePanels("searchPanel");p.hidden=!open;if(open)document.getElementById("globalSearch").focus();});
document.getElementById("notificationToggle").addEventListener("click",()=>{const p=document.getElementById("notificationPanel");const open=p.hidden;closePanels("notificationPanel");p.hidden=!open;});
document.getElementById("accountToggle").addEventListener("click",()=>{const p=document.getElementById("accountPanel");const open=p.hidden;closePanels("accountPanel");p.hidden=!open;});
document.getElementById("clearSearch").addEventListener("click",()=>{document.getElementById("globalSearch").value="";document.getElementById("globalSearch").focus();});
document.getElementById("markRead").addEventListener("click",()=>{document.querySelector(".unread-dot").hidden=true;showToast("Đã đánh dấu thông báo hiển thị là đã đọc.");});
document.addEventListener("click",e=>{if(!e.target.closest(".site-header"))closePanels();});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("primaryNav");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));});

// [04] THEME AND TYPOGRAPHY – GIAO DIỆN SÁNG/TỐI VÀ CỠ CHỮ
const root=document.documentElement;
document.getElementById("themeToggle").addEventListener("click",()=>{const dark=root.dataset.theme!=="dark";root.dataset.theme=dark?"dark":"light";showToast(dark?"Đã chuyển sang giao diện tối.":"Đã chuyển sang giao diện sáng.");});
let fontScale=1;
document.getElementById("fontUp").addEventListener("click",()=>{fontScale=Math.min(1.2,fontScale+.05);root.style.setProperty("--font-scale",fontScale);});
document.getElementById("fontDown").addEventListener("click",()=>{fontScale=Math.max(.9,fontScale-.05);root.style.setProperty("--font-scale",fontScale);});

// [05] FEEDBACK – THÔNG BÁO TƯƠNG TÁC, KHÔNG GIẢ LẬP LƯU DỮ LIỆU
let toastTimer;
function showToast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);}
document.querySelectorAll("[data-toast]").forEach(button=>button.addEventListener("click",()=>showToast(button.dataset.toast)));
