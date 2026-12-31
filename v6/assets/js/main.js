let currentLang = 'es';

const agroProducts = {
  simplefrut: {
    name: 'Simplefrut',
    tag: 'Gestión Agrícola',
    accent: '#059669',
    desc: 'Plataforma centralizada para el control de recepción, consolidación de fruta, gestión de cámaras de frío y trazabilidad completa en procesos de exportación.',
    features: [
      'Control de recepción y lotes por productor',
      'Seguimiento de cámaras de frío y stock',
      'Trazabilidad para exportación y auditorías'
    ],
    cta: 'Visitar simplefrut.cl'
  },
  simplepacking: {
    name: 'Simplepacking',
    tag: 'Gestión de Packing',
    accent: '#D97706',
    desc: 'Digitalización de operaciones en planta de packing: automatización de inventarios, rendimiento por línea de proceso y control en tiempo real.',
    features: [
      'Rendimiento y productividad de líneas',
      'Control de envases, insumos e inventarios',
      'Reportes operativos por turno'
    ],
    cta: 'Explorar en la suite'
  },
  simpleqc: {
    name: 'SimpleQC',
    tag: 'Control de Calidad',
    accent: '#7C3AED',
    desc: 'Inspección digital de fruta en terreno diseñada para trabajar con o sin conexión, estandarizando evaluaciones y generando reportes inmediatos.',
    features: [
      'Captura móvil offline en huerto o planta',
      'Pautas estandarizadas de inspección',
      'Emisión rápida de informes de calidad'
    ],
    cta: 'Explorar en la suite'
  },
  simplebus: {
    name: 'SimpleBUS',
    tag: 'Logística de Transporte',
    accent: '#0284C7',
    desc: 'Control y monitoreo del transporte de personal agrícola, entregando visibilidad de recorridos, asistencia y trazabilidad logística.',
    features: [
      'Monitoreo de rutas y horarios',
      'Registro y control de pasajeros',
      'Ordenamiento de costos de traslado'
    ],
    cta: 'Explorar en la suite'
  }
};

function selectAgroProduct(key) {
  const data = agroProducts[key];
  if (!data) return;

  document.querySelectorAll('.agro-tab').forEach(btn => {
    btn.setAttribute('data-active', btn.dataset.agro === key ? 'true' : 'false');
  });

  const panel = document.getElementById('agro-panel');
  if (!panel) return;

  const feats = data.features.map(f => `
    <li class="flex items-start gap-2.5 text-sm text-slate-700">
      <svg class="w-4 h-4 mt-0.5 shrink-0" style="color:${data.accent}" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
      <span>${f}</span>
    </li>
  `).join('');

  panel.innerHTML = `
    <div class="fade-in space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="inline-block text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">${data.tag}</span>
          <h3 class="text-2xl sm:text-3xl font-bold text-brand-navy mt-3">${data.name}</h3>
        </div>
        <div class="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 bg-slate-50">
          <span class="w-3.5 h-3.5 rounded-full" style="background:${data.accent}"></span>
        </div>
      </div>
      <p class="text-base text-slate-600 leading-relaxed">${data.desc}</p>
      <div class="border-t border-slate-200 pt-5">
        <div class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Capacidades principales</div>
        <ul class="space-y-2.5">${feats}</ul>
      </div>
      <div class="pt-2">
        <a href="https://simplefrut.cl" target="_blank" rel="noopener noreferrer"
           class="inline-flex items-center gap-2 bg-brand-navy hover:bg-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
          <span>${data.cta}</span>
          <span>↗</span>
        </a>
      </div>
    </div>
  `;
}

