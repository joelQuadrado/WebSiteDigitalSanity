/* ============================================================
   DIGITALSANITY — script.js
   ============================================================ */


/* ============ TRADUÇÕES ============ */

const translations = {
  pt: {
    nav: {
      home: "Início", services: "Serviços", portfolio: "Portfólio",
      about: "Sobre", contact: "Contacto", getInTouch: "Fale connosco",
    },
    hero: {
      tagline:           "Agência Digital · Portugal",
      headline:          "Construímos websites e software que",
      headlineHighlight: "fazem crescer o seu negócio",
      subtitle:          "Deixe a sanidade mental da informática connosco. Criamos soluções digitais limpas, modernas e fiáveis para destacar a sua empresa.",
      cta:               "Iniciar um projeto",
      ctaSecondary:      "Ver portfólio",
      stat1: "Código limpo",
      stat2: "Projetos entregues",
      stat3: "Suporte dedicado",
      scroll: "Scroll",
    },
    services: {
      tagline: "O que fazemos",
      title:   "Os Nossos Serviços",
      desc:    "Cada projeto é único. Trabalhamos de perto consigo para entregar a solução certa.",
      items: [
        {
          title: "Desenvolvimento de Websites",
          desc:  "Websites responsivos, rápidos e modernos que representam a sua marca com qualidade em qualquer dispositivo.",
          tags:  ["HTML/CSS", "React", "Next.js", "WordPress"],
          icon:  `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
        },
        {
          title: "Desenvolvimento de Software",
          desc:  "Aplicações web e ferramentas à medida, pensadas para otimizar os processos do seu negócio.",
          tags:  ["Node.js", "Python", "APIs REST", "Bases de dados"],
          icon:  `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
        },
        {
          title: "Automação & Soluções Digitais",
          desc:  "Automatize tarefas repetitivas, integre sistemas e ganhe tempo para o que realmente importa.",
          tags:  ["Integrações", "Automação", "CRM", "E-mail"],
          icon:  `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        },
      ],
    },
    portfolio: {
      tagline: "O nosso trabalho",
      title:   "Portfólio",
      projects: [
        {
          name:  "O Amoroso",
          desc:  "Website minimalista para um restaurante com fortes raízes portuguesas.",
          image: "images/amoroso.jpeg",
          link:  "https://amoroso.digitalsanity.pt/",
          label: "Ver projeto →",
        },
        {
          name:  "DS · Gestão IT",
          desc:  "Plataforma segura para gerir inventário, equipamentos e utilizadores com permissões por níveis.",
          image: "images/gestao-ti.jpeg",
          link:  "https://app.digitalsanity.pt/",
          label: "Ver projeto →",
        },
      ],
    },
    about: {
      tagline:     "Quem somos",
      title:       "Sobre a DigitalSanity",
      description: "Somos uma equipa focada de programadores e designers portugueses. Acreditamos que grandes produtos digitais não precisam ser complicados — precisam ser feitos com rigor, criatividade e dedicação. Trabalhamos consigo para entregar soluções que realmente funcionam.",
      pillars: [
        { label: "Fiabilidade",        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
        { label: "Tecnologia Moderna", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>` },
        { label: "Eficiência",         icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>` },
        { label: "Entrega no Prazo",   icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>` },
      ],
    },
    contact: {
      tagline:  "Contacto",
      title:    "Vamos trabalhar juntos?",
      subtitle: "Conte-nos o seu projeto. Respondemos em menos de 24 horas e juntos encontramos a melhor solução.",
    },
    form: {
      name:    "Nome",
      email:   "E-mail",
      subject: "Assunto",
      message: "Mensagem",
      send:    "Enviar mensagem",
      sending: "A enviar...",
      success: "✓ Mensagem enviada! Entraremos em contacto brevemente.",
      error:   "Ocorreu um erro. Por favor tente novamente ou envie e-mail diretamente.",
    },
    footer: {
      tagline: "Websites & Software feitos em Portugal.",
      rights:  "Todos os direitos reservados.",
    },
  },

  en: {
    nav: {
      home: "Home", services: "Services", portfolio: "Portfolio",
      about: "About", contact: "Contact", getInTouch: "Get in touch",
    },
    hero: {
      tagline:           "Digital Agency · Portugal",
      headline:          "We build websites & software that",
      headlineHighlight: "scale your business",
      subtitle:          "Leave the IT headaches to us. We create clean, modern and reliable digital solutions to make your business stand out.",
      cta:               "Start a project",
      ctaSecondary:      "View portfolio",
      stat1: "Clean code",
      stat2: "Projects delivered",
      stat3: "Dedicated support",
      scroll: "Scroll",
    },
    services: {
      tagline: "What we do",
      title:   "Our Services",
      desc:    "Every project is unique. We work closely with you to deliver the right solution.",
      items: [
        {
          title: "Website Development",
          desc:  "Responsive, fast-loading, modern websites that represent your brand with quality on any device.",
          tags:  ["HTML/CSS", "React", "Next.js", "WordPress"],
          icon:  `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
        },
        {
          title: "Software Development",
          desc:  "Custom web applications and tools designed to streamline your business workflows and goals.",
          tags:  ["Node.js", "Python", "REST APIs", "Databases"],
          icon:  `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
        },
        {
          title: "Automation & Digital Solutions",
          desc:  "Automate repetitive tasks, integrate systems, and free up time for what truly matters.",
          tags:  ["Integrations", "Automation", "CRM", "Email"],
          icon:  `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        },
      ],
    },
    portfolio: {
      tagline: "Our work",
      title:   "Portfolio",
      projects: [
        {
          name:  "O Amoroso",
          desc:  "A minimalist website for a restaurant with strong Portuguese roots.",
          image: "images/amoroso.jpeg",
          link:  "https://amoroso.digitalsanity.pt/",
          label: "View project →",
        },
        {
          name:  "DS · Gestão IT",
          desc:  "A secure platform to manage inventory, equipment and users with role-based permissions.",
          image: "images/gestao-ti.jpeg",
          link:  "https://app.digitalsanity.pt/",
          label: "View project →",
        },
      ],
    },
    about: {
      tagline:     "Who we are",
      title:       "About DigitalSanity",
      description: "We're a focused team of Portuguese developers and designers. We believe great digital products don't need to be complicated — they need to be made with precision, creativity and dedication. We work with you to deliver solutions that truly work.",
      pillars: [
        { label: "Reliability",       icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
        { label: "Modern Technology", icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>` },
        { label: "Efficiency",        icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>` },
        { label: "On-time Delivery",  icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>` },
      ],
    },
    contact: {
      tagline:  "Contact",
      title:    "Let's work together",
      subtitle: "Tell us about your project. We reply within 24 hours and together we'll find the best solution.",
    },
    form: {
      name:    "Name",
      email:   "Email",
      subject: "Subject",
      message: "Message",
      send:    "Send message",
      sending: "Sending...",
      success: "✓ Message sent! We'll be in touch shortly.",
      error:   "Something went wrong. Please try again or email us directly.",
    },
    footer: {
      tagline: "Websites & Software made in Portugal.",
      rights:  "All rights reserved.",
    },
  },
};


