(function () {
    "use strict";

    // Initialize Select2 and navigate to the selected URL.

    function initializeSelect2() {
        if (typeof jQuery === "undefined") return;

        jQuery(function ($) {
            if (typeof $.fn.select2 !== "function") return;

            $(".unnes-select2").each(function () {
                var $select = $(this);

                if (!$select.hasClass("select2-hidden-accessible")) {
                    $select.select2({
                        allowClear: true,
                        width: "100%",
                        placeholder: $select.data("placeholder")
                    });
                }
            });

            $(".unnes-select2")
                .off("change.unnesSelect2")
                .on("change.unnesSelect2", function () {
                    var selectedValue = $(this).val();

                    if (selectedValue) {
                        window.location.href = selectedValue;
                    }
                });
        });
    }


    // Use the page language for widget text, including Polylang pages.

    var isIndonesian = /^id(?:[-_]|$)/i.test(
        document.documentElement.lang || "en"
    );

    var language = isIndonesian ? "id" : "en";

    var closeTitle = isIndonesian ? "Tutup" : "Close";


    // Create a DOM element with optional attributes and text.

    function createElement(tag, attributes, content) {
        var element = document.createElement(tag);

        Object.keys(attributes || {}).forEach(function (key) {
            element.setAttribute(key, attributes[key]);
        });

        if (content !== undefined) {
            element.textContent = content;
        }

        return element;
    }


    // Agnes avatar for the Helpdesk button.

    function createAgnesAvatar() {
        var avatar = createElement("span", {
            class: "unnes-helpdesk-avatar"
        });

        avatar.appendChild(
            createElement("img", {
                src: "https://unnes.ac.id/wp-content/uploads/2026/07/agnes-character-1785380155.avif",
                alt: "",
                "aria-hidden": "true",
                decoding: "async"
            })
        );

        return avatar;
    }


    // SVG icon for the WhatsApp button.

    function createWhatsappIcon() {
        var ns = "http://www.w3.org/2000/svg";

        var svg = document.createElementNS(ns, "svg");
        var path = document.createElementNS(ns, "path");

        svg.setAttribute("viewBox", "0 0 32 32");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");

        path.setAttribute("fill", "currentColor");

        path.setAttribute(
            "d",
            "M16.01 3C8.83 3 3 8.7 3 15.72c0 2.48.74 4.9 2.14 6.96L3.7 27.85l5.38-1.4a13.2 13.2 0 0 0 6.92 1.93h.01C23.18 28.38 29 22.68 29 15.66 29 8.65 23.18 3 16.01 3Zm0 23.23h-.01a11.04 11.04 0 0 1-5.63-1.52l-.4-.24-3.19.83.85-3.04-.26-.4a10.54 10.54 0 0 1-1.73-5.8C5.64 10.09 10.3 5.25 16 5.25c5.7 0 10.35 4.84 10.35 10.8 0 5.96-4.65 10.18-10.34 10.18Zm5.67-7.64c-.31-.15-1.85-.9-2.14-1-.29-.1-.5-.15-.71.15-.21.3-.82 1-.99 1.2-.18.2-.36.23-.67.08-.31-.15-1.3-.47-2.48-1.5a9.25 9.25 0 0 1-1.72-2.08c-.18-.3-.02-.46.14-.61.14-.14.31-.36.47-.54.15-.18.2-.3.31-.51.1-.2.05-.38-.03-.54-.08-.15-.7-1.67-.97-2.29-.25-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.38-.29.3-1.1 1.06-1.1 2.58 0 1.52 1.13 2.99 1.29 3.2.15.2 2.22 3.33 5.38 4.67.75.32 1.34.51 1.8.66.76.23 1.44.2 1.99.12.61-.09 1.85-.74 2.11-1.45.26-.71.26-1.32.18-1.45-.08-.12-.29-.2-.6-.35Z"
        );

        svg.appendChild(path);

        return svg;
    }


    // Create and initialize a floating widget from its configuration.

    function initializeWidget(config) {

        var prefix = "unnes-" + config.name;

        var prompt = document.getElementById(
            prefix + "-prompt"
        );

        var fab = document.getElementById(
            prefix + "-fab"
        );


        if (!prompt) {

            prompt = createElement("div", {
                id: prefix + "-prompt",
                role: "group",
                lang: language,
                "aria-label": config.groupLabel
            });


            prompt.appendChild(
                createElement("span", {
                    class: prefix + "-status",
                    "aria-hidden": "true"
                })
            );


            prompt.appendChild(
                createElement(
                    "a",
                    {
                        class: prefix + "-prompt-link",
                        href: config.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "aria-label":
                            config.text + " — " + config.label
                    },
                    config.text
                )
            );


            prompt.appendChild(
                createElement(
                    "button",
                    {
                        type: "button",
                        id: prefix + "-prompt-close",
                        "aria-label": config.closeLabel,
                        title: closeTitle
                    },
                    "×"
                )
            );


            document.body.appendChild(prompt);
        }


        if (!fab) {

            fab = createElement("a", {
                id: prefix + "-fab",
                href: config.url,
                target: "_blank",
                rel: "noopener noreferrer",
                lang: language,
                "aria-label": config.label,
                title: config.title
            });

            fab.appendChild(config.icon());

            document.body.appendChild(fab);
        }


        // Avoid duplicate timers and event listeners on repeated initialization.

        if (prompt.dataset.unnesInitialized === "true") {
            return;
        }

        prompt.dataset.unnesInitialized = "true";


        var close = document.getElementById(
            prefix + "-prompt-close"
        );

        prompt.inert = true;

        var timer = window.setTimeout(function () {

            prompt.inert = false;

            prompt.classList.add("is-visible");

        }, config.delay);


        if (close) {

            close.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    event.stopPropagation();

                    window.clearTimeout(timer);

                    prompt.classList.remove("is-visible");

                    if (prompt.contains(document.activeElement)) {
                        fab.focus({
                            preventScroll: true
                        });
                    }

                    prompt.inert = true;

                }
            );
        }
    }


    // Initialize both widgets and Select2.

    function initializeUnnesScripts() {


        // Helpdesk widget.

        initializeWidget({

            name: "helpdesk",

            url: "https://helpdesk.unnes.ac.id/",

            text: isIndonesian
                ? "Ada yang bisa kami bantu?"
                : "Can we help you?",

            groupLabel: isIndonesian
                ? "Bantuan UNNES Helpdesk"
                : "UNNES Helpdesk assistance",

            label: isIndonesian
                ? "Buka UNNES Helpdesk"
                : "Open UNNES Helpdesk",

            title: "UNNES Helpdesk",

            closeLabel: isIndonesian
                ? "Tutup pesan Helpdesk"
                : "Close Helpdesk message",

            delay: 1200,

            icon: createAgnesAvatar

        });


        // Admission WhatsApp widget.

        initializeWidget({

            name: "whatsapp",

            url: "https://wa.me/628131379387",

            text: isIndonesian
                ? "Butuh bantuan pendaftaran?"
                : "Need admission help?",

            groupLabel: isIndonesian
                ? "Bantuan Admisi UNNES"
                : "UNNES Admission assistance",

            label: isIndonesian
                ? "Chat dengan Admisi UNNES melalui WhatsApp"
                : "Chat with UNNES Admission via WhatsApp",

            title: isIndonesian
                ? "WhatsApp Admisi UNNES"
                : "UNNES Admission WhatsApp",

            closeLabel: isIndonesian
                ? "Tutup pesan WhatsApp Admisi"
                : "Close Admission WhatsApp message",

            delay: 1800,

            icon: createWhatsappIcon

        });


        initializeSelect2();
    }


    // Run after the DOM is ready.

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeUnnesScripts,
            {
                once: true
            }
        );

    } else {

        initializeUnnesScripts();

    }

})();
