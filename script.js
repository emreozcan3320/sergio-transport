/* =============================================
   SERGIO TRANSPORT – script.js
   - Navbar scroll effect
   - WhatsApp float button (visible after hero)
   - Language switcher (DE / EN)
   ============================================= */

// ==========================================
// TRANSLATIONS
// ==========================================
const translations = {
  de: {
    "nav.services": "Leistungen",
    "nav.why": "Warum wir",
    "nav.prices": "Preise",
    "nav.reviews": "Bewertungen",
    "nav.contact": "Kontakt",
    "hero.badge": "🏙️ Berlin & Umgebung",
    "hero.title": "Umzug &<br><span class=\"text-accent\">Entrümpelung</span><br>ohne Stress.",
    "hero.subtitle": "Zuverlässig, pünktlich und zum Festpreis – Ihr professioneller Partner in Berlin für Umzüge, Entrümpelungen und Haushaltsauflösungen.",
    "hero.cta.whatsapp": "Jetzt WhatsApp Angebot",
    "hero.cta.call": "Anrufen",
    "hero.trust.price": "Festpreis",
    "hero.trust.free": "Kostenlose Besichtigung",
    "hero.trust.rated": "Top bewertet",
    "hero.card": "Wir sind für Sie da",
    "hero.stat1": "Aufträge",
    "hero.stat2": "Bewertung",
    "hero.stat3": "Antwort",
    "services.tag": "Unsere Leistungen",
    "services.title": "Was wir für Sie tun",
    "services.moving.title": "Umzug",
    "services.moving.desc": "Privat oder gewerblich – wir transportieren Ihre Möbel sicher und termingerecht. Von der Planung bis zur besenreinen Übergabe.",
    "services.clear.title": "Entrümpelung",
    "services.clear.desc": "Keller, Dachboden, Wohnung oder Garage – wir räumen schnell und ordentlich. Sperrmüll wird fachgerecht entsorgt.",
    "services.household.title": "Haushaltsauflösung",
    "services.household.desc": "Komplette Auflösung von Wohnungen und Häusern – diskret, gründlich und mit besenreiner Übergabe. Auch bei Todesfällen.",
    "services.cellar.title": "Kellerentrümpelung",
    "services.cellar.desc": "Voller Keller? Wir schaffen Platz. Schnell, günstig und zuverlässig – egal wie voll es ist.",
    "services.bulk.title": "Sperrmüll Entsorgung",
    "services.bulk.desc": "Alte Möbel, Kühlschränke, Matratzen – wir holen alles ab und entsorgen es gesetzeskonform und umweltgerecht.",
    "services.senior.title": "Seniorenumzug",
    "services.senior.desc": "Besonders einfühlsam und rücksichtsvoll. Wir begleiten Senioren bei jedem Schritt ihres Umzugs – mit Geduld und Sorgfalt.",
    "services.quote": "Angebot anfragen →",
    "why.tag": "Warum Sergio Transport",
    "why.title": "Ihr Vorteil bei uns",
    "why.v1.title": "Festpreisgarantie",
    "why.v1.desc": "Kein böses Erwachen nach dem Auftrag. Sie zahlen genau das, was vorher vereinbart wurde.",
    "why.v2.title": "Kostenlose Besichtigung",
    "why.v2.desc": "Wir kommen zu Ihnen und machen ein unverbindliches Angebot – komplett kostenfrei und ohne Verpflichtung.",
    "why.v3.title": "Schnell & Flexibel",
    "why.v3.desc": "Kurzfristige Termine möglich. Wir reagieren schnell und passen uns Ihrem Zeitplan an.",
    "why.v4.title": "Umweltbewusst",
    "why.v4.desc": "Verwertbares wird recycelt, nicht einfach weggeworfen. Wir entsorgen fachgerecht und umweltfreundlich.",
    "prices.tag": "Transparente Preise",
    "prices.title": "Was kostet es?",
    "prices.sub": "Richtwerte – der genaue Preis wird nach kostenloser Besichtigung festgelegt.",
    "prices.cellar": "Keller",
    "prices.flat": "Wohnung (50 qm)",
    "prices.house": "Haus (150 qm)",
    "prices.popular": "Beliebt",
    "prices.incl": "inkl. Entsorgung",
    "prices.moving": "Umzug",
    "prices.moving.price": "auf Anfrage",
    "prices.moving.note": "je nach Entfernung",
    "prices.disclaimer": "Alle Preise sind Richtwerte. Nach kostenloser Besichtigung erhalten Sie ein verbindliches Festpreisangebot.",
    "reviews.tag": "Kundenstimmen",
    "reviews.title": "Was unsere Kunden sagen",
    "reviews.r1.text": "\"Super schnell und zuverlässig! Keller war in 3 Stunden leer, alles sauber hinterlassen. Kann ich nur weiterempfehlen.\"",
    "reviews.r2.text": "\"Haushaltsauflösung meiner Mutter – ein schwieriger Moment. Das Team war sehr einfühlsam, professionell und hat alles diskret erledigt.\"",
    "reviews.r3.text": "\"Umzug über 3 Etagen ohne Aufzug – kein Problem für das Team. Pünktlich, freundlich, Festpreis eingehalten. Danke!\"",
    "contact.tag": "Kontakt",
    "contact.title": "So erreichen Sie uns",
    "contact.sub": "Schreiben Sie uns auf WhatsApp – wir antworten innerhalb von 24 Stunden.",
    "contact.wa.title": "Jetzt auf WhatsApp schreiben",
    "contact.wa.desc": "Senden Sie uns einfach eine Nachricht – wir machen Ihnen ein kostenloses Angebot.",
    "contact.wa.btn": "WhatsApp öffnen",
    "contact.or": "oder",
    "contact.address.label": "Adresse",
    "contact.hours.label": "Öffnungszeiten",
    "contact.hours.val": "Mo–Fr: 08:00–20:00 Uhr<br>Sa: 09:00–16:00 Uhr",
    "contact.area.label": "Einsatzgebiet",
    "contact.area.val": "Berlin & Umgebung (50 km)",
    "footer.tagline": "Berlin & Umgebung",
    "footer.impressum": "Impressum",
    "footer.privacy": "Datenschutz",
  },
  en: {
    "nav.services": "Services",
    "nav.why": "Why us",
    "nav.prices": "Prices",
    "nav.reviews": "Reviews",
    "nav.contact": "Contact",
    "hero.badge": "🏙️ Berlin & Surroundings",
    "hero.title": "Moving &<br><span class=\"text-accent\">Clearance</span><br>Stress-Free.",
    "hero.subtitle": "Reliable, on time and at a fixed price – your professional partner in Berlin for moves, clearances and household dissolutions.",
    "hero.cta.whatsapp": "WhatsApp Quote Now",
    "hero.cta.call": "Call Us",
    "hero.trust.price": "Fixed Price",
    "hero.trust.free": "Free Assessment",
    "hero.trust.rated": "Top Rated",
    "hero.card": "We are here for you",
    "hero.stat1": "Jobs Done",
    "hero.stat2": "Rating",
    "hero.stat3": "Response",
    "services.tag": "Our Services",
    "services.title": "What We Do For You",
    "services.moving.title": "Moving",
    "services.moving.desc": "Private or commercial – we transport your furniture safely and on schedule. From planning to broom-clean handover.",
    "services.clear.title": "Clearance",
    "services.clear.desc": "Cellar, attic, flat or garage – we clear quickly and neatly. Bulky waste is disposed of professionally.",
    "services.household.title": "Household Dissolution",
    "services.household.desc": "Complete dissolution of flats and houses – discreet, thorough and with broom-clean handover. Also in cases of bereavement.",
    "services.cellar.title": "Cellar Clearance",
    "services.cellar.desc": "Full cellar? We make space. Fast, affordable and reliable – no matter how full it is.",
    "services.bulk.title": "Bulky Waste Disposal",
    "services.bulk.desc": "Old furniture, fridges, mattresses – we collect everything and dispose of it legally and environmentally.",
    "services.senior.title": "Senior Moves",
    "services.senior.desc": "Especially empathetic and considerate. We accompany seniors every step of their move – with patience and care.",
    "services.quote": "Request a quote →",
    "why.tag": "Why Sergio Transport",
    "why.title": "Your Benefits With Us",
    "why.v1.title": "Fixed Price Guarantee",
    "why.v1.desc": "No surprises after the job. You pay exactly what was agreed upfront.",
    "why.v2.title": "Free Assessment",
    "why.v2.desc": "We come to you and make a no-obligation quote – completely free and without commitment.",
    "why.v3.title": "Fast & Flexible",
    "why.v3.desc": "Short-notice appointments possible. We respond quickly and adapt to your schedule.",
    "why.v4.title": "Eco-Conscious",
    "why.v4.desc": "Reusable items are recycled, not simply thrown away. We dispose professionally and environmentally.",
    "prices.tag": "Transparent Prices",
    "prices.title": "What Does It Cost?",
    "prices.sub": "Indicative prices – the exact price is set after a free assessment.",
    "prices.cellar": "Cellar",
    "prices.flat": "Flat (50 m²)",
    "prices.house": "House (150 m²)",
    "prices.popular": "Popular",
    "prices.incl": "incl. disposal",
    "prices.moving": "Moving",
    "prices.moving.price": "on request",
    "prices.moving.note": "depending on distance",
    "prices.disclaimer": "All prices are indicative. After a free assessment you receive a binding fixed-price quote.",
    "reviews.tag": "Customer Reviews",
    "reviews.title": "What Our Customers Say",
    "reviews.r1.text": "\"Super fast and reliable! Cellar was empty in 3 hours, everything left clean. Highly recommended.\"",
    "reviews.r2.text": "\"Dissolving my mother's household – a difficult moment. The team was very empathetic, professional and handled everything discreetly.\"",
    "reviews.r3.text": "\"Move over 3 floors without a lift – no problem for the team. On time, friendly, fixed price kept. Thank you!\"",
    "contact.tag": "Contact",
    "contact.title": "How to Reach Us",
    "contact.sub": "Write to us on WhatsApp – we reply within 24 hours.",
    "contact.wa.title": "Message Us on WhatsApp",
    "contact.wa.desc": "Simply send us a message – we'll give you a free quote.",
    "contact.wa.btn": "Open WhatsApp",
    "contact.or": "or",
    "contact.address.label": "Address",
    "contact.hours.label": "Opening Hours",
    "contact.hours.val": "Mon–Fri: 08:00–20:00<br>Sat: 09:00–16:00",
    "contact.area.label": "Service Area",
    "contact.area.val": "Berlin & Surroundings (50 km)",
    "footer.tagline": "Berlin & Surroundings",
    "footer.impressum": "Legal Notice",
    "footer.privacy": "Privacy Policy",
  }
};