/* ============ ESTADO ============ */
let currentLang = "pt";


/* ============ FUNDO XADREZ 3D ============ */

function initChessBackground() {
  const canvas = document.getElementById("chess-bg");
  const ctx    = canvas.getContext("2d");

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", () => { resize(); draw(); });

  function draw() {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const COLS = 10, ROWS = 10;
    const cx = W / 2;
    const cy = H * 0.70;
    const tileW = Math.min(W, H) * 0.085;
    const tileH = tileW * 0.52;
    const depth = tileH * 0.45;

    const colorDark       = "#1a4ab5";
    const colorLight      = "#d6e4ff";
    const colorSideDark   = "#0d2d7a";
    const colorSideLight  = "#a8c4f0";
    const colorFrontDark  = "#0f347e";
    const colorFrontLight = "#b8ceee";

    const ox = cx;
    const oy = cy - ROWS * tileH * 0.5;

    const isoColX =  tileW,  isoColY =  tileH * 0.5;
    const isoRowX = -tileW,  isoRowY =  tileH * 0.5;

    // Lado FRONTAL
    for (let col = 0; col < COLS; col++) {
      const x0 = ox + col*isoColX + ROWS*isoRowX;
      const y0 = oy + col*isoColY + ROWS*isoRowY;
      const x1 = ox + (col+1)*isoColX + ROWS*isoRowX;
      const y1 = oy + (col+1)*isoColY + ROWS*isoRowY;
      const isLight = (ROWS + col) % 2 === 0;
      ctx.fillStyle = isLight ? colorFrontLight : colorFrontDark;
      ctx.beginPath();
      ctx.moveTo(x0,y0); ctx.lineTo(x1,y1);
      ctx.lineTo(x1,y1+depth); ctx.lineTo(x0,y0+depth);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = 0.5; ctx.stroke();
    }

    // Lado ESQUERDO
    for (let row = 0; row < ROWS; row++) {
      const x0 = ox + row*isoRowX;
      const y0 = oy + row*isoRowY;
      const x1 = ox + (row+1)*isoRowX;
      const y1 = oy + (row+1)*isoRowY;
      const isLight = row % 2 === 0;
      ctx.fillStyle = isLight ? colorSideLight : colorSideDark;
      ctx.beginPath();
      ctx.moveTo(x0,y0); ctx.lineTo(x1,y1);
      ctx.lineTo(x1,y1+depth); ctx.lineTo(x0,y0+depth);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.lineWidth = 0.5; ctx.stroke();
    }

    // TILES do topo
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const x00 = ox + col*isoColX + row*isoRowX;
        const y00 = oy + col*isoColY + row*isoRowY;
        const x10 = ox + (col+1)*isoColX + row*isoRowX;
        const y10 = oy + (col+1)*isoColY + row*isoRowY;
        const x11 = ox + (col+1)*isoColX + (row+1)*isoRowX;
        const y11 = oy + (col+1)*isoColY + (row+1)*isoRowY;
        const x01 = ox + col*isoColX + (row+1)*isoRowX;
        const y01 = oy + col*isoColY + (row+1)*isoRowY;
        const isLight = (row + col) % 2 === 0;

        const gx = (x00+x10+x11+x01)/4, gy = (y00+y10+y11+y01)/4;
        const grad = ctx.createRadialGradient(gx-tileW*0.2, gy-tileH*0.2, 0, gx, gy, tileW*0.8);
        if (isLight) {
          grad.addColorStop(0, "#e8f1ff"); grad.addColorStop(1, colorLight);
        } else {
          grad.addColorStop(0, "#2255cc"); grad.addColorStop(1, colorDark);
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x00,y00); ctx.lineTo(x10,y10);
        ctx.lineTo(x11,y11); ctx.lineTo(x01,y01);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.lineWidth = 0.4; ctx.stroke();
      }
    }

    // Reflexo no topo
    const shine = ctx.createLinearGradient(cx-tileW*3, oy, cx+tileW*3, oy+tileH*2);
    shine.addColorStop(0, "rgba(255,255,255,0.18)");
    shine.addColorStop(0.5, "rgba(255,255,255,0)");
    ctx.fillStyle = shine;
    ctx.beginPath();
    ctx.moveTo(ox,oy);
    ctx.lineTo(ox+COLS*isoColX, oy+COLS*isoColY);
    ctx.lineTo(ox+COLS*isoColX+ROWS*isoRowX, oy+COLS*isoColY+ROWS*isoRowY);
    ctx.lineTo(ox+ROWS*isoRowX, oy+ROWS*isoRowY);
    ctx.closePath(); ctx.fill();

    // Fades
    const fT = ctx.createLinearGradient(0, 0, 0, H);
    fT.addColorStop(0,    "rgba(255,255,255,1)");
    fT.addColorStop(0.35, "rgba(255,255,255,0.6)");
    fT.addColorStop(0.55, "rgba(255,255,255,0)");
    fT.addColorStop(1,    "rgba(255,255,255,0.7)");
    ctx.fillStyle = fT; ctx.fillRect(0, 0, W, H);

    const fL = ctx.createLinearGradient(0, 0, W*0.16, 0);
    fL.addColorStop(0, "rgba(255,255,255,1)"); fL.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = fL; ctx.fillRect(0, 0, W*0.16, H);

    const fR = ctx.createLinearGradient(W, 0, W*0.84, 0);
    fR.addColorStop(0, "rgba(255,255,255,1)"); fR.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = fR; ctx.fillRect(W*0.84, 0, W*0.16, H);
  }

  draw();
}

