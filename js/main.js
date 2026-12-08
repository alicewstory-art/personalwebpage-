/* =========================================================
   Alice Wang · 个人作品展示 — 交互脚本
   1. 顶部标签切换：首页 / 文学 / 艺术 / 科学（用网址 # 记录，刷新后仍停留在当前栏目）
   2. 图片点击放大（灯箱）
   ========================================================= */

(function () {
  "use strict";

  var PAGES = ["home", "wenxue", "yishu", "kexue"];

  // ---------- 1. 栏目切换 ----------
  function showPage(name) {
    if (PAGES.indexOf(name) === -1) name = "home";

    document.querySelectorAll(".page").forEach(function (section) {
      section.hidden = section.dataset.page !== name;
    });

    document.querySelectorAll(".tab").forEach(function (tab) {
      if (tab.dataset.tab === name) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function currentPageFromHash() {
    return (location.hash || "#home").replace("#", "");
  }

  // 所有带 data-tab 的链接（顶栏、名字、首页三个领域入口）
  document.querySelectorAll("[data-tab]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var name = link.dataset.tab;
      if (location.hash !== "#" + name) {
        history.pushState(null, "", "#" + name);
      }
      showPage(name);
    });
  });

  window.addEventListener("hashchange", function () {
    showPage(currentPageFromHash());
  });

  showPage(currentPageFromHash());

  // ---------- 2. 图片放大 ----------
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var closeBtn = document.getElementById("lightbox-close");
  var lastFocused = null;

  function openLightbox(src, caption) {
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll(".zoom").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openLightbox(btn.dataset.full, btn.dataset.caption);
    });
  });

  closeBtn.addEventListener("click", closeLightbox);

  // 点击黑色背景关闭
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  // 按 Esc 关闭
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
})();
