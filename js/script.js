// Elemen DOM
const starsLayer = document.getElementById('stars-layer');
const introText = document.getElementById('intro-text');
const narrativeText = document.getElementById('narrative-text');
const seaLine = document.getElementById('sea-line');
const boatWrapper = document.getElementById('boat-wrapper');
const lighthouseInner = document.getElementById('lighthouse-inner');
const beamContainer = document.getElementById('beam-container');
const seaReflection = document.getElementById('sea-reflection');
const skipBtn = document.getElementById('skip-btn');
const replayBtn = document.getElementById('replay-btn');

// Potongan narasi selama perjalanan
const journeyChunks = [
  { text: "hai, aku pelaut hilang arah,", warm: false, lineIndex: 0 },
  { text: "ditelan gelap dan dinginnya samudera", warm: false, lineIndex: 0 },
  { text: "bagai pelaut lupa membawa kompas,", warm: false, lineIndex: 1 },
  { text: "terlupa ke mana kapalnya berlayar", warm: false, lineIndex: 1 },
  { text: "namun, sebuah cahaya kuning menyorot", warm: true, lineIndex: 2 },
  { text: "memberi sebuah harapan yang baru", warm: true, lineIndex: 2 },
  { text: "sebuah mercusuar di tengah gelap", warm: true, lineIndex: 3 },
  { text: "dan dinginnya samudera itu,", warm: true, lineIndex: 3 },
  { text: "menjadi harapan baru bagi dirinya", warm: true, lineIndex: 3 },
  { text: "di tengah rasa bersalah, sakit,", warm: true, lineIndex: 3 },
  { text: "dan semua rasa sesal hati", warm: true, lineIndex: 3 }
];

// Potongan narasi saat perahu berhenti & mercusuar muncul
const stoppedChunks = [
  { text: "kapalnya berhenti, pelaut pun berhenti,", warm: true },
  { text: "mengagumi terangnya lampu mercusuar itu", warm: true },
  { text: "dan berkata \"tuhan, kenapa dia", warm: true },
  { text: "ada di tengah samudera ini?\"", warm: true },
  { text: "tapi, bagi pelaut itu menjadi", warm: true },
  { text: "sebuah titik balik dalam hidupnya,", warm: true },
  { text: "karena harapan baginya masih ada,", warm: true },
  { text: "dia percaya segalanya bisa berubah", warm: true }
];

// Kalimat penutup
const finalChunks = [
  "perjalanan pelaut pun kini terhenti,",
  "dia ingin menikmati kedamaian",
  "yang ada pada mercusuar"
];

let timers = [];
let rafId = null;
let transitionStarted = false;

