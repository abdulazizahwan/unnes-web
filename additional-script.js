(function () {
    "use strict";

    /* =========================================================
       SELECT2
       ========================================================= */

    if (
        typeof jQuery !== "undefined" &&
        typeof jQuery.fn.select2 !== "undefined"
    ) {
        jQuery(document).ready(function ($) {

            $(".unnes-select2").each(function () {
                var $select = $(this);

                if ($select.hasClass("select2-hidden-accessible")) {
                    return;
                }

                $select.select2({
                    allowClear: true,
                    width: "100%",
                    placeholder: $select.data("placeholder")
                });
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


    /* =========================================================
       FLOATING WIDGETS
       ========================================================= */

    function initializeUnnesFloatingWidgets() {

        /* =====================================================
           HELPDESK PROMPT
           ===================================================== */

        var helpdeskPrompt = document.getElementById(
            "unnes-helpdesk-prompt"
        );

        var helpdeskClose = document.getElementById(
            "unnes-helpdesk-prompt-close"
        );

        if (
            helpdeskPrompt &&
            helpdeskPrompt.dataset.unnesInitialized !== "true"
        ) {
            helpdeskPrompt.dataset.unnesInitialized = "true";

            window.setTimeout(function () {
                helpdeskPrompt.classList.add("is-visible");
            }, 1200);

            if (helpdeskClose) {
                helpdeskClose.addEventListener(
                    "click",
                    function (event) {
                        event.preventDefault();
                        event.stopPropagation();

                        helpdeskPrompt.classList.remove(
                            "is-visible"
                        );
                    }
                );
            }
        }


        /* =====================================================
           WHATSAPP ADMISSION PROMPT
           ===================================================== */

        var whatsappPrompt = document.getElementById(
            "unnes-whatsapp-prompt"
        );

        var whatsappClose = document.getElementById(
            "unnes-whatsapp-prompt-close"
        );

        if (
            whatsappPrompt &&
            whatsappPrompt.dataset.unnesInitialized !== "true"
        ) {
            whatsappPrompt.dataset.unnesInitialized = "true";

            window.setTimeout(function () {
                whatsappPrompt.classList.add("is-visible");
            }, 1800);

            if (whatsappClose) {
                whatsappClose.addEventListener(
                    "click",
                    function (event) {
                        event.preventDefault();
                        event.stopPropagation();

                        whatsappPrompt.classList.remove(
                            "is-visible"
                        );
                    }
                );
            }
        }
    }


    /* =========================================================
       INITIALIZATION
       ========================================================= */

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeUnnesFloatingWidgets,
            {
                once: true
            }
        );
    } else {
        initializeUnnesFloatingWidgets();
    }

})();