
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // MENU MOBILE
    // =========================
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });

        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
            });
        });
    }

    // =========================
    // DASHBOARD LOCAL LOKARO
    // =========================
    const months = [
        "Janvier", "Février", "Mars", "Avril",
        "Mai", "Juin", "Juillet", "Août",
        "Septembre", "Octobre", "Novembre", "Décembre"
    ];

    let visitorData = JSON.parse(
        localStorage.getItem("lokaroVisitors")
    ) || {
        2025: Array.from({ length: 12 }, () => ({
            malagasy: 0,
            foreign: 0
        })),
        2026: Array.from({ length: 12 }, () => ({
            malagasy: 0,
            foreign: 0
        }))
    };

    const visitorForm = document.getElementById("visitorForm");

    function getTotal(year) {
        return visitorData[year].reduce((sum, month) => {
            return sum +
                Number(month.malagasy || 0) +
                Number(month.foreign || 0);
        }, 0);
    }

    function renderDashboard() {

        const total2025 = getTotal("2025");
        const total2026 = getTotal("2026");

        const setText = (id, value) => {
            const element = document.getElementById(id);
            if (element) element.textContent = value;
        };

        setText("total2025", total2025.toLocaleString("fr-FR"));
        setText("total2026", total2026.toLocaleString("fr-FR"));

        setText(
            "totalGeneral",
            (total2025 + total2026).toLocaleString("fr-FR")
        );

        const evolution = document.getElementById("evolution");

        if (evolution) {
            if (total2025 === 0) {
                evolution.textContent = "N/A";
            } else {
                const percentage =
                    ((total2026 - total2025) / total2025) * 100;

                evolution.textContent =
                    (percentage > 0 ? "+" : "") +
                    percentage.toFixed(1) + " %";
            }
        }

        // FILTRE PAR ANNEE
        const selectedYear =
            document.getElementById("dashboardYear")?.value || "all";

        let malagasy = 0;
        let foreign = 0;

        ["2025", "2026"].forEach(year => {

            if (selectedYear !== "all" && selectedYear !== year) {
                return;
            }

            visitorData[year].forEach(item => {
                malagasy += Number(item.malagasy || 0);
                foreign += Number(item.foreign || 0);
            });
        });

        setText("totalMalagasy", malagasy.toLocaleString("fr-FR"));
        setText("totalForeign", foreign.toLocaleString("fr-FR"));

        const originTotal = malagasy + foreign;

        const originBar =
            document.getElementById("originMalagasyBar");

        if (originBar) {
            originBar.style.width =
                originTotal
                    ? (malagasy / originTotal * 100) + "%"
                    : "0%";
        }

        setText(
            "originMalagasyPercent",
            originTotal
                ? (malagasy / originTotal * 100).toFixed(1) + "%"
                : "0%"
        );

        // GRAPHIQUE MENSUEL LOKARO
        const monthlyTotals = months.map((month, index) => ({
            month,
            a: visitorData[2025][index].malagasy +
               visitorData[2025][index].foreign,

            b: visitorData[2026][index].malagasy +
               visitorData[2026][index].foreign
        }));

        const visibleValues = monthlyTotals.flatMap(item => {

            if (selectedYear === "2025") return [item.a];
            if (selectedYear === "2026") return [item.b];

            return [item.a, item.b];
        });

        const maxValue = Math.max(1, ...visibleValues);

        const chart = document.getElementById("monthlyChart");

        if (chart) {
            chart.innerHTML = monthlyTotals.map(item => `
                <div class="month-row">

                    <span class="month-name">
                        ${item.month}
                    </span>

                    <div class="month-bars">

                        ${selectedYear !== "2026" ? `
                            <div class="bar-track">
                                <div class="bar bar-2025"
                                    style="width:${item.a / maxValue * 100}%">
                                </div>
                            </div>
                        ` : ""}

                        ${selectedYear !== "2025" ? `
                            <div class="bar-track">
                                <div class="bar bar-2026"
                                    style="width:${item.b / maxValue * 100}%">
                                </div>
                            </div>
                        ` : ""}

                        <div class="bar-values">
                            <span>2025 : ${item.a.toLocaleString("fr-FR")}</span>
                            <span>2026 : ${item.b.toLocaleString("fr-FR")}</span>
                        </div>

                    </div>
                </div>
            `).join("");
        }

        // TABLEAU DES VISITEURS
        const tbody =
            document.getElementById("visitorTableBody");

        if (tbody) {
            tbody.innerHTML = monthlyTotals.map(item => `
                <tr>
                    <td>${item.month}</td>
                    <td>${item.a.toLocaleString("fr-FR")}</td>
                    <td>${item.b.toLocaleString("fr-FR")}</td>
                    <td>
                        ${(item.b - item.a > 0 ? "+" : "")}
                        ${(item.b - item.a).toLocaleString("fr-FR")}
                    </td>
                </tr>
            `).join("");
        }
    }

    // FORMULAIRE D'AJOUT DES VISITEURS
    if (visitorForm) {

        visitorForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const month = Number(
                document.getElementById("visitorMonth")?.value
            );

            const year =
                document.getElementById("visitorYear")?.value;

            const malagasy = Number(
                document.getElementById("malagasyVisitors")?.value
            );

            const foreign = Number(
                document.getElementById("foreignVisitors")?.value
            );

            if (
                !["2025", "2026"].includes(year) ||
                !Number.isInteger(month) ||
                month < 0 ||
                month > 11 ||
                !Number.isInteger(malagasy) ||
                malagasy < 0 ||
                !Number.isInteger(foreign) ||
                foreign < 0
            ) {
                alert("Ampidiro ny antontanisa marina azafady.");
                return;
            }

            visitorData[year][month] = {
                malagasy,
                foreign
            };

            localStorage.setItem(
                "lokaroVisitors",
                JSON.stringify(visitorData)
            );

            renderDashboard();

            const message =
                document.getElementById("dashboardMessage");

            if (message) {
                message.textContent =
                    "Voatahiry soa aman-tsara ny antontanisa.";
            }

            visitorForm.reset();
        });
    }

    document.getElementById("dashboardYear")
        ?.addEventListener("change", renderDashboard);

    renderDashboard();


    // =========================
    // STATISTIQUES NATIONALES MADAGASCAR
    // Tsy antontanisa manokana momba an'i Lokaro.
    // 2026: Janvier - Juin ihany.
    // =========================

    const national2025 = [
        30263, 17722, 15582, 32483,
        29664, 25043, 35835, 30341,
        31207, 26367, 24927, 31475
    ];

    const national2026 = [
        30469, 22877, 17844,
        27925, 27911, 24506,
        null, null, null, null, null, null
    ];

    const nationalTotal2025 =
        national2025.reduce((sum, value) => sum + value, 0);

    const nationalTotal2026 =
        national2026.reduce((sum, value) => sum + (value || 0), 0);

    const nationalPeak = Math.max(...national2025);

    const nationalPeakIndex =
        national2025.indexOf(nationalPeak);

    const setNationalText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setNationalText(
        "nationalTotal2025",
        nationalTotal2025.toLocaleString("fr-FR")
    );

    setNationalText(
        "nationalTotal2026",
        nationalTotal2026.toLocaleString("fr-FR")
    );

    setNationalText(
        "nationalPeakMonth",
        `${months[nationalPeakIndex]} : ${nationalPeak.toLocaleString("fr-FR")}`
    );

    // GRAPHIQUE NATIONAL
    const nationalChart =
        document.getElementById("nationalMonthlyChart");

    if (nationalChart) {

        const nationalMax = Math.max(
            ...national2025,
            ...national2026.filter(v => v !== null)
        );

        nationalChart.innerHTML = months.map((month, index) => {

            const value2025 = national2025[index];
            const value2026 = national2026[index];

            return `
                <div class="month-row national-month-row">

                    <span class="month-name">
                        ${month}
                    </span>

                    <div class="month-bars">

                        <div class="bar-track">
                            <div class="bar bar-2025"
                                style="width:${value2025 / nationalMax * 100}%">
                            </div>
                        </div>

                        <div class="bar-track">

                            ${value2026 === null
                                ? `<span class="national-no-data">Tsy mbola misy angona</span>`
                                : `<div class="bar bar-2026"
                                    style="width:${value2026 / nationalMax * 100}%">
                                   </div>`
                            }

                        </div>

                        <div class="bar-values">
                            <span>
                                2025 : ${value2025.toLocaleString("fr-FR")}
                            </span>

                            <span>
                                2026 : ${
                                    value2026 === null
                                        ? "—"
                                        : value2026.toLocaleString("fr-FR")
                                }
                            </span>
                        </div>

                    </div>
                </div>
            `;
        }).join("");
    }


    // =========================
    // TRADUCTIONS
    // =========================

    const translations = {

        fr: {
            home: "Accueil",
            discover: "Découvrir",
            activities: "Activités",
            gallery: "Galerie",
            contact: "Contact",
            book: "Réserver",
            subtitle: "UNE DESTINATION EXCEPTIONNELLE À MADAGASCAR",
            heroTitle: "Découvrez la beauté préservée de Lokaro",
            heroDescription: "Entre mer turquoise, nature sauvage et traditions locales, vivez une expérience inoubliable au cœur de Lokaro.",
            explore: "Explorer Lokaro",
            bookNow: "Réserver maintenant",
            welcome: "BIENVENUE À LOKARO",
            discoverTitle: "Un paradis naturel à découvrir",
            discoverText: "Découvrez un lieu unique où la beauté naturelle rencontre l'authenticité de la communauté locale.",
            activitiesTitle: "Nos activités",
            excursion: "Excursion",
            excursionText: "Explorez les paysages magnifiques de Lokaro.",
            camping: "Camping",
            campingText: "Profitez d'une expérience au cœur de la nature.",
            pirogue: "Pirogue et guide",
            pirogueText: "Découvrez les environs avec un guide local.",
            galleryTitle: "La beauté de Lokaro",
            reservationTitle: "Préparez votre visite",
            reservationText: "Contactez-nous pour organiser votre expérience à Lokaro.",
            contactUs: "Nous contacter",
            contactTitle: "Contactez-nous",
            footerText: "Un projet en collaboration avec la communauté locale."
        },

        en: {
            home: "Home",
            discover: "Discover",
            activities: "Activities",
            gallery: "Gallery",
            contact: "Contact",
            book: "Book now",
            subtitle: "AN EXCEPTIONAL DESTINATION IN MADAGASCAR",
            heroTitle: "Discover the preserved beauty of Lokaro",
            heroDescription: "Between turquoise waters, wild nature and local traditions, enjoy an unforgettable experience in Lokaro.",
            explore: "Explore Lokaro",
            bookNow: "Book now",
            welcome: "WELCOME TO LOKARO",
            discoverTitle: "A natural paradise to discover",
            discoverText: "Discover a unique place where natural beauty meets the authenticity of the local community.",
            activitiesTitle: "Our activities",
            excursion: "Excursion",
            excursionText: "Explore the beautiful landscapes of Lokaro.",
            camping: "Camping",
            campingText: "Enjoy an experience in the heart of nature.",
            pirogue: "Canoe and guide",
            pirogueText: "Discover the surroundings with a local guide.",
            galleryTitle: "The beauty of Lokaro",
            reservationTitle: "Plan your visit",
            reservationText: "Contact us to organize your Lokaro experience.",
            contactUs: "Contact us",
            contactTitle: "Get in touch",
            footerText: "A project in collaboration with the local community."
        },

        mg: {
            home: "Fandraisana",
            discover: "Fantaro i Lokaro",
            activities: "Hetsika",
            gallery: "Galerie",
            contact: "Fifandraisana",
            book: "Famandrihana",
            subtitle: "TOERANA MANOKANA ETO MADAGASIKARA",
            heroTitle: "Fantaro ny hakanton'i Lokaro",
            heroDescription: "Eo anelanelan'ny ranomasina manga, ny zavaboary ary ny kolontsaina, miaina traikefa tsy hay hadinoina eto Lokaro.",
            explore: "Tsidiho i Lokaro",
            bookNow: "Mamandrika izao",
            welcome: "TONGASOA ETO LOKARO",
            discoverTitle: "Paradisa voajanahary miavaka",
            discoverText: "Toerana iray mampifandray ny hakanton'ny natiora sy ny fiainan'ny mponina.",
            activitiesTitle: "Ireo hetsika",
            excursion: "Fitsangatsanganana",
            excursionText: "Tsidiho ireo toerana mahafinaritra eto Lokaro.",
            camping: "Camping",
            campingText: "Ankafizo ny fiainana eo anivon'ny natiora.",
            pirogue: "Lakana sy mpitari-dalana",
            pirogueText: "Fantaro ny manodidina miaraka amin'ny mpitari-dalana.",
            galleryTitle: "Ny hakanton'i Lokaro",
            reservationTitle: "Omano ny fitsidihanao",
            reservationText: "Mifandraisa aminay handaminana ny fitsidihanao an'i Lokaro.",
            contactUs: "Mifandraisa aminay",
            contactTitle: "Fifandraisana",
            footerText: "Tetikasa iarahana amin'ny vondrom-piarahamonina eo an-toerana."
        }
    };

    // FONCTION DE TRADUCTION
    function changeLanguage(lang) {

        const selectedLanguage = translations[lang];

        if (!selectedLanguage) {
            console.error("Langue introuvable :", lang);
            return;
        }

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.getAttribute("data-i18n");

            if (selectedLanguage[key] !== undefined) {

                if (key === "heroTitle") {
                    element.innerHTML = selectedLanguage[key]
                        .replace("Lokaro", "<span>Lokaro</span>");
                } else {
                    element.textContent = selectedLanguage[key];
                }
            }
        });
    }

    const languageSelect = document.getElementById("language");

    if (languageSelect) {
        languageSelect.addEventListener("change", function () {
            changeLanguage(this.value);
        });

        changeLanguage(languageSelect.value || "fr");
    }

});
