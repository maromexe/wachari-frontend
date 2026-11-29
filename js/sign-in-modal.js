// Modal window with the sign-in form, built on the native <dialog> element.
// showModal() puts the dialog on top of the page, blocks the content behind it
// and closes it on Escape by itself.
define(function () {
    document.querySelectorAll("[data-open-dialog]").forEach(function (button) {
        var dialog = document.getElementById(button.dataset.openDialog);

        if (!dialog) {
            return;
        }

        button.addEventListener("click", function () {
            dialog.showModal();
        });
    });

    document.querySelectorAll("dialog.modal").forEach(function (dialog) {
        dialog.querySelectorAll("[data-close-dialog]").forEach(function (button) {
            button.addEventListener("click", function () {
                dialog.close();
            });
        });

        // A click on the dark backdrop lands on <dialog> itself, not on .modal__content
        dialog.addEventListener("click", function (event) {
            if (event.target === dialog) {
                dialog.close();
            }
        });
    });
});
