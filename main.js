/* ==========================================================================
   Sereneat — landing page behaviour
   Vanilla JS, no dependencies.
   ========================================================================== */

/**
 * TODO: point this at the real waitlist endpoint before launch.
 * While it is null the form validates and shows the success state locally,
 * without sending anything anywhere.
 */
const WAITLIST_ENDPOINT = null; // TODO: e.g. "https://api.sereneat.com/waitlist"

/* --------------------------------------------------------------- strings -- */

const translations = {
  en: {
    "meta.title": "Sereneat — Know exactly what fits in your closet",
    "meta.description":
      "Sereneat reads your closet from a few photos and its measurements, then tells you how many garments fit, where each one belongs, and what you gain by adding a shelf.",
    "meta.locale": "en_US",

    "nav.skip": "Skip to content",
    "nav.waitlist": "Join the waitlist",
    "nav.langLabel": "Language",

    "hero.title": "Know exactly what fits, before you buy a single hanger.",
    "hero.lead":
      "Send a few photos and the measurements of your closet. Sereneat returns the count, the placement and the space you didn't know you had.",

    "problem.title": "Everyone measures. Almost nobody knows.",
    "problem.p1":
      "You measure the rod, order the organizer, and it arrives two centimetres too deep. You pack for a move without knowing whether the new closet holds a winter coat and a summer one at the same time.",
    "problem.p2":
      "The closet looks full, but a third of it is air: the gap above the shoes, the dead corner behind the door, the half-metre of rod nobody can reach. So you buy twice, fold what should hang, and live with it.",

    "how.eyebrow": "How it works",
    "how.title": "Three steps, about two minutes of your time.",
    "how.s1.title": "Photograph and measure",
    "how.s1.body":
      "Three photos — the closet open, straight on and from the side. Then width, depth and height. A tape measure and a phone is the whole kit.",
    "how.s2.title": "Sereneat analyses",
    "how.s2.body":
      "Computer vision reads the structure — rods, shelves, door swing, the corners you lose. A spatial solver then fits real garments into it, by type and by volume.",
    "how.s3.title": "Get your plan",
    "how.s3.body":
      "A capacity count, a placement map, and the exact gain from every change worth making. One page. Take it to the shop.",

    "output.eyebrow": "The output",
    "output.title": "Numbers you can act on, not adjectives.",
    "output.capacity.title": "Capacity, by garment type",
    "output.capacity.lead":
      "Not a percentage. A count, for your closet, at the density you actually keep.",
    "output.capacity.f1": "Shirts hung",
    "output.capacity.f2": "Folded knits",
    "output.capacity.f3": "Pairs of shoes",
    "output.capacity.f4": "Coats",
    "output.sample": "Example output for a 180 × 60 × 240 cm closet.",

    "output.gain.title": "What each change gains you",
    "output.gain.lead": "Before you drill anything, you see what it is worth in garments.",
    "output.gain.g1": "A second rod at 96 cm, under the first",
    "output.gain.g2": "Two 40 cm shelves in the upper dead space",
    "output.gain.g3": "A narrow cabinet in the corner behind the door",
    "output.gain.g4": "If you keep the shoe boxes instead of open pairs",

    "output.rules.title": "Where each thing belongs, by material",
    "output.rules.lead":
      "Fit is only half of it. The plan also says what a fabric can survive.",
    "output.rules.r1t": "Hangs",
    "output.rules.r1b":
      "Tailored wool, structured cotton, anything with a shoulder line or a crease you want to keep.",
    "output.rules.r2t": "Folds",
    "output.rules.r2b":
      "Knits and jersey. Hanging drags the shoulders out of shape within a season.",
    "output.rules.r3t": "Needs air",
    "output.rules.r3b":
      "Leather, suede and outerwear want two to three centimetres between them, or they hold damp.",
    "output.rules.r4t": "Stays out of light",
    "output.rules.r4b":
      "Silk, dyed denim and cashmere go on the shaded side, away from the window and the door glass.",

    "ahead.eyebrow": "Ahead",
    "ahead.title": "Closets first.",
    "ahead.p1":
      "We started with closets because that is where the guessing costs the most. The engine underneath measures any bounded space — a pantry, a garage, an apartment you haven't signed for yet.",
    "ahead.p2": "That comes later, and only once the first one is genuinely good.",

    "waitlist.title": "We open in small groups.",
    "waitlist.lead":
      "Leave your email. We write once, when there is something real to use — and once more if you are in the first group.",

    "form.label": "Email address",
    "form.placeholder": "your@email.com",
    "form.cta": "Join the waitlist",
    "form.note": "No spam. One email when we open.",
    "form.empty": "Add your email and we'll take it from there.",
    "form.invalid": "That address doesn't look complete. Check it and try again.",
    "form.error": "That didn't go through. Try again in a moment.",
    "form.success": "You're on the list. We'll write once, when we open.",

    "footer.line": "Serene, neat, and measured to the centimetre."
  },

  es: {
    "meta.title": "Sereneat — Qué cabe exactamente en tu clóset",
    "meta.description":
      "Sereneat lee tu clóset con unas fotos y sus medidas, y te dice cuántas prendas caben, dónde va cada una y cuánto ganas si agregas un entrepaño.",
    "meta.locale": "es_419",

    "nav.skip": "Saltar al contenido",
    "nav.waitlist": "Únete a la lista",
    "nav.langLabel": "Idioma",

    "hero.title": "Conoce exactamente qué cabe, antes de comprar una sola percha.",
    "hero.lead":
      "Envía unas fotos y las medidas de tu clóset. Sereneat te devuelve la cuenta exacta, dónde va cada prenda y el espacio que no sabías que tenías.",

    "problem.title": "Todos miden. Casi nadie sabe.",
    "problem.p1":
      "Mides el tubo, pides el organizador y llega dos centímetros más profundo de lo que entra. Empacas para una mudanza sin saber si el clóset nuevo aguanta un abrigo de invierno y uno de entretiempo al mismo tiempo.",
    "problem.p2":
      "El clóset se ve lleno, pero un tercio es aire: el hueco sobre los zapatos, la esquina muerta detrás de la puerta, el medio metro de tubo al que nadie llega. Entonces compras dos veces, doblas lo que debería colgar, y te acostumbras.",

    "how.eyebrow": "Cómo funciona",
    "how.title": "Tres pasos, unos dos minutos de tu tiempo.",
    "how.s1.title": "Fotografía y mide",
    "how.s1.body":
      "Tres fotos: el clóset abierto, de frente y de lado. Después el ancho, el fondo y el alto. Con el teléfono y una cinta métrica alcanza.",
    "how.s2.title": "Sereneat analiza",
    "how.s2.body":
      "La visión por computadora lee la estructura: tubos, entrepaños, el giro de la puerta, las esquinas que pierdes. Un optimizador espacial acomoda ahí tus prendas reales, por tipo y por volumen.",
    "how.s3.title": "Recibe tu plan",
    "how.s3.body":
      "La capacidad en números, un mapa de dónde va cada cosa y lo que ganas con cada cambio que valga la pena. Una página. Llévala a la tienda.",

    "output.eyebrow": "El resultado",
    "output.title": "Números con los que puedes actuar, no adjetivos.",
    "output.capacity.title": "Capacidad, por tipo de prenda",
    "output.capacity.lead":
      "No un porcentaje. Una cuenta, para tu clóset, con la holgura que de verdad usas.",
    "output.capacity.f1": "Camisas colgadas",
    "output.capacity.f2": "Tejidos doblados",
    "output.capacity.f3": "Pares de zapatos",
    "output.capacity.f4": "Abrigos",
    "output.sample": "Ejemplo de resultado para un clóset de 180 × 60 × 240 cm.",

    "output.gain.title": "Lo que ganas con cada cambio",
    "output.gain.lead": "Antes de taladrar nada, ves cuánto vale en prendas.",
    "output.gain.g1": "Un segundo tubo a 96 cm, debajo del primero",
    "output.gain.g2": "Dos entrepaños de 40 cm en el espacio muerto de arriba",
    "output.gain.g3": "Un mueble angosto en la esquina detrás de la puerta",
    "output.gain.g4": "Si conservas las cajas de zapatos en vez de los pares abiertos",

    "output.rules.title": "Dónde va cada cosa, según el material",
    "output.rules.lead":
      "Que quepa es la mitad. El plan también dice qué aguanta cada tela.",
    "output.rules.r1t": "Cuelga",
    "output.rules.r1b":
      "Lana entallada, algodón con estructura y todo lo que tenga hombro o un pliegue que quieras conservar.",
    "output.rules.r2t": "Se dobla",
    "output.rules.r2b":
      "Tejido de punto y jersey. Colgados, el hombro se deforma en una temporada.",
    "output.rules.r3t": "Necesita aire",
    "output.rules.r3b":
      "El cuero, la gamuza y los abrigos de exterior piden dos o tres centímetros entre uno y otro, o retienen humedad.",
    "output.rules.r4t": "Lejos de la luz",
    "output.rules.r4b":
      "La seda, el denim teñido y la cachemira van del lado sombreado, lejos de la ventana y del vidrio de la puerta.",

    "ahead.eyebrow": "Lo que sigue",
    "ahead.title": "Primero, los clósets.",
    "ahead.p1":
      "Empezamos por los clósets porque ahí adivinar sale más caro. El motor que hay debajo mide cualquier espacio delimitado: una despensa, un garaje, un departamento que todavía no firmas.",
    "ahead.p2": "Eso viene después, y solo cuando lo primero esté de verdad bien.",

    "waitlist.title": "Abrimos por grupos pequeños.",
    "waitlist.lead":
      "Déjanos tu correo. Escribimos una vez, cuando haya algo real que usar, y una más si quedas en el primer grupo.",

    "form.label": "Correo electrónico",
    "form.placeholder": "tu@correo.com",
    "form.cta": "Únete a la lista",
    "form.note": "Sin spam. Un correo cuando abramos.",
    "form.empty": "Escribe tu correo y nosotros seguimos.",
    "form.invalid": "Ese correo no se ve completo. Revísalo e inténtalo otra vez.",
    "form.error": "No se pudo enviar. Inténtalo de nuevo en un momento.",
    "form.success": "Ya estás en la lista. Te escribimos una vez, cuando abramos.",

    "footer.line": "Serenidad, orden y medidas al centímetro."
  }
};

