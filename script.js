// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', function () {
  navMenu.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 70;

      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });

      // Close mobile menu
      navMenu.classList.remove('active');
    }
  });
});

// Contact Form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  alert('Thank you for your message! We will get back to you soon.');
  contactForm.reset();
});
