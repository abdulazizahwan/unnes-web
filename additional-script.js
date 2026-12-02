jQuery(document).ready(function ($) {        // Initialize Select2 on `.unnes-select2` elements; use `data-placeholder` and allow clearing
    $('.unnes-select2').select2({
        allowClear: true,
        width: '100%',
        placeholder: $(this).data('placeholder'),
    });

    // Navigate to the selected option's URL when selection changes
    $('.unnes-select2').on('change', function () {
        var selectedValue = $(this).val();
        if (selectedValue) {
            window.location.href = selectedValue;
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    var helpdeskPrompt = document.getElementById(
        "unnes-helpdesk-prompt"
    );

    var helpdeskClose = document.getElementById(
        "unnes-helpdesk-prompt-close"
    );

    var whatsappPrompt = document.getElementById(
        "unnes-whatsapp-prompt"
    );

    var whatsappClose = document.getElementById(
        "unnes-whatsapp-prompt-close"
    );


    /* Helpdesk prompt */
    if (helpdeskPrompt && helpdeskClose) {
        window.setTimeout(function () {
            helpdeskPrompt.classList.add("is-visible");
        }, 1200);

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


    /* WhatsApp prompt */
    if (whatsappPrompt && whatsappClose) {
        window.setTimeout(function () {
            whatsappPrompt.classList.add("is-visible");
        }, 1800);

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
});