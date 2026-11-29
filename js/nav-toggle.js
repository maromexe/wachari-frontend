// Burger menu for small screens: the button shows and hides the nav list.
// The list itself is hidden by the media query in style.css, here we only switch the class.
define(function () {
    var nav = document.querySelector(".main-nav");
    var toggle = document.querySelector(".main-nav__toggle");

    if (!nav || !toggle) {
        return;
    }

    var icon = toggle.querySelector(".main-nav__toggle-icon");

    function setOpen(isOpen) {
        nav.classList.toggle("main-nav--open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        // ☰ when closed, ✕ when open
        icon.innerHTML = isOpen ? "&#10005;" : "&#9776;";
    }

    toggle.addEventListener("click", function () {
        setOpen(!nav.classList.contains("main-nav--open"));
    });

    // Close after a link is chosen (important for #catalog links on the same page)
    nav.addEventListener("click", function (event) {
        if (event.target.closest(".main-nav__list a")) {
            setOpen(false);
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("main-nav--open")) {
            setOpen(false);
            toggle.focus();
        }
    });
});