const i18n = {
  es: {
    nav_home: 'Inicio',
    nav_services: 'Servicios',
    nav_products: 'Productos',
    nav_about: 'Nosotros',
    nav_contact: 'Contacto',
    nav_cta: 'Hablemos',
    hero_badge: 'Laboratorio de Soluciones TI • Chillán, Chile',
    hero_title: 'Software corporativo diseñado para operar con precisión',
    hero_subtitle: 'Desarrollamos sistemas a medida, inteligencia de negocios, aplicaciones móviles y consultoría TI para empresas que buscan orden, trazabilidad y resultados medibles.',
    hero_cta1: 'Ver servicios',
    hero_cta2: 'Agendar conversación',
    srv_eyebrow: 'Líneas de negocio',
    srv_heading: 'Soluciones tecnológicas integrales',
    srv_bi_title: 'Inteligencia de Negocios',
    srv_bi_desc: 'Minería de datos, Power BI, QlikView, QlikSense, Tableau, KPIs, analítica predictiva y Datawarehouse.',
    srv_soft_title: 'Desarrollo de Software',
    srv_soft_desc: 'Software a medida, modernización de sistemas heredados, APIs e integraciones ERP en PHP, Python, Rails, .NET y Java.',
    srv_mob_title: 'Desarrollo de Apps Móviles',
    srv_mob_desc: 'Aplicaciones empresariales iOS y Android diseñadas para operar en terreno con alto rendimiento.',
    srv_cons_title: 'Consultoría TI',
    srv_cons_desc: 'Gestión de proyectos, optimización de procesos, Balanced Scorecard (CMI), costos y soporte informático.',
    see_detail: 'Ver detalle →',
    contact_eyebrow: 'Contacto',
    contact_title: 'Hablemos de tu proyecto',
    form_name: 'Nombre',
    form_email: 'Correo',
    form_phone: 'Teléfono',
    form_service: '¿Qué necesitas resolver?',
    form_msg: 'Mensaje',
    form_cta: 'Enviar mensaje'
  },
  en: {
    nav_home: 'Home',
    nav_services: 'Services',
    nav_products: 'Products',
    nav_about: 'About',
    nav_contact: 'Contact',
    nav_cta: "Let's Talk",
    hero_badge: 'IT Solutions Lab • Chillán, Chile',
    hero_title: 'Enterprise software engineered for operational precision',
    hero_subtitle: 'We build custom systems, business intelligence, mobile apps, and IT consulting for organizations seeking clarity, traceability, and measurable results.',
    hero_cta1: 'View services',
    hero_cta2: 'Schedule a call',
    srv_eyebrow: 'Business lines',
    srv_heading: 'Comprehensive technology solutions',
    srv_bi_title: 'Business Intelligence',
    srv_bi_desc: 'Data mining, Power BI, QlikView, QlikSense, Tableau, KPIs, predictive analytics, and Datawarehouse.',
    srv_soft_title: 'Software Development',
    srv_soft_desc: 'Custom software, legacy modernization, APIs, and ERP integrations in PHP, Python, Rails, .NET, and Java.',
    srv_mob_title: 'Mobile App Development',
    srv_mob_desc: 'Enterprise iOS and Android applications built for high performance in field operations.',
    srv_cons_title: 'IT Consulting',
    srv_cons_desc: 'Project management, process optimization, Balanced Scorecard, cost systems, and IT support.',
    see_detail: 'View details →',
    contact_eyebrow: 'Contact',
    contact_title: "Let's talk about your project",
    form_name: 'Name',
    form_email: 'Email',
    form_phone: 'Phone',
    form_service: 'What do you need to solve?',
    form_msg: 'Message',
    form_cta: 'Send message'
  }
};

function setLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });

  const esBtn = document.getElementById('btn-lang-es');
  const enBtn = document.getElementById('btn-lang-en');
  const mobBtn = document.getElementById('btn-lang-mobile');

  if (esBtn && enBtn) {
    if (lang === 'es') {
      esBtn.className = 'px-2 py-1 rounded-md bg-brand-blue text-white transition-colors';
      enBtn.className = 'px-2 py-1 rounded-md text-slate-200 hover:text-white transition-colors';
    } else {
      enBtn.className = 'px-2 py-1 rounded-md bg-brand-blue text-white transition-colors';
      esBtn.className = 'px-2 py-1 rounded-md text-slate-200 hover:text-white transition-colors';
    }
  }
  if (mobBtn) mobBtn.textContent = lang.toUpperCase();
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

function handleFormSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('form-success');
  if (success) success.classList.remove('hidden');
  e.target.reset();
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('agro-panel')) {
    selectAgroProduct('simplefrut');
  }
});
