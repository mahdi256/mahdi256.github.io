// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile menu
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const burger = document.querySelector('.nav__burger');
  menu.classList.toggle('open');
  burger.classList.toggle('open');
}
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  const burger = document.querySelector('.nav__burger');
  if (!menu.contains(e.target) && !burger.contains(e.target)) {
    menu.classList.remove('open');
    burger.classList.remove('open');
  }
});

// Active nav link
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav__links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => sectionObserver.observe(s));

// Scroll reveal
const reveals = document.querySelectorAll(
  '.bcard, .offer, .masonry__item, .region-card, .about__nums div, .intro-text, .intro-img, .workshop-text, .workshop-img, .wmeta-item, .kunit, .kurs-note, .kurs-intro, .gutschein-text, .gutschein-card-wrap, .adhs__img, .adhs__body'
);
reveals.forEach(el => el.classList.add('reveal'));

const ro = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      ro.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

reveals.forEach(el => ro.observe(el));

// Impressum / Datenschutz modals
function openModal(id) {
  document.getElementById('modal-' + id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Contact form
async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Wird gesendet …';
  btn.disabled = true;

  try {
    const response = await fetch('https://formspree.io/f/mwlbalwy', {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      document.getElementById('formSuccess').classList.add('show');
      form.reset();
      setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 5000);
    } else {
      const data = await response.json();
      const msg = data?.errors?.map(err => err.message).join(', ') || 'Fehler beim Senden. Bitte versuche es erneut.';
      alert(msg);
    }
  } catch {
    alert('Fehler beim Senden. Bitte versuche es erneut.');
  } finally {
    btn.textContent = 'Nachricht senden';
    btn.disabled = false;
  }
}
