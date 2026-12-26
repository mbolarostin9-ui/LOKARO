
/* =========================================
   LOKARO BEACH — JAVASCRIPT
   Menu | Langues | Dashboard | Réservation
========================================= */

"use strict";

/* =========================================
   1. OUTILS GÉNÉRAUX
========================================= */

const $ = (selector) => document.querySelector(selector);

const WHATSAPP_NUMBER = "261385865466";
const STORAGE_KEY = "lokaroTourismData";

const months = [
  "Janvier", "Février", "Mars", "Avril",
  "Mai", "Juin", "Juillet", "Août",
  "Septembre", "Octobre", "Novembre", "Décembre"
];

const $all = (selector) => document.querySelectorAll(selector);

/* =========================================
   2. MENU MOBILE
========================================= */

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("open", !isOpen);
  });

  $all("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* =========================================
   3. HEADER AU DÉFILEMENT
========================================= */

const header = $(".site-header");
const backToTop = $(".back-to-top");

function handleScroll() {
  const scrolled = window.scrollY > 50;

  if (header) {
    header.classList.toggle("scrolled", scrolled);
  }

  if (backToTop) {
    backToTop.classList.toggle("visible", window.scrollY > 400);
  }
}

window.addEventListener("scroll", handleScroll);
handleScroll();

/* =========================================
   4. TRADUCTION FR / EN / MG
========================================= */

const translations = {
  fr: {
    home: "Accueil",
    discover: "Découvrir",
    activities: "Activités",
    gallery: "Galerie",
    stats: "Statistiques",
    contact: "Contact",
    book: "Réserver",
    heroEyebrow: "UNE DESTINATION EXCEPTIONNELLE À MADAGASCAR",
    heroTitle: "Découvrez la beauté préservée de Lokaro",
    heroDescription: "Entre mer turquoise, nature sauvage et traditions locales, vivez une expérience inoubliable au cœur de Lokaro.",
    explore: "Explorer Lokaro",
    bookNow: "Réserver maintenant",
    scroll: "DÉFILER POUR DÉCOUVRIR",
    welcome: "BIENVENUE À LOKARO",
    discoverTitle: "Un paradis naturel à découvrir",
    discoverText: "Découvrez un lieu unique où la beauté naturelle rencontre l'authenticité de la communauté locale.",
    discoverExtra: "Prenez le temps d'explorer les paysages, de découvrir les activités locales et de partager une expérience respectueuse de l'environnement.",
    discoverLink: "Découvrir nos activités",
    factNature: "Nature préservée",
    factCommunity: "Communauté locale",
    factExperience: "Expérience authentique",
    activitiesEyebrow: "EXPÉRIENCES À VIVRE",
    activitiesTitle: "Explorez Lokaro autrement",
    activitiesIntro: "Des expériences pour découvrir les paysages et la richesse naturelle de la région.",
    excursion: "Excursion",
    excursionText: "Explorez les paysages magnifiques de Lokaro.",
    camping: "Camping",
    campingText: "Profitez d'une expérience au cœur de la nature.",
    pirogue: "Pirogue et guide",
    pirogueText: "Découvrez les environs avec un guide local.",
    learnMore: "En savoir plus ↗",
    galleryEyebrow: "PHOTOS & VIDÉOS",
    galleryTitle: "La beauté de Lokaro",
    galleryIntro: "Quelques images pour vous donner envie de découvrir cette destination.",
    reservationEyebrow: "VOTRE SÉJOUR",
    reservationTitle: "Préparez votre visite à Lokaro",
    reservationText: "Envoyez-nous votre demande pour organiser une expérience adaptée à vos envies.",
    nameLabel: "Votre nom",
    dateLabel: "Date souhaitée",
    peopleLabel: "Nombre de personnes",
    activityLabel: "Activité souhaitée",
    sendBooking: "Envoyer la demande via WhatsApp",
    bookingHint: "Votre demande sera préparée dans WhatsApp pour être envoyée.",
    contactEyebrow: "RESTONS EN CONTACT",
    contactTitle: "Parlons de votre prochaine visite",
    contactIntro: "Une question ou envie de découvrir Lokaro ? Contactez-nous.",
    locationTitle: "Localisation",
    contactFeatureTitle: "Vivez une expérience unique",
    contactFeatureText: "Découvrez la beauté naturelle de Lokaro et partagez des moments inoubliables avec la communauté locale.",
    prepareVisit: "Préparer ma visite",
    mapLink: "Voir la localisation sur la carte ↗",
    footerText: "Un projet en collaboration avec la communauté locale."
  },

  en: {
    home: "Home",
    discover: "Discover",
    activities: "Activities",
    gallery: "Gallery",
    stats: "Statistics",
    contact: "Contact",
    book: "Book now",
    heroEyebrow: "AN EXCEPTIONAL DESTINATION IN MADAGASCAR",
    heroTitle: "Discover the unspoiled beauty of Lokaro",
    heroDescription: "Between turquoise waters, wild nature and local traditions, enjoy an unforgettable experience in Lokaro.",
    explore: "Explore Lokaro",
    bookNow: "Book now",
    scroll: "SCROLL TO DISCOVER",
    welcome: "WELCOME TO LOKARO",
    discoverTitle: "A natural paradise to discover",
    discoverText: "Discover a unique place where natural beauty meets the authenticity of the local community.",
    discoverExtra: "Take time to explore the landscapes, discover local activities and enjoy an experience that respects the environment.",
    discoverLink: "Discover our activities",
    factNature: "Preserved nature",
    factCommunity: "Local community",
    factExperience: "Authentic experience",
    activitiesEyebrow: "EXPERIENCES TO ENJOY",
    activitiesTitle: "Explore Lokaro differently",
    activitiesIntro: "Experiences to discover the landscapes and natural richness of the region.",
    excursion: "Excursion",
    excursionText: "Explore the beautiful landscapes of Lokaro.",
    camping: "Camping",
    campingText: "Enjoy an experience surrounded by nature.",
    pirogue: "Canoe and guide",
    pirogueText: "Discover the surroundings with a local guide.",
    learnMore: "Learn more ↗",
    galleryEyebrow: "PHOTOS & VIDEOS",
    galleryTitle: "The beauty of Lokaro",
    galleryIntro: "A few pictures to inspire you to discover this destination.",
    reservationEyebrow: "YOUR STAY",
    reservationTitle: "Plan your visit to Lokaro",
    reservationText: "Send us your request to organize an experience suited to your wishes.",
    nameLabel: "Your name",
    dateLabel: "Preferred date",
    peopleLabel: "Number of people",
    activityLabel: "Preferred activity",
    sendBooking: "Send request via WhatsApp",
    bookingHint: "Your request will be prepared in WhatsApp for you to send.",
    contactEyebrow: "KEEP IN TOUCH",
    contactTitle: "Let's talk about your next visit",
    contactIntro: "Have a question or want to discover Lokaro? Contact us.",
    locationTitle: "Location",
    contactFeatureTitle: "Enjoy a unique experience",
    contactFeatureText: "Discover the natural beauty of Lokaro and share unforgettable moments with the local community.",
    prepareVisit: "Plan my visit",
    mapLink: "View location on the map ↗",
    footerText: "A project in collaboration with the local community."
  },

  mg: {
    home: "Fandraisana",
    discover: "Hahafantatra",
    activities: "Asa atao",
    gallery: "Sary",
    stats: "Antontan'isa",
    contact: "Fifandraisana",
    book: "Hamandrika",
    heroEyebrow: "TOERANA MANOKANA ETO MADAGASIKARA",
    heroTitle: "Fantaro ny hakanton'ny Lokaro mbola voajanahary",
    heroDescription: "Eo anelanelan'ny ranomasina manga, ny zavaboary ary ny kolontsaina eo an-toerana, miaina traikefa tsy hay hadinoina ao Lokaro.",
    explore: "Hitsidika an'i Lokaro",
    bookNow: "Hamandrika izao",
    scroll: "MIDINA HAHITA BEBE KOKOA",
    welcome: "TONGASOA ETO LOKARO",
    discoverTitle: "Toerana voajanahary mendrika ho fantatra",
    discoverText: "Fantaro ny toerana iray miavaka izay ahitana ny hakanton'ny natiora sy ny fiaraha-miasa amin'ny vondrom-piarahamonina.",
    discoverExtra: "Makà fotoana hijerena ny tontolo manodidina, hahafantarana ny asa atao ary hiainana traikefa manaja ny tontolo iainana.",
    discoverLink: "Fantaro ny asa atao",
    factNature: "Natiora voaaro",
    factCommunity: "Vondrom-piarahamonina",
    factExperience: "Traikefa tena izy",
    activitiesEyebrow: "TRAikefa AZO IAINANA",
    activitiesTitle: "Fantaro amin'ny fomba hafa i Lokaro",
    activitiesIntro: "Traikefa hahafantarana ny tontolo sy ny harena voajanahary ao amin'ny faritra.",
    excursion: "Fitsangatsanganana",
    excursionText: "Tsidiho ny hakanton'ny tontolon'i Lokaro.",
    camping: "Camping",
    campingText: "Ankafizo ny fiainana eo anivon'ny natiora.",
    pirogue: "Lakana sy mpitari-dalana",
    pirogueText: "Fantaro ny manodidina miaraka amin'ny mpitari-dalana eo an-toerana.",
    learnMore: "Hijery misimisy kokoa ↗",
    galleryEyebrow: "SARY SY HORONANTSARY",
    galleryTitle: "Ny hakanton'i Lokaro",
    galleryIntro: "Ireto misy sary vitsivitsy mampahafantatra ity toerana ity.",
    reservationEyebrow: "FITSIDIHANA",
    reservationTitle: "Omano ny fitsidihanao an'i Lokaro",
    reservationText: "Alefaso aminay ny fangatahanao mba handaminana ny fitsidihana mifanaraka amin'ny fanirianao.",
    nameLabel: "Anaranao",
    dateLabel: "Daty tianao",
    peopleLabel: "Isan'ny olona",
    activityLabel: "Asa tianao hatao",
    sendBooking: "Handefa fangatahana amin'ny WhatsApp",
    bookingHint: "Hamboarina ao amin'ny WhatsApp ny fangatahanao mba halefanao.",
    contactEyebrow: "MIFANDRAISA AMINAY",
    contactTitle: "Andao hiresaka momba ny fitsidihanao",
    contactIntro: "Manana fanontaniana na te hahafantatra an'i Lokaro? Mifandraisa aminay.",
    locationTitle: "Toerana",
    contactFeatureTitle: "Miaina traikefa miavaka",
    contactFeatureText: "Fantaro ny hakanton'ny natioran'i Lokaro ary zarao amin'ny vondrom-piarahamonina ny fotoana tsy hay hadinoina.",
    prepareVisit: "Hanomana ny fitsidihako",
    mapLink: "Hijery ny toerana amin'ny sarintany ↗",
    footerText: "Tetikasa iarahana amin'ny vondrom-piarahamonina eo an-toerana."
  }
};

function changeLanguage(language) {
  const dictionary = translations[language] || translations.fr;

  $all("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.documentElement.lang = language;

  try {
    localStorage.setItem("lokaroLanguage", language);
  } catch (error) {
    console.warn("Impossible de sauvegarder la langue.", error);
  }
}

const languageSelect = $("#language");

if (languageSelect) {
  let savedLanguage = "fr";

  try {
    savedLanguage = localStorage.getItem("lokaroLanguage") || "fr";
  } catch (error) {
    console.warn("Lecture de la langue impossible.", error);
  }

  languageSelect.value = savedLanguage;
  changeLanguage(savedLanguage);

  languageSelect.addEventListener("change", () => {
    changeLanguage(languageSelect.value);
  });
}

/* =========================================
   5. ANNÉE DU FOOTER
========================================= */

const currentYear = $("#currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* =========================================
   6. DATE MINIMUM DU FORMULAIRE
========================================= */

const bookingDate = $("#bookingDate");

if (bookingDate) {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  bookingDate.min = localDate;
}

/* =========================================
   7. FORMULAIRE DE RÉSERVATION WHATSAPP
========================================= */

const bookingForm = $("#bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = $("#bookingName")?.value.trim();
    const date = $("#bookingDate")?.value;
    const people = $("#bookingPeople")?.value;
    const activity = $("#bookingActivity")?.value;

    if (!name || !date || !people || !activity) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const message = [
      "Bonjour LOKARO BEACH !",
      "",
      "Je souhaite organiser une visite.",
      "",
      `Nom : ${name}`,
      `Date souhaitée : ${date}`,
      `Nombre de personnes : ${people}`,
      `Activité : ${activity}`,
      "",
      "Merci de me contacter pour les informations."
    ].join("\n");

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}

/* =========================================
   8. DONNÉES DU DASHBOARD
========================================= */

function createEmptyData() {
  const data = {};

  [2025, 2026].forEach((year) => {
    data[year] = Array.from({ length: 12 }, () => ({
      malagasy: 0,
      foreign: 0
    }));
  });

  return data;
}

function loadDashboardData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return createEmptyData();
    }

    const parsed = JSON.parse(saved);
    const cleanData = createEmptyData();

    [2025, 2026].forEach((year) => {
      if (!Array.isArray(parsed[year])) return;

      parsed[year].slice(0, 12).forEach((item, index) => {
        const malagasy = Number(item?.malagasy);
        const foreign = Number(item?.foreign);

        cleanData[year][index] = {
          malagasy:
            Number.isFinite(malagasy) && malagasy >= 0
              ? Math.floor(malagasy)
              : 0,

          foreign:
            Number.isFinite(foreign) && foreign >= 0
              ? Math.floor(foreign)
              : 0
        };
      });
    });

    return cleanData;
  } catch (error) {
    console.error("Erreur de lecture des données :", error);
    return createEmptyData();
  }
}

