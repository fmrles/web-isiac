/* ==========================================================================
   ISIAC — Vanilla JavaScript compartido (menú móvil, país y formulario)
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Menú móvil accesible */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('menu-principal');

  if (navToggle && mainNav) {
    const closeMenu = () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  /* 2. Selector de país Chile / Perú (persistente entre páginas) */
  const countryButtons = document.querySelectorAll('.country-btn');
  const STORAGE_KEY = 'isiac_region';

  const applyRegion = (code) => {
    const validCode = code === 'PE' ? 'PE' : 'CL';
    countryButtons.forEach((btn) => {
      const active = btn.dataset.country === validCode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  };

  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (saved) applyRegion(saved);
  } catch {
    /* Ignorar si storage no está disponible */
  }

  countryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.country;
      if (!code) return;
      applyRegion(code);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, code);
      } catch {
        /* Ignorar */
      }
    });
  });

  /* 3. Prellenado de consulta desde parámetros URL en contacto.html */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const messageInput = document.getElementById('mensaje');

  if (messageInput && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const tema = params.get('tema');
    if (tema && !messageInput.value.trim()) {
      messageInput.value = `Consulta sobre ${tema}: `;
    }
  }

  /* 4. Validación accesible del formulario de contacto */
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nombre = contactForm.elements.namedItem('nombre');
      const correo = contactForm.elements.namedItem('correo');
      const mensaje = contactForm.elements.namedItem('mensaje');

      const nameVal = nombre ? nombre.value.trim() : '';
      const emailVal = correo ? correo.value.trim() : '';
      const msgVal = mensaje ? mensaje.value.trim() : '';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formStatus.classList.remove('is-success', 'is-error');

      if (!nameVal) {
        formStatus.textContent = 'Ingresa tu nombre completo.';
        formStatus.classList.add('is-error');
        if (nombre) nombre.focus();
        return;
      }

      if (!emailVal || !emailPattern.test(emailVal)) {
        formStatus.textContent = 'Ingresa un correo electrónico válido.';
        formStatus.classList.add('is-error');
        if (correo) correo.focus();
        return;
      }

      if (msgVal.length < 10) {
        formStatus.textContent = 'Escribe tu mensaje con al menos 10 caracteres.';
        formStatus.classList.add('is-error');
        if (mensaje) mensaje.focus();
        return;
      }

      formStatus.textContent = `Gracias, ${nameVal}. Recibimos tu mensaje y nos pondremos en contacto contigo.`;
      formStatus.classList.add('is-success');
      contactForm.reset();
    });
  }

  /* 5. Año actual en footer */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
