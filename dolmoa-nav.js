/* 돌모아 앱형 내비게이션 — 전체 메뉴 드로어 열기/닫기 */
(function () {
  var drawer = document.getElementById("appDrawer");
  var backdrop = document.getElementById("drawerBackdrop");
  if (!drawer || !backdrop) return;

  var openers = Array.prototype.slice.call(document.querySelectorAll("[data-drawer-open]"));
  var isOpen = false, closeTimer = null, lastFocus = null;

  function setExpanded(v) {
    openers.forEach(function (b) { b.setAttribute("aria-expanded", v ? "true" : "false"); });
  }

  function open() {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    if (isOpen) return;
    isOpen = true;
    lastFocus = document.activeElement;
    drawer.hidden = false;
    backdrop.hidden = false;
    void drawer.offsetWidth;
    drawer.classList.add("open");
    backdrop.classList.add("open");
    document.documentElement.classList.add("drawer-open");
    document.body.classList.add("drawer-open");
    setExpanded(true);
    var x = drawer.querySelector(".drawer-x");
    if (x) x.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    document.documentElement.classList.remove("drawer-open");
    document.body.classList.remove("drawer-open");
    setExpanded(false);
    closeTimer = setTimeout(function () {
      drawer.hidden = true;
      backdrop.hidden = true;
      closeTimer = null;
    }, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  openers.forEach(function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); open(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-drawer-close]"), function (el) {
    el.addEventListener("click", function () { close(); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen) { close(); return; }
    if (e.key === "Tab" && isOpen) {
      var f = drawer.querySelectorAll('a[href], button:not([disabled])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // 같은 페이지 안에서 드로어 링크를 눌러 이동하는 경우(해시 이동 없음)도 닫아 둔다
  Array.prototype.forEach.call(drawer.querySelectorAll("a[href]"), function (a) {
    a.addEventListener("click", function () { close(); });
  });
})();
