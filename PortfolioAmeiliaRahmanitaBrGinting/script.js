const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// Tahun footer otomatis.
const year = $('#year');
if (year) year.textContent = new Date().getFullYear();

// Navigasi mobile yang dapat diakses dengan keyboard.
const menuToggle = $('#menuToggle');
const navLinks = $('#navLinks');
menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
});
$$('.nav a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  $$('.nav a').forEach(item => item.classList.toggle('active', item === link));
}));

// Filter proyek asli.
const filterButtons = $$('.filter-btn');
const projectCards = $$('.project-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  const filter = button.dataset.filter;
  let visible = 0;
  projectCards.forEach(card => {
    const show = filter === 'all' || card.dataset.category === filter;
    card.hidden = !show;
    if (show) visible++;
  });
  $('#projectCount').textContent = `SHOWING ${String(visible).padStart(2, '0')} PROJECT${visible === 1 ? '' : 'S'}`;
  $('#emptyState').hidden = visible !== 0;
}));

// Toast kecil untuk feedback interaksi.
let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
}

// Salin alamat email jika Clipboard API tersedia.
$('#copyEmail')?.addEventListener('click', async () => {
  const email = 'ameilia@example.com';
  try {
    await navigator.clipboard.writeText(email);
    showToast('Alamat email berhasil disalin.');
  } catch {
    showToast(`Email: ${email}`);
  }
});

// Form menyiapkan draft di aplikasi email, tidak mengirim atau menyimpan data ke server.
$('#contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#visitorName').value.trim();
  const email = $('#visitorEmail').value.trim();
  const message = $('#visitorMessage').value.trim();
  if (!name || !email || !message) return;
  const subject = encodeURIComponent(`Pesan portofolio dari ${name}`);
  const body = encodeURIComponent(`${message}\n\nDari: ${name}\nEmail: ${email}`);
  $('#formFeedback').textContent = 'Draft pesan disiapkan di aplikasi email perangkatmu.';
  window.location.href = `mailto:ameilia@example.com?subject=${subject}&body=${body}`;
});