let dashboardData = loadDashboardData();

function saveDashboardData() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(dashboardData)
    );

    return true;
  } catch (error) {
    console.error("Erreur de sauvegarde :", error);
    return false;
  }
}

/* =========================================
   9. CALCULS DES STATISTIQUES
========================================= */

function getMonthTotal(year, month) {
  const item = dashboardData[year][month];

  return item.malagasy + item.foreign;
}

function getYearTotal(year) {
  return dashboardData[year].reduce((sum, item) => {
    return sum + item.malagasy + item.foreign;
  }, 0);
}

function getOriginTotals(years) {
  let malagasy = 0;
  let foreign = 0;

  years.forEach((year) => {
    dashboardData[year].forEach((item) => {
      malagasy += item.malagasy;
      foreign += item.foreign;
    });
  });

  return { malagasy, foreign };
}

function formatNumber(number) {
  return new Intl.NumberFormat("fr-FR").format(number);
}

/* =========================================
   10. AFFICHAGE DES CARTES
========================================= */

function updateDashboardCards() {
  const total2025 = getYearTotal(2025);
  const total2026 = getYearTotal(2026);
  const totalGeneral = total2025 + total2026;

  const selectedYear = $("#dashboardYear")?.value || "all";

  const total2025Element = $("#total2025");
  const total2026Element = $("#total2026");
  const totalGeneralElement = $("#totalGeneral");
  const evolutionElement = $("#evolution");

  if (total2025Element) {
    total2025Element.textContent = formatNumber(total2025);
  }

  if (total2026Element) {
    total2026Element.textContent = formatNumber(total2026);
  }

  if (totalGeneralElement) {
    const displayedTotal =
      selectedYear === "2025" ? total2025 :
      selectedYear === "2026" ? total2026 :
      totalGeneral;

    totalGeneralElement.textContent = formatNumber(displayedTotal);
  }

  if (evolutionElement) {
    if (total2025 === 0) {
      evolutionElement.textContent = "—";
    } else {
      const difference =
        ((total2026 - total2025) / total2025) * 100;

      evolutionElement.textContent =
        `${difference > 0 ? "+" : ""}${difference.toFixed(1)}%`;
    }
  }

  const years =
    selectedYear === "all"
      ? [2025, 2026]
      : [Number(selectedYear)];

  const origins = getOriginTotals(years);
  const originTotal = origins.malagasy + origins.foreign;

  const malagasyElement = $("#totalMalagasy");
  const foreignElement = $("#totalForeign");
  const malagasyBar = $("#originMalagasyBar");
  const malagasyPercent = $("#originMalagasyPercent");

  if (malagasyElement) {
    malagasyElement.textContent = formatNumber(origins.malagasy);
  }

  if (foreignElement) {
    foreignElement.textContent = formatNumber(origins.foreign);
  }

  const percent = originTotal > 0
    ? (origins.malagasy / originTotal) * 100
    : 0;

  if (malagasyBar) {
    malagasyBar.style.width = `${percent}%`;
  }

  if (malagasyPercent) {
    malagasyPercent.textContent = `${percent.toFixed(1)}%`;
  }
}