/* ============ RENDERIZAÇÃO DINÂMICA ============ */

function renderServices(t) {
  const grid = document.getElementById("services-grid");
  grid.innerHTML = t.services.items.map((s) => `
    <div class="service-card reveal">
      <div class="service-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <div class="service-tags">
        ${s.tags.map(tag => `<span class="service-tag">${tag}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function renderPortfolio(t) {
  const grid = document.getElementById("portfolio-grid");
  grid.innerHTML = t.portfolio.projects.map((p) => {
    const thumb = p.image
      ? `<div class="p-thumb">
           <img src="${p.image}" alt="${p.name}" loading="lazy" width="600" height="400" />
           <div class="p-thumb-overlay"><span>🔗 ${p.label}</span></div>
         </div>`
      : `<div class="p-thumb" style="background:linear-gradient(135deg,var(--blue-50),var(--grey-100))"></div>`;

    const card = `
      <div class="portfolio-card reveal">
        ${thumb}
        <div class="p-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
        </div>
      </div>`;

    return p.link
      ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer">${card}</a>`
      : card;
  }).join("");
}

function renderPillars(t) {
  const el = document.getElementById("pillars");
  el.innerHTML = t.about.pillars.map((p) => `
    <div class="pillar">
      <div class="pillar-icon">${p.icon}</div>
      <span>${p.label}</span>
    </div>
  `).join("");
}


/* ============ TRADUÇÕES INLINE ============ */

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, k) => acc?.[k], obj);
}