/* ------------------------------------------------------------ language -- */

const STORAGE_KEY = "sereneat.lang";
const SUPPORTED = ["en", "es"];
let currentLang = "en";

function readStoredLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(saved) ? saved : null;
  } catch (err) {
    return null;
  }
}

function storeLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (err) {
    /* Private mode, blocked storage — the page works either way. */
  }
}

function detectLang() {
  const stored = readStoredLang();
  if (stored) return stored;

  const candidates = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || "en"];

  for (const tag of candidates) {
    const base = String(tag).toLowerCase().split("-")[0];
    if (SUPPORTED.includes(base)) return base;
  }
  return "en";
}

function t(key) {
  const dict = translations[currentLang] || translations.en;
  return dict[key] != null ? dict[key] : translations.en[key];
}

function applyLang(lang, persist) {
  currentLang = SUPPORTED.includes(lang) ? lang : "en";
  const dict = translations[currentLang];

  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    const value = dict[key];
    if (value == null) return;

    const attr = node.getAttribute("data-i18n-attr");
    if (attr) node.setAttribute(attr, value);
    else node.textContent = value;
  });

  document.querySelectorAll(".lang__btn").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  // Any form left in its success state should say so in the new language.
  document.querySelectorAll(".signup.is-done .signup__msg").forEach((msg) => {
    msg.textContent = t("form.success");
  });

  if (persist) storeLang(currentLang);
}

