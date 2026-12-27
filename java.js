/* =========================================================
   ALQIMA CONSULTING
   GLOBAL JAVASCRIPT
   One JavaScript file for all website pages
========================================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       1. MOBILE NAVIGATION
    ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("show");

            const expanded =
                navMenu.classList.contains("show");

            menuToggle.setAttribute(
                "aria-expanded",
                expanded
            );

        });


        // Close menu after clicking a link
        const navLinks =
            navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("show");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    /* =====================================================
       2. FAQ ACCORDION
    ===================================================== */

    const faqQuestions =
        document.querySelectorAll(".faq-question");


    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const currentItem =
                question.closest(".faq-item");

            if (!currentItem) return;


            const currentAnswer =
                currentItem.querySelector(".faq-answer");


            const currentIcon =
                question.querySelector("span");


            const isOpen =
                currentItem.classList.contains("active");


            // Close all FAQ items
            document
                .querySelectorAll(".faq-item")
                .forEach(function (item) {

                    item.classList.remove("active");


                    const answer =
                        item.querySelector(".faq-answer");


                    const icon =
                        item.querySelector(
                            ".faq-question span"
                        );


                    if (answer) {
                        answer.style.maxHeight = null;
                    }


                    if (icon) {
                        icon.textContent = "+";
                    }

                });


            // Open selected FAQ
            if (!isOpen) {

                currentItem.classList.add("active");


                if (currentAnswer) {

                    currentAnswer.style.maxHeight =
                        currentAnswer.scrollHeight + "px";

                }


                if (currentIcon) {

                    currentIcon.textContent = "−";

                }

            }

        });

    });


    /* =====================================================
       3. CONTACT FORM VALIDATION
    ===================================================== */

    const contactForm =
        document.getElementById("contactForm");


    const successMessage =
        document.getElementById("successMessage");


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {


                const name =
                    document.getElementById("name");


                const email =
                    document.getElementById("email");


                const phone =
                    document.getElementById("phone");


                const message =
                    document.getElementById("message");


                let valid = true;


                // Clear old errors
                contactForm
                    .querySelectorAll(".error-message")
                    .forEach(function (error) {

                        error.textContent = "";

                    });


                /* -----------------------------
                   NAME
                ----------------------------- */

                if (
                    name &&
                    name.value.trim().length < 2
                ) {

                    showError(
                        name,
                        "Please enter your full name."
                    );

                    valid = false;

                }


                /* -----------------------------
                   EMAIL
                ----------------------------- */

                if (
                    email &&
                    !isValidEmail(
                        email.value.trim()
                    )
                ) {

                    showError(
                        email,
                        "Please enter a valid email address."
                    );

                    valid = false;

                }


                /* -----------------------------
                   PHONE
                   Optional
                ----------------------------- */

                if (
                    phone &&
                    phone.value.trim() !== "" &&
                    phone.value.trim().length < 7
                ) {

                    showError(
                        phone,
                        "Please enter a valid phone number."
                    );

                    valid = false;

                }


                /* -----------------------------
                   MESSAGE
                ----------------------------- */

                if (
                    message &&
                    message.value.trim().length < 10
                ) {

                    showError(
                        message,
                        "Please enter at least 10 characters."
                    );

                    valid = false;

                }


                /* -----------------------------
                   STOP IF INVALID
                ----------------------------- */

                if (!valid) {

                    event.preventDefault();

                    return;

                }


                /*
                   IMPORTANT:

                   Do NOT use event.preventDefault()
                   here when the form is valid.

                   This allows Netlify to receive
                   the form submission.
                */


                const submitButton =
                    contactForm.querySelector(
                        'button[type="submit"]'
                    );


                if (submitButton) {

                    submitButton.disabled = true;

                    submitButton.innerHTML =
                        "Sending...";

                }

            }
        );

    }


    /* =====================================================
       4. NETLIFY SUCCESS MESSAGE
    ===================================================== */

    if (successMessage) {

        const urlParams =
            new URLSearchParams(
                window.location.search
            );


        if (
            urlParams.get("success") === "true"
        ) {

            successMessage.style.display =
                "block";


            successMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    }


    /* =====================================================
       5. SMOOTH SCROLL
    ===================================================== */

    const internalLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    internalLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {


                const targetId =
                    link.getAttribute("href");


                if (
                    !targetId ||
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(targetId);


                if (!target) {

                    return;

                }


                event.preventDefault();


                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }
        );

    });


    /* =====================================================
       6. ACTIVE NAVIGATION LINK
    ===================================================== */

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();


    const pageLinks =
        document.querySelectorAll(
            ".nav-menu a"
        );


    pageLinks.forEach(function (link) {

        const href =
            link.getAttribute("href");


        if (!href) {

            return;

        }


        const linkPage =
            href
                .split("/")
                .pop()
                .toLowerCase();


        if (
            linkPage === currentPage ||
            (
                currentPage === "" &&
                linkPage === "index.html"
            )
        ) {


            pageLinks.forEach(function (item) {

                item.classList.remove(
                    "active"
                );

            });


            link.classList.add("active");

        }

    });


    /* =====================================================
       7. BACK TO TOP BUTTON
    ===================================================== */

    const backToTop =
        document.querySelector(
            ".back-to-top"
        );


    if (backToTop) {


        window.addEventListener(
            "scroll",
            function () {


                if (
                    window.scrollY > 400
                ) {

                    backToTop.classList.add(
                        "show"
                    );

                } else {

                    backToTop.classList.remove(
                        "show"
                    );

                }

            }
        );


        backToTop.addEventListener(
            "click",
            function (event) {


                event.preventDefault();


                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }


    /* =====================================================
       8. SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".reveal"
        );


    if (
        revealElements.length > 0 &&
        "IntersectionObserver" in window
    ) {


        const observer =
            new IntersectionObserver(

                function (entries) {


                    entries.forEach(
                        function (entry) {


                            if (
                                entry.isIntersecting
                            ) {


                                entry.target.classList.add(
                                    "visible"
                                );


                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },

                {
                    threshold: 0.12
                }

            );


        revealElements.forEach(
            function (element) {

                observer.observe(element);

            }
        );

    }


    /* =====================================================
       9. HELPER - EMAIL VALIDATION
    ===================================================== */

    function isValidEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            email
        );

    }


    /* =====================================================
       10. HELPER - SHOW ERROR
    ===================================================== */

    function showError(input, message) {

        if (!input) {

            return;

        }


        const formGroup =
            input.closest(".form-group");


        if (!formGroup) {

            return;

        }


        const error =
            formGroup.querySelector(
                ".error-message"
            );


        if (error) {

            error.textContent =
                message;

        }


        input.focus();

    }

});

