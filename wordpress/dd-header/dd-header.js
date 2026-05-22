(function () {
  var header = document.getElementById("dd-header");
  if (!header) return;

  var toggle = header.querySelector(".dd-header__toggle");
  var mobile = header.querySelector(".dd-header__mobile");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 80);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-mobile-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  header.querySelectorAll(".dd-mobile__toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".dd-mobile__row");
      if (row) row.classList.toggle("is-open");
    });
  });

  if (mobile) {
    mobile.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-mobile-open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.body.classList.add("dd-has-dd-header");
})();
