// assets/js/CircleSlider.js
document.addEventListener('DOMContentLoaded', function () {
  // Guard: only init if the element exists and not already initialized
  var el = document.querySelector('.circle-slider');
  if (!el || el.dataset.swiperInitialized) return;

  // Mark as initialized so other scripts won’t double-init
  el.dataset.swiperInitialized = 'true';

  // Init Swiper
  new Swiper('.circle-slider', {
    slidesPerView: 'auto',
    spaceBetween: 32,
    freeMode: true,
    freeModeMomentum: true,

    // Loop only on mobile; desktop stays manual with hover effects
    breakpoints: {
      601: {
        loop: false,
        autoplay: false,
        speed: 0
      },
      0: {
        loop: true,
        autoplay: {
          delay: 0,
          disableOnInteraction: false
        },
        speed: 4000 // slower = smoother
      }
    }
  });
});
