// Reviews carousel. The track scrolls horizontally with CSS scroll-snap,
// so it also works with a swipe or a trackpad; the buttons scroll it by one card.
define(function () {
    var carousel = document.querySelector(".reviews__carousel");

    if (!carousel) {
        return;
    }

    var track = carousel.querySelector(".reviews__track");
    var prev = carousel.querySelector(".reviews__control--prev");
    var next = carousel.querySelector(".reviews__control--next");
    var AUTOPLAY_MS = 5000;
    var timer = null;

    // Card width + gap between cards = one step
    function step() {
        var card = track.querySelector(".review-card");
        var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return card.offsetWidth + gap;
    }

    function atEnd() {
        return track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    }

    function atStart() {
        return track.scrollLeft <= 2;
    }

    function goNext() {
        // After the last card go back to the first one
        track.scrollBy({ left: atEnd() ? -track.scrollWidth : step(), behavior: "smooth" });
    }

    function goPrev() {
        track.scrollBy({ left: atStart() ? track.scrollWidth : -step(), behavior: "smooth" });
    }

    next.addEventListener("click", goNext);
    prev.addEventListener("click", goPrev);

    // Arrow keys when the track has focus
    track.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            goNext();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            goPrev();
        }
    });

    // Autoplay, paused while the user is reading (hover or focus inside)
    function start() {
        stop();
        timer = setInterval(goNext, AUTOPLAY_MS);
    }

    function stop() {
        clearInterval(timer);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        carousel.addEventListener("mouseenter", stop);
        carousel.addEventListener("mouseleave", start);
        carousel.addEventListener("focusin", stop);
        carousel.addEventListener("focusout", start);
        start();
    }
});
