const carousel = document.querySelector(".featured-carousel");

if (carousel) {
  const slides = [...carousel.querySelectorAll(".featured-slide")];
  const dots = [...carousel.querySelectorAll(".featured-dot")];
  const controls = carousel.querySelector(".featured-controls");
  const pauseButton = carousel.querySelector(".featured-pause");
  const pauseIcons = pauseButton.querySelectorAll(".featured-pause-icon");
  const slideRegion = carousel.querySelector(".featured-slides");
  let active = 0;
  let paused = false;
  let focused = false;
  let timer;

  function updatePlayback() {
    clearTimeout(timer);
    const rotating = !paused && !focused && !document.hidden;
    slideRegion.setAttribute("aria-live", rotating ? "off" : "polite");
    pauseButton.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    pauseIcons[0].hidden = paused;
    pauseIcons[1].hidden = !paused;

    if (rotating) {
      timer = setTimeout(() => showSlide(active + 1), 4000);
    }
  }

  function showSlide(index) {
    slides[active].hidden = true;
    dots[active].setAttribute("aria-current", "false");
    active = (index + slides.length) % slides.length;
    slides[active].hidden = false;
    dots[active].setAttribute("aria-current", "true");
    updatePlayback();
  }

  carousel.querySelector(".featured-previous").addEventListener("click", () => showSlide(active - 1));
  carousel.querySelector(".featured-next").addEventListener("click", () => showSlide(active + 1));
  pauseButton.addEventListener("click", () => {
    paused = !paused;
    updatePlayback();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  slideRegion.addEventListener("focusin", () => {
    focused = true;
    updatePlayback();
  });
  slideRegion.addEventListener("focusout", (event) => {
    focused = slideRegion.contains(event.relatedTarget);
    updatePlayback();
  });
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(active + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  document.addEventListener("visibilitychange", updatePlayback);
  controls.hidden = false;
  updatePlayback();
}
