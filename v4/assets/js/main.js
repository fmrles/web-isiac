let currentLang = 'es';

const heroSlides = {
  es: [
    {
      eyebrow: 'Laboratorio de Soluciones TI',
      title: 'Soluciones de software a la medida de tu negocio',
      subtitle: 'Ayudamos a empresas de distintos rubros a resolver problemas complejos mediante desarrollo de software, inteligencia de negocios, aplicaciones móviles y consultoría TI.'
    },
    {
      eyebrow: 'Suite AgroTech • Simplefrut',
      title: 'Gestión digital para la industria agrícola y exportadora',
      subtitle: 'Integramos herramientas para el control de recepción, packing, calidad en terreno y transporte de personal con nuestras plataformas propias.'
    }
  ],
  en: [
    {
      eyebrow: 'IT Solutions Lab',
      title: 'Custom software solutions built for your business',
      subtitle: 'We help companies across industries solve complex challenges through custom software, business intelligence, mobile apps, and IT consulting.'
    },
    {
      eyebrow: 'AgroTech Suite • Simplefrut',
      title: 'Digital management for agriculture and fruit export',
      subtitle: 'Tools designed for fruit reception, packing lines, field quality control, and workforce transportation management.'
    }
  ]
};

const i18n = {
  es: {
    nav_home: 'Inicio',
    nav_services: 'Servicios',
    nav_products: 'Productos',
    nav_about: 'Nosotros',
    nav_contact: 'Contacto',
    nav_cta: 'Hablemos',
    hero_cta1: 'Ver servicios',
    hero_cta2: 'Hablemos',
    hero_card_title: 'Áreas de Especialización',
    srv_eyebrow: 'Líneas de negocio',
    srv_heading: 'Nuestros Servicios',
    srv_subheading: 'Acompañamos a tu empresa con tecnología práctica, confiable y alineada a tus objetivos operacionales.',
    srv_bi_title: 'Inteligencia de Negocios',
    srv_bi_desc: 'Minería de datos, Power BI, QlikView, QlikSense, Tableau, KPIs, analítica predictiva y Datawarehouse.',
    srv_soft_title: 'Desarrollo de Software',
    srv_soft_desc: 'Software a medida, mejora de sistemas heredados, APIs e integraciones ERP en PHP, Python, Rails, .NET y Java.',
    srv_mob_title: 'Desarrollo de Apps Móviles',
    srv_mob_desc: 'Aplicaciones empresariales iOS y Android diseñadas para operar en terreno con alto rendimiento.',
    srv_cons_title: 'Consultoría TI',
    srv_cons_desc: 'Gestión de proyectos, optimización de procesos, Balanced Scorecard (CMI), costos y soporte informático.',
    see_detail: 'Ver detalle →',
    cta_strip_title: '¿Tienes un desafío tecnológico en tu empresa?',
    cta_strip_sub: 'Conversemos para evaluar la solución más eficiente para tu operación.',
    cta_strip_btn: 'Agendar conversación',
    prod_eyebrow: 'Suite AgroTech',
    prod_heading: 'Nuestros Desarrollos',
    prod_subheading: 'Productos propios especializados en la gestión agrícola, packing, control de calidad y transporte de personal.',
    clients_title: 'Confían en nosotros',
    about_eyebrow: 'Quiénes somos',
    about_heading: 'Sobre Nosotros',
    about_p1: 'Somos ISIAC, una empresa innovadora formada para la creación, desarrollo e implementación de software a medida y un laboratorio de soluciones TI para distintos tipos de industrias y negocios, sin importar su tamaño.',
    about_p2: 'Nuestra experiencia está ligada a los sectores agrícola, educación, alimentos, retail y servicios. Contamos con un equipo multidisciplinario con certificaciones TI, gestión de operaciones y desarrollo de negocios para entregar una solución 100% integral.',
    mission_title: 'Nuestra Misión',
    mission_desc: 'Entender los problemas de nuestros clientes, aportándoles la mejor solución tecnológica disponible.',
    vision_title: 'Nuestra Visión',
    vision_desc: 'Ser la empresa de software más grande de Sudamérica.',
    pillar_1_title: 'Procesos',
    pillar_1_desc: 'Gestionar todos nuestros procesos y proyectos de manera eficiente y oportuna.',
    pillar_2_title: 'Confianza',
    pillar_2_desc: 'Desarrollar relaciones a largo plazo con nuestros socios estratégicos y clientes.',
    contact_eyebrow: 'Contacto',
    contact_title: 'Conversemos sobre tu proyecto',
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
    hero_cta1: 'View services',
    hero_cta2: "Let's Talk",
    hero_card_title: 'Areas of Expertise',
    srv_eyebrow: 'Business lines',
    srv_heading: 'Our Services',
    srv_subheading: 'Practical, reliable technology tailored to support your operational goals.',
    srv_bi_title: 'Business Intelligence',
    srv_bi_desc: 'Data mining, Power BI, QlikView, QlikSense, Tableau, KPIs, predictive analytics, and Datawarehouse.',
    srv_soft_title: 'Software Development',
    srv_soft_desc: 'Custom software, legacy system upgrades, APIs, and ERP integrations in PHP, Python, Rails, .NET, and Java.',
    srv_mob_title: 'Mobile App Development',
    srv_mob_desc: 'Enterprise iOS and Android applications built for high performance in field operations.',
    srv_cons_title: 'IT Consulting',
    srv_cons_desc: 'Project management, process optimization, Balanced Scorecard, cost systems, and IT support.',
    see_detail: 'View details →',
    cta_strip_title: 'Have a technology challenge in your company?',
    cta_strip_sub: "Let's talk and evaluate the most efficient solution for your operation.",
    cta_strip_btn: 'Schedule a conversation',
    prod_eyebrow: 'AgroTech Suite',
    prod_heading: 'Our Products',
    prod_subheading: 'Proprietary software built for agriculture, packing plants, quality control, and transport logistics.',
    clients_title: 'Trusted by',
    about_eyebrow: 'Who we are',
    about_heading: 'About Us',
    about_p1: 'ISIAC is an innovative company focused on creating, developing, and implementing custom software and acting as an IT solutions lab for businesses of all sizes.',
    about_p2: 'Our experience spans agriculture, education, food, retail, and services. Our multidisciplinary team brings IT certifications, operations management, and business expertise.',
    mission_title: 'Our Mission',
    mission_desc: "Understand our clients' challenges and provide the best available technology solution.",
    vision_title: 'Our Vision',
    vision_desc: 'To become the largest software company in South America.',
    pillar_1_title: 'Processes',
    pillar_1_desc: 'Manage all our processes and projects efficiently and on schedule.',
    pillar_2_title: 'Trust',
    pillar_2_desc: 'Build long-term relationships with our strategic partners and clients.',
    contact_eyebrow: 'Contact',
    contact_title: "Let's discuss your project",
    form_name: 'Name',
    form_email: 'Email',
    form_phone: 'Phone',
    form_service: 'What do you need to solve?',
    form_msg: 'Message',
    form_cta: 'Send message'
  }
};

