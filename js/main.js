// Preloader
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) setTimeout(() => preloader.classList.add('hide'), 500);
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// Set active nav link
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar .nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
  });
});

// Scroll animation
const animateElements = () => {
  const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  elements.forEach(el => observer.observe(el));
};
animateElements();

// Counter animation
const animateCounters = () => {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const end = parseInt(target.getAttribute('data-count'));
        if (!end) { observer.unobserve(target); return; }
        let current = 0;
        const increment = Math.ceil(end / 60);
        const update = () => {
          current += increment;
          if (current >= end) { target.textContent = end.toLocaleString() + '+'; observer.unobserve(target); return; }
          target.textContent = current.toLocaleString() + '+';
          requestAnimationFrame(update);
        };
        update();
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
};
document.addEventListener('DOMContentLoaded', animateCounters);

// Role selection
const roleCards = document.querySelectorAll('.role-card');
roleCards.forEach(card => {
  card.addEventListener('click', () => {
    roleCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    const roleInput = document.getElementById('selectedRole');
    if (roleInput) roleInput.value = card.dataset.role;
  });
});

// Form submission - redirect to role dashboard
const authForms = document.querySelectorAll('.auth-form');
authForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const roleInput = document.getElementById('selectedRole');
    const role = roleInput ? roleInput.value : '';
    if (!role) { alert('Please select a role'); return; }
    const dashboards = { user: 'dashboard-user.html', collector: 'dashboard-collector.html', admin: 'dashboard-admin.html' };
    window.location.href = dashboards[role] || 'dashboard-user.html';
  });
});

// Back to top
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 400);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Dashboard sidebar toggle
const dashToggle = document.querySelector('.dashboard-toggle');
const dashSidebar = document.querySelector('.dashboard-sidebar');
if (dashToggle && dashSidebar) {
  dashToggle.addEventListener('click', () => dashSidebar.classList.toggle('show'));
  document.addEventListener('click', (e) => {
    if (!dashSidebar.contains(e.target) && !dashToggle.contains(e.target) && window.innerWidth < 992) {
      dashSidebar.classList.remove('show');
    }
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  });
});

// Filter blog posts
const filterBtns = document.querySelectorAll('.blog-filter-btn');
const blogWrappers = document.querySelectorAll('.blog-card-wrapper');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    blogWrappers.forEach(w => {
      const card = w.querySelector('.blog-card');
      if (filter === 'all' || w.dataset.category === filter) {
        w.style.display = 'block';
        if (card) card.style.opacity = '1';
      } else {
        if (card) card.style.opacity = '0';
        setTimeout(() => w.style.display = 'none', 300);
      }
    });
  });
});

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent successfully. We will get back to you soon.');
    contactForm.reset();
  });
}
