// Majestic Inn website concept demo — front-end interactions only.
// Image resilience: use bundled local illustrations when remote stock images fail.
document.querySelectorAll('img[data-fallback]').forEach(img => {
  img.addEventListener('error', () => {
    if (img.dataset.fallback && img.src !== new URL(img.dataset.fallback, document.baseURI).href) {
      img.src = img.dataset.fallback;
    }
  }, { once: true });
});

// Upgrade the hero image to its remote photo only if the image loads successfully.
const hero = document.querySelector('.hero-image');
if (hero) {
  const heroPhoto = new Image();
  heroPhoto.onload = () => { hero.style.backgroundImage = `url('${heroPhoto.src}')`; };
  heroPhoto.onerror = () => { hero.style.backgroundImage = `url('assets/room-fallback.svg')`; };
  heroPhoto.src = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2200&q=90';
}

const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 40);
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.classList.toggle('active', opened);
  menuButton.setAttribute('aria-expanded', String(opened));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.classList.remove('active');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Reveal sections as they enter the viewport; fallback gracefully if unsupported.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}


// Room-card shortcuts set the enquiry form room preference.
document.querySelectorAll('[data-room]').forEach(link => {
  link.addEventListener('click', () => {
    const roomSelect = document.querySelector('#room-type');
    const desired = link.dataset.room;
    const option = [...roomSelect.options].find(o => o.text.trim() === desired);
    if (option) roomSelect.value = option.value;
  });
});


// Demo enquiry: email handoff, no booking backend or automatic confirmation.
const form = document.querySelector('#enquiry-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name') || '';
  const contact = data.get('contact') || '';
  const arrival = data.get('arrival') || 'Not selected';
  const departure = data.get('departure') || 'Not selected';
  const room = data.get('room') || 'Any available room';
  const message = data.get('message') || 'No additional requests';
  const subject = encodeURIComponent('Stay enquiry — Majestic Inn (Website Demo)');
  const body = encodeURIComponent(
    `Guest name: ${name}\nContact: ${contact}\nCheck-in: ${arrival}\nCheck-out: ${departure}\nRoom preference: ${room}\nAdditional message: ${message}\n\nSent from the Majestic Inn website concept demo.`
  );
  // Replace this demo email recipient with the hotel's confirmed email before launch.
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
});

// Set footer year dynamically.
document.querySelector('#year').textContent = new Date().getFullYear();
