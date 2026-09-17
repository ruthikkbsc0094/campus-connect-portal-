/**
 * Lightweight Carousel Controller for Campus Life Highlights
 */
export function initCarousel() {
  if (window.__carouselInitialized) return;
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('carouselDots');

  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;
  window.__carouselInitialized = true;

  const slides = Array.from(track.querySelectorAll('.slide'));
  const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

  if (slides.length === 0) return;

  let currentIndex = 0;
  let timer = null;

  function updateSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active-slide', i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active-dot', i === currentIndex);
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    timer = setInterval(() => {
      updateSlide(currentIndex + 1);
    }, 4500);
  }

  function stopAutoPlay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  nextBtn.addEventListener('click', () => {
    updateSlide(currentIndex + 1);
    startAutoPlay();
  });

  prevBtn.addEventListener('click', () => {
    updateSlide(currentIndex - 1);
    startAutoPlay();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      updateSlide(i);
      startAutoPlay();
    });
  });

  const wrapper = track.closest('.carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoPlay);
    wrapper.addEventListener('mouseleave', startAutoPlay);
  }

  updateSlide(0);
  startAutoPlay();
}
