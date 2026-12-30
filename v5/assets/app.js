(function () {
  var top = document.querySelector(".top");
  var toggle = top ? top.querySelector(".menu") : null;
  var nav = top ? top.querySelector(".nav") : null;

  if (top && toggle && nav) {
    var icon = toggle.querySelector("use");

    var setOpen = function (open) {
      top.dataset.open = open ? "true" : "false";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      if (icon) {
        icon.setAttribute("href", open ? "#i-close" : "#i-menu");
      }
    };

    toggle.addEventListener("click", function () {
      setOpen(top.dataset.open !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && top.dataset.open === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (top.dataset.open === "true" && !top.contains(event.target)) {
        setOpen(false);
      }
    });
  }

  var form = document.querySelector("[data-demo]");
  if (form) {
    var estado = document.getElementById("form-estado");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      form.reset();

      if (estado) {
        estado.textContent =
          "Formulario de maqueta: el envío se habilitará cuando el sitio pase a producción.";
        estado.classList.add("ok");
      }
    });
  }
})();