// ==========================================
// LANGUAGE SWITCHER
// ==========================================
let currentLang = 'de';

function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update html lang attribute
  document.documentElement.lang = lang;
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================
const mainNav = document.getElementById('mainNav');

function handleNavScroll() {
  if (window.scrollY > 60) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

// ==========================================
// WHATSAPP FLOAT BUTTON – show after hero
// ==========================================
const waFloat = document.getElementById('waFloat');
const heroSection = document.getElementById('hero');

function handleWaFloat() {
  if (!heroSection || !waFloat) return;
  const heroBottom = heroSection.getBoundingClientRect().bottom;
  if (heroBottom < 80) {
    waFloat.classList.add('visible');
  } else {
    waFloat.classList.remove('visible');
  }
}

window.addEventListener('scroll', handleWaFloat, { passive: true });
handleWaFloat();

// ==========================================
// SMOOTH SCROLL for navbar links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();

    // Close mobile navbar if open
    const navCollapse = document.getElementById('navbarNav');
    if (navCollapse && navCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      if (bsCollapse) bsCollapse.hide();
    }

    const navHeight = mainNav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ==========================================
// SCROLL REVEAL (lightweight, no library)
// ==========================================
const revealEls = document.querySelectorAll(
  '.service-card, .vorteil-card, .price-card, .review-card, .contact-wa-box, .contact-info-box'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

// ==========================================
// INIT
// ==========================================
applyLanguage('de');