function createStars() {
  if (!starsLayer) return;
  starsLayer.innerHTML = '';
  const count = 90;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 2 + 0.7;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 63}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${Math.random() * 4.5 + 3}s`);
    star.style.setProperty('--delay', `${Math.random() * 5}s`);
    starsLayer.appendChild(star);
  }
}

function schedule(fn, delay) {
  const id = setTimeout(fn, delay);
  timers.push(id);
  return id;
}

function clearAllTimers() {
  timers.forEach(clearTimeout);
  timers = [];
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function showLine(text, isWarm = false) {
  if (!narrativeText) return;
  narrativeText.style.opacity = '0';
  narrativeText.style.transform = 'translateY(8px)';

  schedule(() => {
    narrativeText.textContent = text;
    narrativeText.classList.toggle('glow-warm', isWarm);
    narrativeText.classList.toggle('glow-narration', !isWarm);
    narrativeText.style.opacity = '1';
    narrativeText.style.transform = 'translateY(0)';
  }, 450);
}

function hideLine() {
  if (!narrativeText) return;
  narrativeText.style.opacity = '0';
  narrativeText.style.transform = 'translateY(-6px)';
}

function updateBeamTarget() {
  if (!beamContainer || !boatWrapper) return;
  const beamCone = beamContainer.querySelector('.beam-cone');
  if (!beamCone) return;

  const beamRect = beamContainer.getBoundingClientRect();
  const boatRect = boatWrapper.getBoundingClientRect();

  const originX = beamRect.left + 6;
  const originY = beamRect.top;
  const targetX = boatRect.left + boatRect.width * 0.5;
  const targetY = boatRect.top + boatRect.height * 0.45;

  const dx = Math.max(targetX - originX, 10);
  const dy = targetY - originY;
  const angleDeg = Math.atan2(dy, dx) * (180 / Math.PI);

  beamCone.style.setProperty('--beam-angle', `${angleDeg}deg`);
}

function animateBoatContinuous(startLeft, endLeft, durationMs, onComplete) {
  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / durationMs, 1);
    const eased = 1 - Math.pow(1 - t, 2.2);
    const currentLeft = startLeft + (endLeft - startLeft) * eased;
    boatWrapper.style.left = `${currentLeft}%`;

    updateBeamTarget();

    if (t < 1) {
      rafId = requestAnimationFrame(step);
    } else if (onComplete) {
      onComplete();
    }
  }

  rafId = requestAnimationFrame(step);
}

window.launchPaperPlaneToNextPage = function (delayMs = 2400) {
  if (transitionStarted) return;
  transitionStarted = true;

  schedule(() => {
    const boatRect = boatWrapper
      ? boatWrapper.getBoundingClientRect()
      : { left: window.innerWidth * 0.35, top: window.innerHeight * 0.6, width: 80, height: 80 };
    const lhRect = lighthouseInner
      ? lighthouseInner.getBoundingClientRect()
      : { left: window.innerWidth * 0.14, top: window.innerHeight * 0.45, width: 110, height: 170 };

    const startX = boatRect.left + boatRect.width * 0.45;
    const startY = boatRect.top + boatRect.height * 0.22;
    const targetX = lhRect.left + lhRect.width * 0.56;
    const targetY = lhRect.top + lhRect.height * 0.12;

    const flightDuration = 3900; // pelan & kerasa melayang

    document.getElementById('transition-paper-plane')?.remove();
    document.getElementById('paper-plane-trail')?.remove();

    // Jejak tipis melengkung mengikuti busur pesawat
    const trailSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    trailSvg.id = 'paper-plane-trail';
    trailSvg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
    trailSvg.style.cssText = `
      position: fixed; inset: 0; width: 100%; height: 100%;
      z-index: 62; pointer-events: none; overflow: visible;
    `;
    const spanX = Math.max(Math.abs(startX - targetX), 120);
    const arcLift = Math.min(150, Math.max(70, window.innerHeight * 0.18));
    const cp1x = startX - spanX * 0.32;
    const cp1y = startY - arcLift;
    const cp2x = targetX + spanX * 0.26;
    const cp2y = targetY - arcLift * 0.72;
    const d = `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${targetX} ${targetY}`;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'rgba(248, 250, 252, 0.26)');
    path.setAttribute('stroke-width', '1.2');
    path.setAttribute('stroke-dasharray', '1200');
    path.setAttribute('stroke-dashoffset', '1200');
    trailSvg.appendChild(path);
    document.body.appendChild(trailSvg);

    path.animate(
      [
        { strokeDashoffset: 1200, opacity: 0.08 },
        { strokeDashoffset: 360, opacity: 0.42, offset: 0.68 },
        { strokeDashoffset: 0, opacity: 0 }
      ],
      { duration: flightDuration, easing: 'ease-in-out', fill: 'forwards' }
    );

    // Pesawat kertas putih
    const plane = document.createElement('div');
    plane.id = 'transition-paper-plane';
    plane.innerHTML = `
      <svg width="56" height="46" viewBox="0 0 132 104" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M124 10L8 48L52 62L124 10Z" fill="#f8fafc"/>
        <path d="M124 10L52 62L59 95L124 10Z" fill="#cbd5e1"/>
        <path d="M59 95L77 69L52 62L59 95Z" fill="#94a3b8"/>
        <path d="M124 10L77 69L103 88L124 10Z" fill="#e2e8f0"/>
      </svg>
    `;
    plane.style.cssText = `
      position: fixed; left: 0; top: 0; z-index: 65; pointer-events: none;
      filter: drop-shadow(0 0 12px rgba(248, 250, 252, 0.35));
      offset-path: path("${d}");
      offset-rotate: auto -10deg;
    `;
    document.body.appendChild(plane);

    let overlay = document.getElementById('page-fade-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'page-fade-overlay';
      overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 70; background: #03050b;
        opacity: 0; pointer-events: none; transition: opacity 1.4s ease;
      `;
      document.body.appendChild(overlay);
    }

    const flight = plane.animate(
      [
        { offsetDistance: '0%', opacity: 0, transform: 'scale(0.72)' },
        { offsetDistance: '16%', opacity: 1, transform: 'scale(1)', offset: 0.16 },
        { offsetDistance: '55%', opacity: 1, transform: 'scale(1.06)', offset: 0.55 },
        { offsetDistance: '88%', opacity: 0.9, transform: 'scale(0.92)', offset: 0.88 },
        { offsetDistance: '100%', opacity: 0, transform: 'scale(0.78)' }
      ],
      { duration: flightDuration, easing: 'cubic-bezier(0.32, 0.08, 0.25, 1)', fill: 'forwards' }
    );

    // Mulai fade gelap menjelang akhir penerbangan
    schedule(() => {
      overlay.style.opacity = '1';
    }, flightDuration - 1150);

    schedule(() => {
      flight.cancel();
      plane.remove();
      trailSvg.remove();
      window.location.href = 'pesawat.html';
    }, flightDuration + 450);
  }, delayMs);
};

