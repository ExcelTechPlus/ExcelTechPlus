const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  
  // Optional: Change hamburger icon to X when open
  if (navMenu.classList.contains('active')) {
    hamburger.innerHTML = '✕';
  } else {
    hamburger.innerHTML = '☰';
  }
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu li a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.innerHTML = '☰';
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    navMenu.classList.remove('active');
    hamburger.innerHTML = '☰';
  }
});

// ============================================================
// Scroll Fade-in Animations
// ============================================================
(function () {
  const fadeEls = document.querySelectorAll('.fade-in-up');
  if (!fadeEls.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(function (el) { observer.observe(el); });
})();

// ============================================================
// Hero Product Image Slider
// To add more products: uncomment the placeholder <img> tags
// in the hero section of index.html and update the src paths.
// ============================================================
(function () {
  const sliderWrapper = document.getElementById('heroSlider');
  const images = document.querySelectorAll('#sliderImages img');

  if (!sliderWrapper || images.length < 2) return;

  let current = 0;
  let intervalId;

  function goToSlide(index) {
    images[current].classList.remove('active');
    current = (index + images.length) % images.length;
    images[current].classList.add('active');
  }

  function startAuto() {
    intervalId = setInterval(() => goToSlide(current + 1), 3000);
  }

  function stopAuto() {
    clearInterval(intervalId);
  }

  sliderWrapper.addEventListener('mouseenter', stopAuto);
  sliderWrapper.addEventListener('mouseleave', startAuto);

  startAuto();
})();