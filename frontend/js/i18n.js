/* =================================================================
   LANGUAGE TOGGLE (EN / ES)
   =================================================================
   The whole page is bilingual. Every translatable element in index.html
   has a data-i18n="some_key" attribute. The dictionary below holds the
   English and Spanish text for each key.

   How it works:
   1. On load we pick a language (saved choice > browser language > English).
   2. applyLanguage() walks every [data-i18n] element and sets its text.
   3. The header button switches language and saves the choice.

   This is the ONLY JavaScript on the site. Everything else is HTML + CSS.
   To edit copy, change the strings below — nothing else needs to move.
   ================================================================= */

const I18N = {
  en: {
    meta_title: "Datalks — Data Analytics Coaching",
    meta_desc: "Direct, personal coaching in data analytics — for breaking in, leveling up, or switching careers into data.",

    nav_about: "About",
    nav_audiences: "Who it's for",
    nav_how: "How it works",
    nav_cta: "Join the waitlist",

    hero_badge: "A limited number of coaching spots",
    hero_h1_pre: "Move forward in ",
    hero_h1_em: "data analytics",
    hero_h1_post: " — with a coach, not a course.",
    hero_sub: "Breaking into analytics, leveling up your skills, or switching careers into data — wherever you are, I can help. One-on-one coaching from someone who does this work every day.",
    hero_cta_primary: "Join the waitlist",
    hero_cta_secondary: "Who it's for →",

    about_eyebrow: "About",
    about_h2: "Who's behind Datalks",
    about_p1: "I'm Sebastian Minaya. I've spent 6+ years in analytics across fintech, CPG, SaaS, and e-commerce in LATAM — including P&G, Yape, and JOKR — and today I manage analytics for a major global beverage company across 6+ brands and 5+ markets.",
    about_p2: "I also teach Data Analytics and Data Science bootcamps part-time at TripleTen, where I've worked with multiple cohorts. Datalks is my own coaching effort — built on my own materials and real industry experience, run alongside my teaching, not a resale of someone else's curriculum.",
    about_philosophy: "You get real feedback from someone solving these problems in his own job every day — not just video lessons.",

    aud_eyebrow: "Who it's for",
    aud_h2: "Wherever you are in this, I can help",
    aud_1_h: "Breaking in",
    aud_1_p: "No analytics background yet. You want your first role — or a real foundation to build on. We start where you are and focus on the skills that actually get you hired.",
    aud_2_h: "Leveling up",
    aud_2_p: "Already working in or around analytics. You want to sharpen specific skills — SQL, Power BI, GA4, pricing and commercial analytics — or get unstuck on something real you're facing now.",
    aud_3_h: "Transitioning",
    aud_3_p: "Coming from another career. You need to build technical skills and translate the experience you already have. I've made these moves myself across industries.",

    how_eyebrow: "How it works",
    how_h2: "Simple, direct, and personal",
    how_1_h: "1:1 or small-group calls",
    how_1_p: "Direct, personalized coaching calls — not pre-recorded video lessons you work through alone.",
    how_2_h: "Your real goals",
    how_2_p: "We work on what you're actually trying to do and the real problems in front of you — not a generic syllabus.",
    how_3_h: "Limited spots",
    how_3_p: "This is early. I'm opening a limited number of coaching spots while it gets started, so each person gets real attention.",

    wl_eyebrow: "Waitlist",
    wl_h2: "Join the waitlist",
    wl_p: "Tell me where you are and what you're trying to do, and I'll personally follow up. I'm opening a limited number of spots.",
    wl_reassure: "No spam — just a personal follow-up from me.",

    footer_text: "Datalks — data analytics coaching by Sebastian Minaya.",
  },

  es: {
    meta_title: "Datalks — Coaching en Analítica de Datos",
    meta_desc: "Coaching directo y personal en analítica de datos — para empezar, subir de nivel o cambiar de carrera hacia los datos.",

    nav_about: "Sobre mí",
    nav_audiences: "Para quién es",
    nav_how: "Cómo funciona",
    nav_cta: "Unirme a la lista",

    hero_badge: "Un número limitado de cupos de coaching",
    hero_h1_pre: "Avanza en ",
    hero_h1_em: "analítica de datos",
    hero_h1_post: " — con un coach, no un curso.",
    hero_sub: "Empezar en analítica, mejorar tus habilidades o cambiar de carrera hacia los datos — estés donde estés, puedo ayudarte. Coaching uno a uno con alguien que hace este trabajo todos los días.",
    hero_cta_primary: "Unirme a la lista de espera",
    hero_cta_secondary: "Para quién es →",

    about_eyebrow: "Sobre mí",
    about_h2: "Quién está detrás de Datalks",
    about_p1: "Soy Sebastian Minaya. Llevo más de 6 años en analítica en fintech, consumo masivo, SaaS y e-commerce en LATAM — incluyendo P&G, Yape y JOKR — y hoy lidero la analítica de una gran empresa global de bebidas en más de 6 marcas y más de 5 mercados.",
    about_p2: "También enseño bootcamps de Análisis y Ciencia de Datos a tiempo parcial en TripleTen, donde he trabajado con varias cohortes. Datalks es mi propio proyecto de coaching — construido sobre mis propios materiales y experiencia real en la industria, en paralelo a mi enseñanza, no una reventa del plan de estudios de nadie más.",
    about_philosophy: "Recibes feedback real de alguien que resuelve estos problemas en su propio trabajo todos los días — no solo lecciones en video.",

    aud_eyebrow: "Para quién es",
    aud_h2: "Estés donde estés en esto, puedo ayudarte",
    aud_1_h: "Empezando",
    aud_1_p: "Aún sin experiencia en analítica. Quieres tu primer rol — o una base real sobre la que construir. Empezamos desde donde estás y nos enfocamos en las habilidades que de verdad te consiguen el trabajo.",
    aud_2_h: "Subiendo de nivel",
    aud_2_p: "Ya trabajas en analítica o en roles cercanos. Quieres afinar habilidades específicas — SQL, Power BI, GA4, analítica de precios y comercial — o destrabar algo real que enfrentas ahora.",
    aud_3_h: "En transición",
    aud_3_p: "Vienes de otra carrera. Necesitas construir habilidades técnicas y traducir la experiencia que ya tienes. Yo mismo he hecho estos cambios entre industrias.",

    how_eyebrow: "Cómo funciona",
    how_h2: "Simple, directo y personal",
    how_1_h: "Llamadas 1:1 o en grupo reducido",
    how_1_p: "Sesiones de coaching directas y personalizadas — no videos pregrabados que ves por tu cuenta.",
    how_2_h: "Tus objetivos reales",
    how_2_p: "Trabajamos en lo que de verdad quieres lograr y en los problemas reales que tienes enfrente — no en un temario genérico.",
    how_3_h: "Cupos limitados",
    how_3_p: "Esto recién empieza. Estoy abriendo un número limitado de cupos de coaching mientras arranca, para que cada persona reciba atención real.",

    wl_eyebrow: "Lista de espera",
    wl_h2: "Únete a la lista de espera",
    wl_p: "Cuéntame dónde estás y qué quieres lograr, y te haré un seguimiento personal. Estoy abriendo un número limitado de cupos.",
    wl_reassure: "Sin spam — solo un seguimiento personal de mi parte.",

    footer_text: "Datalks — coaching en analítica de datos por Sebastian Minaya.",
  },
};

