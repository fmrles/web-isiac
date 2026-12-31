(function () {
  "use strict";
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("menu-principal");
  function setMenu(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    panel.classList.toggle("abierto", open);
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (e) {
      if (toggle.getAttribute("aria-expanded") === "true" && !e.target.closest(".site-header")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }
  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var track = slider.querySelector(".sectores-lista");
    var prev = slider.querySelector("[data-slider-prev]");
    var next = slider.querySelector("[data-slider-next]");
    if (!track || !prev || !next) return;
    var step = 250;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function mover(delta) {
      track.scrollBy({ left: delta, behavior: reduce ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { mover(-step); });
    next.addEventListener("click", function () { mover(step); });
  });
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = String(new Date().getFullYear());
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var estado = form.querySelector("[data-form-estado]");
      var boton = form.querySelector("button[type=\"submit\"]");
      if (estado) {
        estado.textContent = "Demostración: el formulario no envía datos. En esta maqueta no se ha enviado ningún mensaje. Si necesitas ayuda, llámanos al +56 9 7945 4604.";
        estado.classList.add("visible");
      }
      if (boton) boton.disabled = true;
    });
  });
})();
