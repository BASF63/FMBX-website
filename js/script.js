// English/German page translations and simple slideshow/navigation behavior.
const translations = {
  en: {
    navHome:"Home",navAbout:"About",navServices:"Services",navTeam:"Team",navContact:"Get in touch",
    heroEyebrow:"Engineering consulting & services",heroTitle:"From first concept<br>to <em>working systems.</em>",
    heroCopy:"fmbx brings embedded systems to life — combining casing, electronics, FPGA and software into thoughtful, reliable solutions.",
    heroButton:"Explore our expertise",heroContact:"Get in touch",
    aboutKicker:"01 / About fmbx",aboutTitle:"Engineering the whole picture.<br><em>Down to every detail.</em>",
    aboutLead:"We connect the disciplines that turn an idea into a functioning product.",
    aboutText:"From the mechanical casing and electronic hardware to FPGA logic and embedded software, fmbx supports development across the complete embedded-systems stack. We combine a practical engineering mindset with close collaboration and a focus on solutions that work in the real world.",
    meetTeam:"Meet the team",servicesKicker:"02 / Our expertise",servicesTitle:"From casing to <em>code.</em>",
    servicesIntro:"One engineering partner across the layers of an embedded product. Bring us a challenge, a concept or a project that needs moving forward.",
    service1Title:"Casing & mechanics",service1Text:"Product casing, mechanical integration and design considerations that bring electronics into a practical, robust form.",
    service2Title:"Hardware & PCB",service2Text:"Electronic hardware development, circuit design and PCB design — from requirements to a board ready for the next step.",
    service3Title:"FPGA & software",service3Text:"FPGA development and embedded software that make the hardware intelligent, responsive and fit for purpose.",
    serviceEnquire:"Discuss a project",statementEyebrow:"Integrated engineering",statementTitle:"One idea. Every layer.<br><em>One capable team.</em>",
    statementButton:"Start a conversation",teamKicker:"03 / The people behind fmbx",teamTitle:"Small team.<br><em>Broad expertise.</em>",
    teamIntro:"Get to know the people who bring the engineering together. Replace these placeholders with your names, roles and portraits.",
    teamRole1:"Engineering / Your role",teamRole2:"Engineering / Your role",teamRole3:"Engineering / Your role",
    contactKicker:"04 / Contact",contactTitle:"Have an engineering<br>challenge in <em>mind?</em>",
    contactCopy:"Whether you are at the first idea or deep into development, let's talk about how fmbx can help.",
    emailLabel:"Email us",locationLabel:"Based in",locationValue:"Germany · Working with you wherever you are",
    socialLabel:"Follow along",rights:"All rights reserved.",backTop:"Back to top ↑"
  },
  de: {
    navHome:"Start",navAbout:"Über uns",navServices:"Leistungen",navTeam:"Team",navContact:"Kontakt",
    heroEyebrow:"Engineering-Beratung & Dienstleistungen",heroTitle:"Von der ersten Idee<br>bis zum <em>fertigen System.</em>",
    heroCopy:"fmbx macht Embedded Systems möglich – von Gehäuse und Elektronik bis hin zu FPGA und Software. Durchdacht, zuverlässig und integriert.",
    heroButton:"Unsere Kompetenzen",heroContact:"Kontakt aufnehmen",
    aboutKicker:"01 / Über fmbx",aboutTitle:"Engineering im Ganzen.<br><em>Bis ins kleinste Detail.</em>",
    aboutLead:"Wir verbinden die Disziplinen, aus denen eine Idee ein funktionierendes Produkt wird.",
    aboutText:"Vom mechanischen Gehäuse über die elektronische Hardware bis hin zu FPGA-Logik und Embedded Software begleitet fmbx die Entwicklung über den gesamten Embedded-Systems-Stack. Wir verbinden praxisnahes Engineering mit enger Zusammenarbeit und dem Anspruch, Lösungen zu entwickeln, die sich in der Realität bewähren.",
    meetTeam:"Unser Team kennenlernen",servicesKicker:"02 / Unsere Kompetenzen",servicesTitle:"Vom Gehäuse bis zum <em>Code.</em>",
    servicesIntro:"Ein Engineering-Partner für alle Ebenen eines Embedded-Produkts. Bringen Sie eine Herausforderung, eine Idee oder ein Projekt mit, das den nächsten Schritt machen soll.",
    service1Title:"Gehäuse & Mechanik",service1Text:"Produktgehäuse, mechanische Integration und durchdachte Konstruktion, damit Elektronik eine praktische und robuste Form erhält.",
    service2Title:"Hardware & PCB-Design",service2Text:"Entwicklung elektronischer Hardware, Schaltungsentwicklung und PCB-Design – von den Anforderungen bis zur fertigungsgerechten Leiterplatte.",
    service3Title:"FPGA & Software",service3Text:"FPGA-Entwicklung und Embedded Software, die Hardware intelligent, reaktionsfähig und einsatzbereit machen.",
    serviceEnquire:"Projekt besprechen",statementEyebrow:"Integriertes Engineering",statementTitle:"Eine Idee. Jede Ebene.<br><em>Ein starkes Team.</em>",
    statementButton:"Gespräch vereinbaren",teamKicker:"03 / Die Menschen hinter fmbx",teamTitle:"Kleines Team.<br><em>Breites Know-how.</em>",
    teamIntro:"Lernen Sie die Menschen kennen, die unser Engineering zusammenbringen. Ersetzen Sie die Platzhalter durch Namen, Rollen und Porträtfotos.",
    teamRole1:"Engineering / Ihre Rolle",teamRole2:"Engineering / Ihre Rolle",teamRole3:"Engineering / Ihre Rolle",
    contactKicker:"04 / Kontakt",contactTitle:"Sie haben eine technische<br>Herausforderung im <em>Kopf?</em>",
    contactCopy:"Ob erste Idee oder laufendes Entwicklungsprojekt – sprechen wir darüber, wie fmbx Sie unterstützen kann.",
    emailLabel:"Schreiben Sie uns",locationLabel:"Standort",locationValue:"Deutschland · Wir arbeiten mit Ihnen, wo immer Sie sind",
    socialLabel:"Folgen Sie uns",rights:"Alle Rechte vorbehalten.",backTop:"Nach oben ↑"
  }
};

