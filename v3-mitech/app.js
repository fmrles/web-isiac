/**
 * ISIAC — Interacciones mínimas en Vanilla JS
 * - Menú de navegación móvil accesible
 * - Selector informativo de país (Chile / Perú)
 * - Sombra en header sticky al desplazarse
 * - Validación y feedback accesible de formularios de contacto
 */

(function () {
  'use strict';

  /* 1. Sombra en el header al hacer scroll */
  var header = document.querySelector('.site-header');
  if (header) {
    var updateHeaderShadow = function () {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', updateHeaderShadow, { passive: true });
    updateHeaderShadow();
  }

  /* 2. Menú móvil accesible */
  var navToggle = document.getElementById('nav-toggle');
  var navMenu = document.getElementById('nav-menu');
  var navBackdrop = document.getElementById('nav-backdrop');

  if (navToggle && navMenu) {
    var setMenuState = function (isOpen) {
      navMenu.classList.toggle('is-open', isOpen);
      if (navBackdrop) {
        navBackdrop.classList.toggle('is-open', isOpen);
      }
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    navToggle.addEventListener('click', function () {
      var currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuState(!currentlyOpen);
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', function () {
        setMenuState(false);
      });
    }

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 860) {
          setMenuState(false);
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
        navToggle.focus();
      }
    });
  }

  /* 3. Selector de país (Chile / Perú) en barra superior */
  var countryButtons = document.querySelectorAll('.country-btn');
  var countryRegionLabel = document.getElementById('topbar-region-label');

  if (countryButtons.length > 0) {
    var regionMessages = {
      cl: 'Casa matriz en Chillán, Región de Ñuble, Chile — Operaciones en Chile y Perú.',
      pe: 'Atención a empresas en Perú y Chile — Soluciones TI y software a medida.'
    };

    var applyCountry = function (code) {
      countryButtons.forEach(function (btn) {
        var isSelected = btn.getAttribute('data-country') === code;
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      });
      if (countryRegionLabel && regionMessages[code]) {
        countryRegionLabel.textContent = regionMessages[code];
      }
      try {
        window.sessionStorage.setItem('isiac_country', code);
      } catch (e) {
        /* Ignorar si sessionStorage no está disponible */
      }
    };

    var savedCountry = null;
    try {
      savedCountry = window.sessionStorage.getItem('isiac_country');
    } catch (e) {
      savedCountry = null;
    }
    if (savedCountry === 'cl' || savedCountry === 'pe') {
      applyCountry(savedCountry);
    }

    countryButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-country');
        if (code) {
          applyCountry(code);
        }
      });
    });
  }

  /* 4. Validación y respuesta accesible para formularios de contacto */
  var contactForms = document.querySelectorAll('.js-contact-form');

  contactForms.forEach(function (form) {
    var feedback = form.querySelector('.form-feedback');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameInput = form.querySelector('[name="nombre"]');
      var emailInput = form.querySelector('[name="correo"]');
      var messageInput = form.querySelector('[name="mensaje"]');

      var nameVal = nameInput ? nameInput.value.trim() : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';
      var messageVal = messageInput ? messageInput.value.trim() : '';
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameVal || !emailPattern.test(emailVal) || !messageVal) {
        if (feedback) {
          feedback.textContent = 'Por favor, completa tu nombre, un correo electrónico válido y tu mensaje antes de enviar.';
          feedback.className = 'form-feedback is-visible is-error';
        }
        if (!nameVal && nameInput) {
          nameInput.focus();
        } else if (!emailPattern.test(emailVal) && emailInput) {
          emailInput.focus();
        } else if (!messageVal && messageInput) {
          messageInput.focus();
        }
        return;
      }

      if (feedback) {
        feedback.textContent = 'Gracias, ' + nameVal + '. Recibimos tu solicitud correctamente y nuestro equipo se pondrá en contacto contigo a la brevedad.';
        feedback.className = 'form-feedback is-visible is-success';
      }
      form.reset();
    });
  });
})();