function setHeroSlide(index) {
  const eyebrow = document.getElementById('hero-eyebrow');
  const title = document.getElementById('hero-title');
  const subtitle = document.getElementById('hero-subtitle');
  if (!eyebrow || !title || !subtitle) return;
  const slide = heroSlides[currentLang][index];
  eyebrow.textContent = slide.eyebrow;
  title.textContent = slide.title;
  subtitle.textContent = slide.subtitle;

  const btn0 = document.getElementById('slide-btn-0');
  const btn1 = document.getElementById('slide-btn-1');
  if (btn0 && btn1) {
    btn0.className = index === 0
      ? 'text-xs font-semibold text-brand-navy border-b-2 border-brand-blue pb-1 transition-colors'
      : 'text-xs font-medium text-brand-slate hover:text-brand-ink border-b-2 border-transparent pb-1 transition-colors';
    btn1.className = index === 1
      ? 'text-xs font-semibold text-brand-navy border-b-2 border-brand-blue pb-1 transition-colors'
      : 'text-xs font-medium text-brand-slate hover:text-brand-ink border-b-2 border-transparent pb-1 transition-colors';
  }
}

function setLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  setHeroSlide(0);

  const esBtn = document.getElementById('btn-lang-es');
  const enBtn = document.getElementById('btn-lang-en');
  const mobBtn = document.getElementById('btn-lang-mobile');

  if (esBtn && enBtn) {
    if (lang === 'es') {
      esBtn.className = 'px-2 py-1 rounded bg-white text-brand-ink border border-brand-border/80 transition-colors';
      enBtn.className = 'px-2 py-1 rounded text-brand-slate hover:text-brand-ink transition-colors';
    } else {
      enBtn.className = 'px-2 py-1 rounded bg-white text-brand-ink border border-brand-border/80 transition-colors';
      esBtn.className = 'px-2 py-1 rounded text-brand-slate hover:text-brand-ink transition-colors';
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