let currentLanguage = "en";
const languageButton = document.querySelector(".language-toggle");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    const key = element.dataset.i18nHtml;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  languageButton.textContent = language === "en" ? "DE" : "EN";
  languageButton.title = language === "en" ? "Deutsch anzeigen" : "Show English";
  languageButton.setAttribute("aria-label", language === "en" ? "Switch language to German" : "Switch language to English");
}
languageButton.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "de" : "en"));

const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll(".slider-dot")];
const currentLabel = document.querySelector("#slide-current");
const nextButton = document.querySelector(".slider-arrow.next");
const previousButton = document.querySelector(".slider-arrow.previous");
let activeSlide = 0;
let slideshowTimer;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeSlide));
  dots.forEach((dot, i) => {
    dot.classList.toggle("is-active", i === activeSlide);
    dot.setAttribute("aria-pressed", String(i === activeSlide));
  });
  currentLabel.textContent = String(activeSlide + 1).padStart(2, "0");
}
function restartSlideshow() {
  clearInterval(slideshowTimer);
  slideshowTimer = setInterval(() => showSlide(activeSlide + 1), 6000);
}
nextButton.addEventListener("click", () => { showSlide(activeSlide + 1); restartSlideshow(); });
previousButton.addEventListener("click", () => { showSlide(activeSlide - 1); restartSlideshow(); });
dots.forEach((dot, index) => dot.addEventListener("click", () => { showSlide(index); restartSlideshow(); }));

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
restartSlideshow();