/* =========================================
   11. GRAPHIQUE MENSUEL
========================================= */

function renderMonthlyChart() {
  const chart = $("#monthlyChart");

  if (!chart) return;

  const selectedYear = $("#dashboardYear")?.value || "all";

  const values2025 = dashboardData[2025].map((item) => {
    return item.malagasy + item.foreign;
  });

  const values2026 = dashboardData[2026].map((item) => {
    return item.malagasy + item.foreign;
  });

  let maxValue = 0;

  if (selectedYear === "2025") {
    maxValue = Math.max(...values2025);
  } else if (selectedYear === "2026") {
    maxValue = Math.max(...values2026);
  } else {
    maxValue = Math.max(...values2025, ...values2026);
  }

  chart.innerHTML = "";

  months.forEach((month, index) => {
    const value2025 = values2025[index];
    const value2026 = values2026[index];

    const width2025 = maxValue > 0
      ? (value2025 / maxValue) * 100
      : 0;

    const width2026 = maxValue > 0
      ? (value2026 / maxValue) * 100
      : 0;

    const row = document.createElement("div");
    row.className = "month-row";

    const monthName = document.createElement("span");
    monthName.className = "month-name";
    monthName.textContent = month.slice(0, 3);

    const bars = document.createElement("div");
    bars.className = "month-bars";

    if (selectedYear !== "2026") {
      const track2025 = document.createElement("div");
      track2025.className = "bar-track";

      const bar2025 = document.createElement("div");
      bar2025.className = "bar bar-2025";
      bar2025.style.width = `${width2025}%`;

      track2025.appendChild(bar2025);
      bars.appendChild(track2025);
    }

    if (selectedYear !== "2025") {
      const track2026 = document.createElement("div");
      track2026.className = "bar-track";

      const bar2026 = document.createElement("div");
      bar2026.className = "bar bar-2026";
      bar2026.style.width = `${width2026}%`;

      track2026.appendChild(bar2026);
      bars.appendChild(track2026);
    }

    const values = document.createElement("div");
    values.className = "bar-values";

    values.textContent =
      selectedYear === "2025"
        ? `2025 : ${formatNumber(value2025)}`
        : selectedYear === "2026"
          ? `2026 : ${formatNumber(value2026)}`
          : `2025 : ${formatNumber(value2025)} | 2026 : ${formatNumber(value2026)}`;

    bars.appendChild(values);

    row.appendChild(monthName);
    row.appendChild(bars);

    chart.appendChild(row);
  });
}

