document.querySelectorAll('.reviews-carousel').forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll('blockquote'));
  const previousButton = carousel.querySelector('.previous');
  const nextButton = carousel.querySelector('.next');

  let activeIndex = 0;

  // Show slide function
  const showSlide = (index) => {
    slides.forEach((slide, slideIndex) => {
      activeIndex = ((index % slides.length) + slides.length) % slides.length; //works as modulo
      slide.hidden = slideIndex !== activeIndex;
    });
  };

  previousButton.addEventListener('click', () => showSlide(activeIndex - 1));
  nextButton.addEventListener('click', () => showSlide(activeIndex + 1));

  showSlide(activeIndex);
  carousel.classList.add('is-enhanced');
});
