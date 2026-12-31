    const starsLayer = document.getElementById('stars-layer');
    for (let i = 0; i < 90; i++) {
      const s = document.createElement('div');
      s.className = 'star';
      const sz = 1 + Math.random() * 2.2;
      s.style.width = `${sz}px`;
      s.style.height = `${sz}px`;
      s.style.left = `${Math.random() * 100}%`;
      s.style.top = `${Math.random() * 70}%`;
      s.style.setProperty('--d', `${3 + Math.random() * 4}s`);
      s.style.setProperty('--delay', `${-Math.random() * 5}s`);
      starsLayer.appendChild(s);
    }

    const narrativeEl = document.getElementById('narrative-text');
    const lighthouseEl = document.getElementById('lighthouse-el');
    const lampRoomEl = document.getElementById('lamp-room');
    const beamEl = document.getElementById('lighthouse-beam');
    const boatEl = document.getElementById('boat-wrapper');
    const driftBox = document.getElementById('drift-box');
    const girlEl = document.getElementById('girl-shore');
    const overlayEl = document.getElementById('center-box-overlay');
    const openBtn = document.getElementById('open-btn');
    const skipBtn = document.getElementById('skip-btn');
    const replayBtn = document.getElementById('replay-btn');

    let timers = [];
    let started = false;

    function syncBeamToLamp() {
      const lampRect = lampRoomEl.getBoundingClientRect();
      const beamH = beamEl.offsetHeight || 112;
      const originX = lampRect.left + lampRect.width * 0.55;
      const originY = lampRect.top + lampRect.height * 0.5;
      beamEl.style.transform = `translate(${originX}px, ${originY - beamH * 0.5}px) rotate(6deg)`;
    }

    function clearTimers() {
      timers.forEach(clearTimeout);
      timers = [];
    }
    function schedule(fn, delay) {
      timers.push(setTimeout(fn, delay));
    }

    function setNarrative(text) {
      narrativeEl.style.opacity = '0';
      narrativeEl.style.transform = 'translateY(8px)';
      schedule(() => {
        narrativeEl.textContent = text;
        narrativeEl.style.opacity = '1';
        narrativeEl.style.transform = 'translateY(0)';
      }, 280);
    }

    function getPositions() {
      const lhRect = lighthouseEl.getBoundingClientRect();
      const boatRect = boatEl.getBoundingClientRect();
      return {
        startX: boatRect.left - 8,
        dockX: lhRect.right - 18,
        girlStartX: lhRect.left + 18,
        girlEndX: lhRect.right - 42
      };
    }

    function resetScene() {
      clearTimers();
      syncBeamToLamp();
      const pos = getPositions();

      driftBox.style.transition = 'none';
      driftBox.classList.remove('visible', 'docked', 'gone');
      driftBox.classList.add('bobbing');
      driftBox.style.left = `${pos.startX}px`;

      girlEl.style.transition = 'none';
      girlEl.classList.remove('show', 'walking');
      girlEl.style.left = `${pos.girlStartX}px`;

      overlayEl.classList.remove('visible');
      replayBtn.classList.add('opacity-0', 'pointer-events-none');
      skipBtn.style.opacity = '1';
      skipBtn.style.pointerEvents = 'auto';

      void driftBox.offsetWidth;
      void girlEl.offsetWidth;
    }

    function showFinalOverlay() {
      clearTimers();
      syncBeamToLamp();
      const pos = getPositions();
      driftBox.style.transition = 'none';
      driftBox.style.left = `${pos.dockX}px`;
      driftBox.classList.add('visible', 'docked');
      driftBox.classList.remove('bobbing');

      girlEl.style.transition = 'none';
      girlEl.style.left = `${pos.girlEndX}px`;
      girlEl.classList.add('show');
      girlEl.classList.remove('walking');

      overlayEl.classList.add('visible');
      skipBtn.style.opacity = '0';
      skipBtn.style.pointerEvents = 'none';
      replayBtn.classList.remove('opacity-0', 'pointer-events-none');
    }

    function startSequence() {
      resetScene();
      const pos = getPositions();

      setNarrative('Dari kapal yang jauh, seorang pelaut menitipkan sesuatu di atas ombak...');

      schedule(() => {
        driftBox.style.transition = 'left 5.4s cubic-bezier(0.22, 0.45, 0.3, 1), opacity 0.8s ease';
        driftBox.classList.add('visible');
        driftBox.style.left = `${pos.dockX}px`;
      }, 900);

      schedule(() => {
        driftBox.classList.remove('bobbing');
        driftBox.classList.add('docked');
        setNarrative('Hingga akhirnya menempel pelan di tepi mercusuar.');
      }, 6400);

      schedule(() => {
        girlEl.style.transition = 'opacity 1s ease, left 2.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        girlEl.classList.add('show', 'walking');
        girlEl.style.left = `${pos.girlEndX}px`;
      }, 7200);

      schedule(() => {
        girlEl.classList.remove('walking');
      }, 9650);

      schedule(() => {
        driftBox.classList.add('gone');
        overlayEl.classList.add('visible');
        skipBtn.style.opacity = '0';
        skipBtn.style.pointerEvents = 'none';
        replayBtn.classList.remove('opacity-0', 'pointer-events-none');
      }, 10500);
    }

    skipBtn.addEventListener('click', showFinalOverlay);
    replayBtn.addEventListener('click', startSequence);
    openBtn.addEventListener('click', () => {
      window.location.href = 'bunga.html';
    });

    function initOnce() {
      if (started) return;
      started = true;
      document.body.classList.add('page-ready');
      startSequence();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initOnce);
    } else {
      initOnce();
    }

    window.addEventListener('resize', () => {
      syncBeamToLamp();
      if (overlayEl.classList.contains('visible')) {
        const pos = getPositions();
        driftBox.style.left = `${pos.dockX}px`;
        girlEl.style.left = `${pos.girlEndX}px`;
      }
    });