function skipToEnd() {
  clearAllTimers();
  introText.style.opacity = '0';
  seaLine.style.opacity = '1';
  boatWrapper.style.left = window.innerWidth <= 640 ? '36%' : '34%';
  boatWrapper.classList.add('boat-lit', 'boat-rest');
  lighthouseInner.classList.add('visible');
  beamContainer.classList.add('visible');
  seaReflection.classList.add('visible');
  updateBeamTarget();

  skipBtn.style.opacity = '0';
  skipBtn.style.pointerEvents = 'none';

  showLine(finalChunks[finalChunks.length - 1], true);

  schedule(() => {
    replayBtn.style.opacity = '1';
    replayBtn.style.pointerEvents = 'auto';
  }, 600);

  window.launchPaperPlaneToNextPage(1800);
}

function startStory() {
  clearAllTimers();
  transitionStarted = false;

  introText.style.opacity = '0';
  introText.style.transform = 'scale(0.95)';
  narrativeText.style.opacity = '0';
  narrativeText.textContent = '';
  seaLine.style.opacity = '0';
  boatWrapper.style.left = '112%';
  boatWrapper.classList.remove('boat-lit', 'boat-rest');
  lighthouseInner.classList.remove('visible');
  beamContainer.classList.remove('visible');
  seaReflection.classList.remove('visible');

  replayBtn.style.opacity = '0';
  replayBtn.style.pointerEvents = 'none';
  skipBtn.style.opacity = '1';
  skipBtn.style.pointerEvents = 'auto';

  schedule(() => {
    introText.style.opacity = '1';
    introText.style.transform = 'scale(1)';
  }, 400);

  schedule(() => {
    introText.style.opacity = '0';
    introText.style.transform = 'scale(1.04)';
  }, 3100);

  schedule(() => {
    seaLine.style.opacity = '1';

    const isMobile = window.innerWidth <= 640;
    const targetStop = isMobile ? 36 : 34;
    const chunkDuration = 2600;
    const journeyDuration = journeyChunks.length * chunkDuration + 800;

    animateBoatContinuous(110, targetStop, journeyDuration, () => {
      boatWrapper.classList.add('boat-rest');
    });

    let beamShownEarly = false;
    journeyChunks.forEach((item, idx) => {
      const showAt = idx * chunkDuration;

      schedule(() => {
        showLine(item.text, item.warm);

        if (item.lineIndex === 2 && !beamShownEarly) {
          beamShownEarly = true;
          boatWrapper.classList.add('boat-lit');
          beamContainer.classList.add('visible');
          seaReflection.classList.add('visible');
          schedule(() => {
            lighthouseInner.classList.add('visible');
          }, 900);
        }
      }, showAt);

      schedule(() => {
        hideLine();
      }, (idx + 1) * chunkDuration - 120);
    });

    const lighthouseStart = journeyDuration;
    schedule(() => {
      lighthouseInner.classList.add('visible');
      beamContainer.classList.add('visible');
      seaReflection.classList.add('visible');
    }, lighthouseStart);

    const stoppedStart = lighthouseStart + 1800;
    stoppedChunks.forEach((item, idx) => {
      schedule(() => {
        showLine(item.text, item.warm);
      }, stoppedStart + idx * chunkDuration);

      schedule(() => {
        hideLine();
      }, stoppedStart + (idx + 1) * chunkDuration - 120);
    });

    const finalStart = stoppedStart + stoppedChunks.length * chunkDuration + 400;
    finalChunks.forEach((chunk, idx) => {
      schedule(() => {
        showLine(chunk, true);
        if (idx === finalChunks.length - 1) {
          skipBtn.style.opacity = '0';
          skipBtn.style.pointerEvents = 'none';
          window.launchPaperPlaneToNextPage(2500);
        }
      }, finalStart + idx * chunkDuration);

      if (idx < finalChunks.length - 1) {
        schedule(() => {
          hideLine();
        }, finalStart + (idx + 1) * chunkDuration - 120);
      }
    });

    schedule(() => {
      replayBtn.style.opacity = '1';
      replayBtn.style.pointerEvents = 'auto';
    }, finalStart + finalChunks.length * chunkDuration + 900);
  }, 4400);
}

if (skipBtn) skipBtn.addEventListener('click', skipToEnd);
if (replayBtn) replayBtn.addEventListener('click', startStory);

window.addEventListener('load', () => {
  createStars();
  startStory();
});

window.addEventListener('resize', updateBeamTarget);