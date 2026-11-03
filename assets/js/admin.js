import flatpickr from "flatpickr";
import { Spanish } from "flatpickr/dist/l10n/es.js";

$(document).ready(function () {
    $("[type=datetime-local]").flatpickr({
        enableTime: true,
        time_24hr: true,
        locale: Spanish,
    });

    $(".nullable-control input[type=checkbox]").each(function () {
        const checkbox = this;
        const group = checkbox.closest(".form-group");

        const update = () => {
            group.querySelectorAll("input.flatpickr-input").forEach((input) => {
                input.disabled = checkbox.checked;
                const widget = input.closest(".datetime-widget");
                if (widget) {
                    widget.style.display = checkbox.checked ? "none" : "block";
                }
            });
        };

        update();
        checkbox.addEventListener("change", update);
    });
});

require("../css/admin.css");
require("flatpickr/dist/flatpickr.css");