// Keys whose value should also flip the language-toggle button label.
const OTHER_LABEL = { en: "ES", es: "EN" };

// The waitlist form (Tally embed) has a separate version per language, so the
// embed URL swaps along with the page copy.
const TALLY_FORM = {
  en: "https://tally.so/embed/XxgxG4?dynamicHeight=1",
  es: "https://tally.so/embed/obpbOV?dynamicHeight=1",
};

/* Apply a language: update <html lang>, the title, the toggle button,
   and every element that carries a data-i18n key. */
function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.en;

  document.documentElement.lang = lang;
  if (dict.meta_title) document.title = dict.meta_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (value === undefined) return;

    // The <meta name="description"> needs its content attribute set,
    // not its text. Everything else is plain text.
    if (el.tagName === "META") {
      el.setAttribute("content", value);
    } else {
      el.textContent = value;
    }
  });

  const toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.textContent = OTHER_LABEL[lang];

  // Point the waitlist iframe at the form for the current language. We only
  // reassign when it actually changes so we don't reload the form needlessly.
  const form = document.getElementById("waitlist-form");
  if (form && TALLY_FORM[lang] && form.getAttribute("src") !== TALLY_FORM[lang]) {
    form.setAttribute("src", TALLY_FORM[lang]);
  }

  // Remember the choice for next visit.
  try { localStorage.setItem("datalks_lang", lang); } catch (e) { /* private mode */ }
}

/* Decide the starting language: saved choice > browser language > English. */
function initialLanguage() {
  let saved = null;
  try { saved = localStorage.getItem("datalks_lang"); } catch (e) { /* ignore */ }
  if (saved === "en" || saved === "es") return saved;

  const browser = (navigator.language || "en").toLowerCase();
  return browser.startsWith("es") ? "es" : "en";
}

// Wire everything up once the DOM is ready.
document.addEventListener("DOMContentLoaded", () => {
  let lang = initialLanguage();
  applyLanguage(lang);

  const toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      lang = lang === "en" ? "es" : "en";
      applyLanguage(lang);
    });
  }
});
