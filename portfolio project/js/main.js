/**
 * CM MUHAMMAD IHZAN - Main Interactive Logic
 * Navigation, Typing Effect, Skills Observer & Theme Switching
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Typewriter Effect for Hero Section
  const typingElement = document.getElementById('typingText');
  if (typingElement) {
    const phrases = [
      'B.Tech Mechanical Engineering Student',
      '3D CAD Modeling (SolidWorks & CATIA)',
      'All-Terrain Buggy & E-Baja Powertrain Designer',
      'Automotive Systems & Drivetrain Engineering',
      'Hands-On Mechanical Prototyping & Assembly'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 70;

    function typeEffect() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 35;
      } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 70;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 1800; // Pause at full phrase
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 400;
      }

      setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();
  }

  // 2. Sticky Navbar & Scroll Spy
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Active Section Spy
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // 3. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navLinksContainer = document.getElementById('navLinks');

  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('mobile-open');
    });

    navLinksContainer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('mobile-open');
      });
    });
  }

  // 4. Skills Animated Progress Bars
  function animateSkillBars(container = document) {
    const bars = container.querySelectorAll('.skill-bar-fill');
    bars.forEach(bar => {
      const targetWidth = bar.getAttribute('data-width') || '90%';
      bar.style.width = targetWidth;
    });
  }

  // Animate skill bars when section enters viewport
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkillBars(skillsSection);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(skillsSection);
  }

  // 5. Theme Toggle (Titanium Dark / Blueprint Mode)
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const currentTheme = localStorage.getItem('ihzan_theme') || 'dark';

  if (currentTheme === 'blueprint') {
    document.documentElement.setAttribute('data-theme', 'blueprint');
  }

  themeToggleBtn?.addEventListener('click', () => {
    const isBlueprint = document.documentElement.getAttribute('data-theme') === 'blueprint';
    if (isBlueprint) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('ihzan_theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'blueprint');
      localStorage.setItem('ihzan_theme', 'blueprint');
    }
  });

  // 6. Back to Top Button
  const backToTopBtn = document.getElementById('backToTopBtn');
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