/* =========================================
   12. TABLEAU MENSUEL
========================================= */

function renderVisitorTable() {
  const tableBody = $("#visitorTableBody");

  if (!tableBody) return;

  tableBody.innerHTML = "";

  months.forEach((month, index) => {
    const total2025 = getMonthTotal(2025, index);
    const total2026 = getMonthTotal(2026, index);
    const difference = total2026 - total2025;

    const row = document.createElement("tr");

    const monthCell = document.createElement("td");
    monthCell.textContent = month;

    const cell2025 = document.createElement("td");
    cell2025.textContent = formatNumber(total2025);

    const cell2026 = document.createElement("td");
    cell2026.textContent = formatNumber(total2026);

    const differenceCell = document.createElement("td");
    differenceCell.textContent =
      `${difference > 0 ? "+" : ""}${formatNumber(difference)}`;

    row.append(
      monthCell,
      cell2025,
      cell2026,
      differenceCell
    );

    tableBody.appendChild(row);
  });
}

/* =========================================
   13. ACTUALISATION DU DASHBOARD
========================================= */

function updateDashboard() {
  updateDashboardCards();
  renderMonthlyChart();
  renderVisitorTable();
}

/* =========================================
   14. AJOUTER DES STATISTIQUES
========================================= */

const visitorForm = $("#visitorForm");