/* =========================================================
   8. WHATSAPP — floating button + per-service links
   ---------------------------------------------------------
   * Appears on every page (this file is loaded everywhere).
   * The pre-filled message always says WHICH service the
     visitor is interested in and FROM WHICH page they wrote.
       - service-N.html : the service of that page
       - contact.html   : the service currently chosen in the
                          "What can I help with?" dropdown
       - other pages    : general inquiry + page name
   * To change the number, edit WA_NUMBER only
     (international format, digits only, no + or spaces).
========================================================= */

(function () {

    "use strict";

    var WA_NUMBER = "249129130835";  // ALQIMA WhatsApp number

    var SERVICES = {
        1: "Institutional Capacity Audits & CHS Alignment",
        2: "Financial & Operational Capacity Development",
        3: "MEAL & Third-Party Monitoring (TPM)",
        4: "Strategic Localization & Crisis Adaptation"
    };

    var PAGE_NAMES = {
        "index.html":    "Home",
        "":              "Home",
        "about.html":    "About",
        "services.html": "Services",
        "portfolio.html": "Portfolio",
        "contact.html":  "Contact"
    };

    var ICON =
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>' +
        '</svg>';

    function clean(text) {
        return (text || "").replace(/\s+/g, " ").trim();
    }

    function currentFile() {
        return (window.location.pathname.split("/").pop() || "").toLowerCase();
    }

    function serviceNumber() {
        var m = currentFile().match(/^service-(\d+)\.html$/);
        return m ? parseInt(m[1], 10) : null;
    }

    function pageName() {
        var n = serviceNumber();
        if (n) { return "Service details"; }
        return PAGE_NAMES[currentFile()] || clean(document.title) || "Website";
    }

    // Which service is the visitor looking at / choosing right now?
    function currentService() {
        var n = serviceNumber();
        if (n && SERVICES[n]) { return SERVICES[n]; }

        var select = document.getElementById("service");     // contact page dropdown
        if (select && select.value) { return clean(select.value); }

        return "";
    }

    function buildLink(service, page) {
        var lines = ["Hello ALQIMA,"];

        if (service) {
            lines.push("I'm interested in your service: " + service + ".");
        } else {
            lines.push("I'd like to learn more about your consulting services.");
        }

        lines.push("");
        lines.push("(Sent from the \"" + page + "\" page)");

        if (/^https?:$/.test(window.location.protocol)) {
            lines.push(window.location.href.split("#")[0]);
        }

        return "https://wa.me/" + WA_NUMBER + "?text=" +
               encodeURIComponent(lines.join("\n"));
    }

    function makeLink(cls, newTab) {
        var a = document.createElement("a");
        a.className = cls;
        if (newTab) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
        }
        return a;
    }

    document.addEventListener("DOMContentLoaded", function () {

        /* ---------- Floating button ---------- */

        var float = makeLink("wa-float", true);
        var isServicePage = !!serviceNumber();
        var labelText = isServicePage
            ? "Ask about this service"
            : "Chat on WhatsApp";

        float.setAttribute("aria-label", labelText + " (opens WhatsApp)");
        float.innerHTML =
            '<span class="wa-float__btn">' + ICON + '</span>' +
            '<span class="wa-float__label">' + labelText + '</span>';

        function refreshFloat() {
            float.href = buildLink(currentService(), pageName());
        }

        refreshFloat();

        // Re-compute right before use (the contact dropdown may have changed)
        ["click", "mouseenter", "focus", "touchstart"].forEach(function (evt) {
            float.addEventListener(evt, refreshFloat, { passive: true });
        });

        var serviceSelect = document.getElementById("service");
        if (serviceSelect) {
            serviceSelect.addEventListener("change", refreshFloat);
        }

        document.body.appendChild(float);


        /* ---------- Per-service links on service cards ---------- */

        document.querySelectorAll(".service-card").forEach(function (card) {

            var title = card.querySelector("h3");
            var anchor = card.querySelector(".details-btn");

            if (!title || !anchor) { return; }

            var name = clean(title.textContent);
            var link = makeLink("wa-card-link", true);

            link.href = buildLink(name, pageName());
            link.setAttribute(
                "aria-label",
                "Ask about " + name + " on WhatsApp"
            );
            link.innerHTML = ICON + "<span>Ask on WhatsApp</span>";

            anchor.insertAdjacentElement("afterend", link);

        });


        /* ---------- Open the merged service targeted by the URL hash ---------- */

        function openHashDetails() {
            var id = decodeURIComponent((window.location.hash || "").slice(1));
            var el = id && document.getElementById(id);
            if (el && el.tagName === "DETAILS") {
                el.open = true;
                setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
            }
        }
        openHashDetails();
        window.addEventListener("hashchange", openHashDetails);


        /* ---------- Active link in the main navigation ---------- */

        var file = currentFile() || "index.html";
        var activeFile = serviceNumber() ? "services.html" : file;

        document.querySelectorAll("header nav a").forEach(function (a) {

            var target = (a.getAttribute("href") || "")
                .split("/").pop().toLowerCase();

            if (target === activeFile) {
                a.classList.add("active");
                a.setAttribute("aria-current", "page");
            }

        });

    });

})();
