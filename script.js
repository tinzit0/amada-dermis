// Menú Hamburguesa para Móviles
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Cerrar menú al hacer clic en una opción
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

// Scroll suave al hacer clic en los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Animación de entrada inicial + Scroll (Intersection Observer)
document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1 // Se activa en cuanto el 10% del elemento asoma
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target); // Se anima una sola vez
      }
    });
  }, observerOptions);

  // Seleccionamos todos los bloques principales para animar
  const elementsToAnimate = document.querySelectorAll(
    ".hero-text, .hero-card, .section-header, .feature-card, .service-card, .promo-box-empty, .contact-info, .contact-map"
  );

  elementsToAnimate.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
});