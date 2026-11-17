/* Quantum AI Hub theme toggle (same pattern as the portfolio and GeoFM Lab).
   Light is the default. The inline script in every page's <head> adds html.dark
   before paint; this file only adds the button and saves the choice. */
(function () {
  var KEY = "quantum-ai-hub-theme";
  var root = document.documentElement;

  function label(btn) {
    var dark = root.classList.contains("dark");
    btn.innerHTML = '<span class="ico" aria-hidden="true"></span><span class="lbl">' + (dark ? "Light" : "Dark") + "</span>";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  function mount() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    label(btn);
    btn.addEventListener("click", function () {
      var dark = root.classList.toggle("dark");
      try { localStorage.setItem(KEY, dark ? "dark" : "light"); } catch (e) {}
      label(btn);
    });
    // Desktop: in the nav bar. Phones (≤768px): floating on <body>, because the
    // nav's backdrop-filter would trap a position:fixed child inside the bar.
    var navHome = document.querySelector("[data-theme-slot]") || document.querySelector(".nav-inner") || document.body;
    var phone = window.matchMedia("(max-width: 768px)");
    function place() { (phone.matches ? document.body : navHome).appendChild(btn); }
    place();
    if (phone.addEventListener) phone.addEventListener("change", place);
    else if (phone.addListener) phone.addListener(place);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
