document.querySelectorAll('.reviews-carousel').forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll('blockquote'));
  const previousButton = carousel.querySelector('.review-previous');
  const nextButton = carousel.querySelector('.review-next');

  if (slides.length === 0) {
    return;
  }

  if (!previousButton || !nextButton) {
    throw new Error('Review carousel controls are missing.');
  }

  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== activeIndex;
    });
  };

  previousButton.addEventListener('click', () => showSlide(activeIndex - 1));
  nextButton.addEventListener('click', () => showSlide(activeIndex + 1));

  showSlide(activeIndex);
  carousel.classList.add('is-enhanced');
});
