document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-carousel-track]");
  const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
  const previousButton = carousel.querySelector("[data-carousel-previous]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  const status = carousel.querySelector("[data-carousel-status]");

  if (!track || !previousButton || !nextButton || !status || slides.length < 2) {
    return;
  }

  const visibleIndex = () => {
    return slides.reduce((closestIndex, slide, index) => {
      const closestDistance = Math.abs(slides[closestIndex].offsetLeft - track.scrollLeft);
      const distance = Math.abs(slide.offsetLeft - track.scrollLeft);
      return distance < closestDistance ? index : closestIndex;
    }, 0);
  };

  let activeIndex = 0;

  const updateControls = () => {
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === slides.length - 1;
    status.textContent = `${activeIndex + 1} sur ${slides.length}`;
  };

  const showSlide = (index) => {
    activeIndex = Math.max(0, Math.min(index, slides.length - 1));
    updateControls();
    track.scrollTo({
      left: slides[activeIndex].offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  };

  let scrollTimeout;
  track.addEventListener("scroll", () => {
    window.clearTimeout(scrollTimeout);
    scrollTimeout = window.setTimeout(() => {
      activeIndex = visibleIndex();
      updateControls();
    }, 120);
  }, { passive: true });
  previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => showSlide(activeIndex + 1));

  previousButton.hidden = false;
  nextButton.hidden = false;
  carousel.classList.add("is-ready");
  updateControls();
});