/* ---------------------------------------------------------------- forms -- */

// Deliberately permissive: something@something.tld, no exotic edge cases.
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

function setMessage(form, text, state) {
  const msg = form.querySelector(".signup__msg");
  if (!msg) return;
  msg.textContent = text;
  msg.classList.toggle("is-error", state === "error");
  msg.classList.toggle("is-done", state === "done");
}

async function submitEmail(email) {
  if (!WAITLIST_ENDPOINT) return; // Not wired up yet — succeed quietly.

  const res = await fetch(WAITLIST_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, lang: currentLang })
  });
  if (!res.ok) throw new Error("Request failed: " + res.status);
}

function initForms() {
  document.querySelectorAll("[data-signup]").forEach((form) => {
    const input = form.querySelector(".signup__input");
    const button = form.querySelector(".btn");

    input.addEventListener("input", () => {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      if (!form.classList.contains("is-done")) setMessage(form, "", null);
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = input.value.trim();

      if (!email) {
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        setMessage(form, t("form.empty"), "error");
        input.focus();
        return;
      }

      if (!EMAIL_RE.test(email)) {
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        setMessage(form, t("form.invalid"), "error");
        input.focus();
        return;
      }

      button.disabled = true;
      try {
        await submitEmail(email);
        form.classList.add("is-done");
        setMessage(form, t("form.success"), "done");
      } catch (err) {
        setMessage(form, t("form.error"), "error");
      } finally {
        button.disabled = false;
      }
    });
  });
}

/* --------------------------------------------------------------- motion -- */

function initReveal() {
  const items = Array.from(document.querySelectorAll(".reveal"));
  if (!items.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }

  // Stagger siblings by 80ms, capped so nothing waits long.
  const seen = new Map();
  items.forEach((el) => {
    const index = seen.get(el.parentElement) || 0;
    seen.set(el.parentElement, index + 1);
    el.style.setProperty("--delay", Math.min(index, 4) * 80 + "ms");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------------ nav -- */

function initNav() {
  const nav = document.getElementById("nav");
  if (!nav) return;

  let ticking = false;
  const update = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    },
    { passive: true }
  );

  update();
}

/* ------------------------------------------------------------------ init -- */

function init() {
  applyLang(detectLang(), false);

  document.querySelectorAll(".lang__btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  initNav();
  initForms();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
