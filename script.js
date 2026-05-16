// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// Scroll fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

// Enquiry form submission
const form = document.getElementById('enquiry-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      form.style.display = 'none';
      document.getElementById('form-success').style.display = 'block';
    }, 1200);
  });
}

// Stat counter animation
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const step = Math.ceil(target / (duration / 16));
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current.toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number[data-target]').forEach((el) => statObserver.observe(el));

// Highlight active nav link
const path = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach((link) => {
  const href = link.getAttribute('href');
  if (href === path || (path === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// WhatsApp float behaviour
(function () {
  const waFloat = document.getElementById('whatsapp-float');
  if (!waFloat) return;

  // Auto-show tooltip after 3 s, hide 2 s later
  setTimeout(function () {
    waFloat.classList.add('show-tooltip');
    setTimeout(function () {
      waFloat.classList.remove('show-tooltip');
    }, 2000);
  }, 3000);

  // Hide button when scrolled within 200 px of #enquiry (services.html only)
  const enquiry = document.getElementById('enquiry');
  if (enquiry) {
    window.addEventListener('scroll', function () {
      const rect = enquiry.getBoundingClientRect();
      const nearForm = rect.top < window.innerHeight + 200 && rect.bottom > -200;
      waFloat.classList.toggle('wa-hidden', nearForm);
    }, { passive: true });
  }
}());