if (visitorForm) {
  visitorForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const month = Number($("#visitorMonth")?.value);
    const year = Number($("#visitorYear")?.value);

    const malagasy = Number($("#malagasyVisitors")?.value);
    const foreign = Number($("#foreignVisitors")?.value);

    const message = $("#dashboardMessage");

    if (
      !Number.isInteger(month) ||
      month < 0 ||
      month > 11 ||
      ![2025, 2026].includes(year) ||
      !Number.isInteger(malagasy) ||
      !Number.isInteger(foreign) ||
      malagasy < 0 ||
      foreign < 0
    ) {
      if (message) {
        message.textContent = "Veuillez vérifier les données saisies.";
      }
      return;
    }

    dashboardData[year][month] = {
      malagasy,
      foreign
    };

    const saved = saveDashboardData();

    if (!saved) {
      if (message) {
        message.textContent = "Erreur : données non sauvegardées.";
      }
      return;
    }

    updateDashboard();

    if (message) {
      message.textContent =
        `Données de ${months[month]} ${year} enregistrées.`;
    }

    visitorForm.reset();

    if ($("#malagasyVisitors")) {
      $("#malagasyVisitors").value = 0;
    }

    if ($("#foreignVisitors")) {
      $("#foreignVisitors").value = 0;
    }
  });
}

