// ============ Reveal on scroll ============
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ============ Attend toggle switch ============
const toggle = document.getElementById('attendToggle');
const attendingInput = document.getElementById('attendingInput');

function setToggle(isYes) {
  toggle.setAttribute('aria-checked', String(isYes));
  attendingInput.value = isYes ? 'yes' : 'no';
}

toggle.addEventListener('click', () => {
  const current = toggle.getAttribute('aria-checked') === 'true';
  setToggle(!current);
});

toggle.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const current = toggle.getAttribute('aria-checked') === 'true';
    setToggle(!current);
  }
});

// ============ RSVP form ============
const form = document.getElementById('rsvpForm');
const modal = document.getElementById('thanksModal');
const closeBtn = document.getElementById('thanksClose');
const nameInput = document.getElementById('guestName');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!nameInput.value.trim()) {
    nameInput.focus();
    nameInput.style.borderColor = '#E8A0B4';
    return;
  }

  const data = {
    name: nameInput.value.trim(),
    attending: attendingInput.value,
    alcohol: document.getElementById('guestAlcohol').value.trim(),
    music: document.getElementById('guestMusic').value.trim(),
    submittedAt: new Date().toISOString()
  };

  // Placeholder for real submission (Google Forms / EmailJS / Telegram bot etc.)
  console.log('RSVP submitted:', JSON.stringify(data, null, 2));

  modal.classList.add('is-open');
  form.reset();
  setToggle(true);
});

closeBtn.addEventListener('click', () => {
  modal.classList.remove('is-open');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('is-open');
});