function applyTranslations(t) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = getNestedValue(t, el.getAttribute("data-i18n"));
    if (val !== undefined) el.textContent = val;
  });
}

function updateLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  applyTranslations(t);
  renderServices(t);
  renderPortfolio(t);
  renderPillars(t);

  const next = lang === "pt" ? "EN" : "PT";
  document.getElementById("lang-label").textContent        = next;
  document.getElementById("lang-label-mobile").textContent = next;

  // Re-observar elementos reveal após renderização
  observeReveal();
}


/* ============ NAVBAR ============ */

// Active link on scroll
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const links    = document.querySelectorAll(".nav-links a");
  const navbar   = document.getElementById("navbar");

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.remove("active"));
        const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (active) active.classList.add("active");
      }
    });
  }, { threshold: 0.4 });

  sections.forEach((s) => obs.observe(s));

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });
}

// Hamburger
const hamburger  = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  hamburger.classList.toggle("open", open);
});

document.querySelectorAll(".mobile-link").forEach((l) =>
  l.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    hamburger.classList.remove("open");
  })
);


/* ============ LANGUAGE TOGGLE ============ */

function toggleLang() { updateLanguage(currentLang === "pt" ? "en" : "pt"); }
document.getElementById("lang-toggle").addEventListener("click", toggleLang);
document.getElementById("lang-toggle-mobile").addEventListener("click", toggleLang);


/* ============ SCROLL REVEAL ============ */

let revealObserver;

function observeReveal() {
  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}


/* ============ FORMULÁRIO (EmailJS) ============ */

/*
  CONFIGURAÇÃO EMAILJS:
  1. Cria conta gratuita em https://www.emailjs.com
  2. Cria um "Email Service" (Gmail recomendado)
  3. Cria um "Email Template" com as variáveis:
       {{from_name}}, {{reply_to}}, {{subject}}, {{message}}
  4. Substitui as 3 constantes abaixo pelos teus IDs
*/
const EMAILJS_PUBLIC_KEY  = "SEU_PUBLIC_KEY";   // Account → API Keys
const EMAILJS_SERVICE_ID  = "SEU_SERVICE_ID";   // Email Services → Service ID
const EMAILJS_TEMPLATE_ID = "SEU_TEMPLATE_ID";  // Email Templates → Template ID

function initContactForm() {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

  const form     = document.getElementById("contact-form");
  const btnText  = document.getElementById("form-btn-text");
  const btn      = document.getElementById("form-submit");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Validação básica
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const t = translations[currentLang];
    btn.classList.add("loading");
    btnText.textContent = t.form.sending;
    feedback.textContent = "";
    feedback.className   = "form-feedback";

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      feedback.textContent = t.form.success;
      feedback.classList.add("success");
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      feedback.textContent = t.form.error;
      feedback.classList.add("error");
    } finally {
      btn.classList.remove("loading");
      btnText.textContent = t.form.send;
    }
  });
}


/* ============ ANO FOOTER ============ */
document.getElementById("year").textContent = new Date().getFullYear();


/* ============ INICIALIZAÇÃO ============ */
initChessBackground();
updateLanguage("pt");
initActiveNav();
observeReveal();
initContactForm();
