// Munculkan halaman dengan efek fade in lembut agar menyambung dari index.html
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.body.classList.add('page-visible');
  });
});

// 1. Bangkitkan bintang latar secara acak
const starsLayer = document.getElementById('stars-layer');
if (starsLayer) {
  starsLayer.innerHTML = '';
  for (let i = 0; i < 65; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 2 + 0.8;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${Math.random() * 4 + 2.5}s`);
    star.style.setProperty('--delay', `${Math.random() * 4}s`);
    starsLayer.appendChild(star);
  }
}

// 2. Elemen interaksi
const topCaption = document.getElementById('top-caption');
const paperPlaneBtn = document.getElementById('paper-plane-btn');
const tapIndicator = document.getElementById('tap-indicator');
const tapHint = document.getElementById('tap-hint');

let isOpening = false;
const timers = [];

function schedule(fn, delay) {
  const id = setTimeout(fn, delay);
  timers.push(id);
  return id;
}

// Tampilkan teks pengantar saat pesawat mulai melayang masuk
schedule(() => {
  topCaption?.classList.remove('opacity-0', 'translate-y-2');
}, 300);

// Setelah pesawat selesai mendarat di tangan perempuan, aktifkan isyarat tekan
schedule(() => {
  if (!paperPlaneBtn) return;
  paperPlaneBtn.classList.add('ready');
  paperPlaneBtn.disabled = false;
  tapIndicator?.classList.remove('opacity-0');
  tapHint?.classList.remove('opacity-0', 'translate-y-2');
}, 2900);

// 3. Aksi saat pesawat kertas ditekan -> animasi membuka -> pindah ke kertas.html
paperPlaneBtn?.addEventListener('click', () => {
  if (isOpening || paperPlaneBtn.disabled) return;
  isOpening = true;
  paperPlaneBtn.disabled = true;

  // Sembunyikan isyarat tekan & caption
  tapIndicator?.classList.add('opacity-0');
  tapHint?.classList.add('opacity-0');
  topCaption?.classList.add('opacity-0');

  // Animasi pesawat terbuka seperti mekar menjadi kertas
  paperPlaneBtn.classList.add('plane-opened');
  paperPlaneBtn.animate(
    [
      { transform: 'scale(1) rotate(0deg)', filter: 'drop-shadow(0 0 22px rgba(254,240,138,0.35))' },
      { transform: 'scale(1.24) rotate(-5deg)', filter: 'drop-shadow(0 0 38px rgba(254,240,138,0.75))', offset: 0.45 },
      { transform: 'scale(1.75) rotate(0deg)', opacity: 0, filter: 'drop-shadow(0 0 55px rgba(254,240,138,0.95))' }
    ],
    {
      duration: 850,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards'
    }
  );

  // Overlay gelap untuk transisi mulus ke kertas.html
  let fadeOverlay = document.getElementById('plane-open-fade');
  if (!fadeOverlay) {
    fadeOverlay = document.createElement('div');
    fadeOverlay.id = 'plane-open-fade';
    fadeOverlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 60;
      background: #03050b;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.75s ease;
    `;
    document.body.appendChild(fadeOverlay);
  }

  schedule(() => {
    fadeOverlay.style.opacity = '1';
  }, 380);

  schedule(() => {
    window.location.href = 'kertas.html';
  }, 1050);
});

// Bersihkan timer jika user menekan tombol Kembali / navigasi keluar
window.addEventListener('pagehide', () => {
  timers.forEach(clearTimeout);
});