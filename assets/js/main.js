/**
 * Green Tech Hub – Main JavaScript
 * GTH-7: Source Control Management
 * GTH-22: Validate email
 */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  // animate hamburger → X
  const spans = navToggle.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close nav on link click (mobile)
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

// ---- Intersection Observer for reveal animations ----
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

// Add .reveal to sections and cards after DOM ready
document.querySelectorAll('.section-header, .solution-card, .contact-info, .contact-form-wrapper, .footer-brand, .footer-social').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ---- Contact Form Validation (GTH-22) ----
const form       = document.getElementById('contact-form');
const submitBtn  = document.getElementById('submit-btn');
const successMsg = document.getElementById('form-success');

/**
 * Validates an email address format.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Validates a single form field and toggles error state.
 * @param {HTMLElement} field
 * @returns {boolean} true if valid
 */
function validateField(field) {
  const group = field.closest('.form-group');
  if (!group) return true;

  let isValid = true;

  if (field.type === 'checkbox') {
    isValid = field.checked;
  } else if (field.type === 'email') {
    isValid = field.value.trim() !== '' && isValidEmail(field.value);
  } else {
    isValid = field.value.trim() !== '';
  }

  group.classList.toggle('has-error', !isValid);
  field.classList.toggle('is-error', !isValid);
  return isValid;
}

// Live validation on blur
form.querySelectorAll('.form-control, input[type="checkbox"]').forEach(field => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    // Clear error as user types
    const group = field.closest('.form-group');
    if (group && group.classList.contains('has-error')) {
      validateField(field);
    }
  });
});

// Form submit handler
form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Validate all required fields
  const requiredFields = form.querySelectorAll('[required]');
  let allValid = true;

  requiredFields.forEach(field => {
    if (!validateField(field)) allValid = false;
  });

  if (!allValid) return;

  // Simulate form submission (replace with real API call)
  submitBtn.classList.add('loading');
  submitBtn.querySelector('.btn-text').textContent = 'Sending...';

  setTimeout(() => {
    submitBtn.classList.remove('loading');
    submitBtn.querySelector('.btn-text').textContent = 'Send Partnership Request';
    successMsg.classList.add('visible');
    form.reset();
    // Scroll to success message
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 1500);
});

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  },
  { threshold: 0.4 }
);
sections.forEach(section => activeObserver.observe(section));
