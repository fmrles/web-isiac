/* ISIAC · Interacción del sitio estático. Los datos del formulario no se almacenan. */
(function init() {
  'use strict';
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {once:true});
    return;
  }
  const $ = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const body = document.body;
  const form = $('lead');
  const nav = $('menu');
  const toggle = document.querySelector('.toggle');
  const url = new URL(location.href);
  const whatsapp = 'https://wa.me/56979454604?text=';
  const email = 'contacto@isiac.cl';
  const storageKey = 'isiac.lang';
  const loc = () => document.documentElement.lang;
  const say = (es, en) => loc() === 'en' ? en : es;
  const context = () => say(body.dataset.name, body.dataset.nameEn);
  const origin = () => body.dataset.source + say('', '?lang=en');
  let language = url.searchParams.get('lang');
  let summary = '';
  let errorFields = [];
  let map;

  // Eventos sin datos personales.
  const track = (event, info = {}) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'isiac_' + event, page: body.dataset.page, language: loc(), ...info });
  };

  function openMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    openMenu(open);
    if (open) nav.querySelector('a').focus({preventScroll:true});
  });
  document.addEventListener('keydown', event => {
    if (!nav.classList.contains('open')) return;
    if (event.key === 'Escape') {
      openMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) openMenu(false);
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) openMenu(false);
    const node = event.target.closest('[data-event]');
    if (node) track(node.dataset.event, node.dataset.product ? { product:node.dataset.product } : {});
  });
  matchMedia('(min-width:64.01rem)').addEventListener('change', () => openMenu(false));
  const trigger = $('services-toggle');
  const group = trigger.parentElement;
  const help = $('help');
  const guide = $('guide');
  function services(open) {
    trigger.setAttribute('aria-expanded', String(open));
  }
  trigger.addEventListener('click', () => services(trigger.getAttribute('aria-expanded') !== 'true'));
  trigger.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      services(true);
      $('services-links').firstElementChild.focus();
    }
  });
  function showGuide(open) {
    guide.hidden = !open;
    help.setAttribute('aria-expanded', String(open));
    if (open) guide.querySelector('a').focus({preventScroll:true});
  }
  help.addEventListener('click', () => showGuide(guide.hidden));
  $('dismiss').addEventListener('click', () => { showGuide(false); help.focus(); });
  for (const event of ['focusin','click']) {
    document.addEventListener(event, e => {
      if (!group.contains(e.target)) services(false);
      if (!help.contains(e.target) && !guide.contains(e.target)) showGuide(false);
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!guide.hidden) $('dismiss').click();
    if (trigger.getAttribute('aria-expanded') === 'true') {
      services(false);
      trigger.focus();
    }
  });
  matchMedia('(max-width:64rem)').addEventListener('change', () => services(false));
  function chooseService(value) {
    if (!form || !value || !all('#servicio option').some(opt => opt.value === value)) return;
    if (form.hidden) $('edit').click();
    $('servicio').value = value;
    $('servicio').dispatchEvent(new Event('input', {bubbles:true}));
  }
  chooseService(url.searchParams.get('service'));
  guide.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    showGuide(false);
    if (form && a.classList.contains('guide-ask')) {
      if (form.hidden) $('edit').click();
      setTimeout(() => $('nombre').focus({preventScroll:true}), 60);
    }
  });

  const header = document.querySelector('.bar');
  const syncPin = () => header.classList.toggle('pinned', window.scrollY > 8);
  syncPin();
  window.addEventListener('scroll', syncPin, {passive:true});

  // Conserva los nodos y las entradas al traducir.
  const translations = [];
  for (const prop of ['textContent','aria-label','placeholder','content']) {
    const key = prop === 'textContent' ? 'data-en' : 'data-en-' + prop;
    for (const node of all('[' + key + ']')) {
      const es = prop === 'textContent' ? node.textContent : node.getAttribute(prop);
      const en = node.getAttribute(key);
      translations.push(() => {
        if (prop === 'textContent') node.textContent = say(es, en);
        else node.setAttribute(prop, say(es, en));
      });
    }
  }
  const pageLinks = all('a[href*="index.html"]').map(a => [a, a.getAttribute('href')]);
  const directChats = all('[data-chat-en]').map(link => [link, link.href, link.dataset.chatEn]);
  const canonical = document.querySelector('link[rel="canonical"]');

  function setLanguage(lang, clicked = false) {
    $('help').title = lang === 'en' ? 'Help' : 'Ayuda';
    const previous = loc();
    document.documentElement.lang = lang;
    try { localStorage.setItem(storageKey, lang); } catch { /* La URL conserva el idioma. */ }
    if (previous !== lang) translations.forEach(update => update());
    all('[data-lang]').forEach(el => el.setAttribute('aria-pressed', el.dataset.lang === lang));
    if (clicked) {
      const next = new URL(location.href);
      next.searchParams.set('lang', lang);
      try { history.replaceState(null, '', next.href); } catch { /* Origen file restringido. */ }
    }
    // Idioma explícito en disco.
    for (const [anchor, path] of pageLinks) {
      const query = lang === 'en' || clicked || location.protocol === 'file:' ? '?lang=' + lang : '';
      anchor.setAttribute('href', path.replace('index.html', 'index.html' + query));
    }
    if (canonical) canonical.href = origin();
    for (const [link, es, en] of directChats) link.href = say(es, en);
    const line = say(
      'Hola ISIAC, escribo desde la página de ' + context() + '. Me gustaría conversar sobre un proyecto.',
      'Hello ISIAC, I am contacting you from the ' + context() + ' page. I would like to discuss a project.'
    );
    const waHref = whatsapp + encodeURIComponent(line + ' ' + origin());
    all('.direct').forEach(a => a.href = waHref);
    if (map) map.title = mapTitle();
    if (form) {
      if (errorFields.length) validate(false);
      if (!$('dispatch').hidden) prepare();
    }
  }

  const mapTitle = () => say('Ubicación de ISIAC en Chillán', 'ISIAC location in Chillán');
  if (form) {
    $('load-map').addEventListener('click', () => {
      const box = document.querySelector('.map');
      map = document.createElement('iframe');
      map.title = mapTitle();
      map.src = box.dataset.map;
      map.allowFullscreen = true;
      map.referrerPolicy = 'no-referrer-when-downgrade';
      box.replaceChildren(map);
      map.focus({preventScroll:true});
      track('mapa');
    });
  }

  const fields = ['nombre', 'empresa', 'correo', 'telefono', 'servicio', 'mensaje'];
  const get = id => $(id).value.trim();
  function errorFor(id) {
    const value = get(id);
    if (id === 'nombre' && (value.length < 2 || !/\p{L}/u.test(value))) return say('Escribe tu nombre.', 'Enter your name.');
    if (id === 'empresa' && !value) return say('Indica el nombre de tu empresa.', 'Enter your company name.');
    if (id === 'correo' && (!$('correo').validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
      return say('Usa un correo como nombre@empresa.cl.', 'Use an email such as name@company.com.');
    }
    if (id === 'telefono' && (!/^\+?[\d().\s-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, '')))) {
      return say('Ingresa un teléfono de 7 a 15 dígitos.', 'Enter a phone number with 7 to 15 digits.');
    }
    if (id === 'servicio' && !value) return say('Elige un servicio.', 'Choose a service.');
    if (id === 'mensaje' && !value) return say('Cuéntanos qué necesitas.', 'Tell us what you need.');
    return '';
  }
  function validate(focus) {
    const errors = $('errors');
    errors.replaceChildren();
    errorFields = [];
    for (const id of fields) {
      const message = errorFor(id);
      const line = $('error-' + id);
      line.textContent = message;
      line.hidden = !message;
      if (message) {
        errorFields.push(id);
        $(id).setAttribute('aria-invalid', 'true');
        const link = document.createElement('a');
        link.href = '#' + id;
        link.textContent = message;
        link.onclick = e => { e.preventDefault(); $(id).focus(); $(id).scrollIntoView({block:'center'}); };
        errors.append(link);
      } else $(id).removeAttribute('aria-invalid');
    }
    errors.hidden = !errorFields.length;
    if (focus && errorFields.length) errors.focus();
    return !errorFields.length;
  }
  function prepare() {
    const service = $('servicio').selectedOptions[0].textContent;
    const lines = fields.map(id => {
      const title = $(id).labels[0].textContent;
      const content = id === 'servicio' ? service : get(id);
      return title + '\n' + content;
    });
    summary = [say('Hola ISIAC, quisiera solicitar una evaluación.', 'Hello ISIAC, I would like to request an assessment.'), '', lines.join('\n\n'), '', origin()].join('\n');
    const subject = encodeURIComponent(say('Solicitar evaluación · ', 'Request an assessment · ') + service);
    const text = encodeURIComponent(summary);
    $('send-wa').href = whatsapp + text;
    $('send-gmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + email + '&su=' + subject + '&body=' + text;
    $('send-email').href = 'mailto:' + email + '?subject=' + subject + '&body=' + text;
    $('manual').hidden = true;
    $('manual').querySelector('textarea').value = summary;
    $('copied').textContent = '';
  }
  async function copy() {
    let ok = false;
    const manual = $('manual');
    const area = manual.querySelector('textarea');
    try {
      await navigator.clipboard.writeText(summary);
      ok = true;
    } catch {
      manual.hidden = false;
      area.focus();
      area.select();
      try { ok = document.execCommand('copy'); } catch { /* Selección manual disponible. */ }
    }
    manual.hidden = ok;
    if (ok) $('copy').focus({preventScroll:true});
    $('copied').textContent = ok ? say('Resumen copiado.', 'Summary copied.') :
      say('Copia el texto seleccionado.', 'Copy the selected text.');
    if (ok) track('copiar_resumen');
  }
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate(true)) return;
      prepare();
      form.hidden = true;
      $('dispatch').hidden = false;
      $('send-title').focus();
      track('formulario_validado', { service:get('servicio') });
    });
    form.addEventListener('input', e => {
      if (errorFields.includes(e.target.id) && !errorFor(e.target.id)) validate(false);
    });
    $('copy').addEventListener('click', copy);
    $('edit').addEventListener('click', () => {
      $('dispatch').hidden = true;
      form.hidden = false;
      $('nombre').focus();
    });
  }
  if (!['es', 'en'].includes(language)) {
    try { language = localStorage.getItem(storageKey); } catch { language = 'es'; }
  }
  setLanguage(language === 'en' ? 'en' : 'es');
  all('[data-lang]').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang, true)));

  if (body.dataset.page === 'home') {
    // Un solo punto de tabulación por grupo.
    const smallScreen = matchMedia('(max-width:40rem)');
    const flow = document.querySelector('.chain');
    const orient = () => flow.setAttribute('aria-orientation', smallScreen.matches ? 'vertical' : 'horizontal');
    orient();
    smallScreen.addEventListener('change', orient);

    for (const group of all('[role="tablist"]')) {
      const tabs = [...group.querySelectorAll('[role="tab"]')];
      function activate(tab) {
        for (const item of tabs) {
          const current = item === tab;
          item.tabIndex = current ? 0 : -1;
          item.setAttribute('aria-selected', String(current));
          $(item.getAttribute('aria-controls')).hidden = !current;
        }
        track('seleccion', { option: tab.id.slice(4) });
      }
      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => activate(tab));
        tab.addEventListener('keydown', e => {
          if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
          const move = {ArrowRight:index+1, ArrowLeft:index-1, Home:0, End:tabs.length-1};
          if (group.getAttribute('aria-orientation') === 'vertical') {
            move.ArrowUp = index-1;
            move.ArrowDown = index+1;
          }
          if (!Object.hasOwn(move, e.key)) return;
          e.preventDefault();
          const next = tabs[(move[e.key] + tabs.length) % tabs.length];
          activate(next);
          next.focus();
        });
      });
    }

    const links = [...nav.querySelectorAll(':scope > a, #services-toggle')];
    const sections = [document.querySelector('.hero'), $('servicios'), $('productos'), $('nosotros'), $('contacto')];
    const marker = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const index = sections.indexOf(entry.target);
        links.forEach((a,i) => {
          if (index === i) a.setAttribute('aria-current','location');
          else a.removeAttribute('aria-current');
        });
      }
    }, {rootMargin:'-12% 0px -58% 0px'});
    sections.forEach(section => marker.observe(section));
  }
})();