/* =========================================
   15. FILTRE PAR ANNÉE
========================================= */

const dashboardYear = $("#dashboardYear");

if (dashboardYear) {
  dashboardYear.addEventListener("change", updateDashboard);
}

/* =========================================
   16. EXPORTATION CSV
========================================= */

const exportCsvButton = $("#exportCsv");

if (exportCsvButton) {
  exportCsvButton.addEventListener("click", () => {
    const rows = [
      ["Mois", "Année", "Visiteurs malgaches", "Visiteurs étrangers", "Total"]
    ];

    [2025, 2026].forEach((year) => {
      dashboardData[year].forEach((item, index) => {
        rows.push([
          months[index],
          year,
          item.malagasy,
          item.foreign,
          item.malagasy + item.foreign
        ]);
      });
    });

    const csvContent = rows
      .map((row) => row.join(";"))
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "statistiques-lokaro.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  });
}

/* =========================================
   17. INITIALISATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  updateDashboard();

  console.log("LOKARO BEACH : JavaScript chargé avec succès.");
});



// ==============================
// LIGHTBOX GALERIE LOKARO
// ==============================

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const closeLightbox = document.getElementById("lightboxClose");
const prevImage = document.getElementById("lightboxPrev");
const nextImage = document.getElementById("lightboxNext");

let currentImageIndex = 0;

function showImage(index) {
    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    const caption = selectedImage
        .closest("figure")
        .querySelector("figcaption");

    lightboxCaption.textContent = caption
        ? caption.textContent
        : selectedImage.alt;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

// Mikitika sary
galleryImages.forEach((img, index) => {
    img.addEventListener("click", () => {
        showImage(index);
    });
});

// Sary manaraka
nextImage.addEventListener("click", () => {
    showImage(currentImageIndex + 1);
});

// Sary teo aloha
prevImage.addEventListener("click", () => {
    showImage(currentImageIndex - 1);
});

// Manidy
function hideLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

closeLightbox.addEventListener("click", hideLightbox);

// Mikitika ny fond mainty
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        hideLightbox();
    }
});

// Clavier
document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") hideLightbox();
    if (event.key === "ArrowRight") showImage(currentImageIndex + 1);
    if (event.key === "ArrowLeft") showImage(currentImageIndex - 1);
});
