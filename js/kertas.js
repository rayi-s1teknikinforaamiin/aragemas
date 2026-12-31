    let petalsStarted = false;

    window.addEventListener('DOMContentLoaded', () => {
      const landing = document.getElementById('landingPlane');
      const letter = document.getElementById('letter');

      setTimeout(() => {
        landing?.classList.add('done');
        setTimeout(() => {
          if (landing) landing.style.display = 'none';
          letter?.classList.add('visible');
          window.scrollTo(0, 0);
        }, 650);
      }, 1350);
    });

    function activatePinkMode() {
      document.body.classList.add('pink-mode');
      if (!petalsStarted) {
        petalsStarted = true;
        startPetals();
      }
    }

    const pinkTrigger = document.getElementById('pinkyStart') || document.getElementById('arrival');
    if (pinkTrigger && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activatePinkMode();
          }
        });
      }, { threshold: 0.2 });

      observer.observe(pinkTrigger);
    }

    window.addEventListener('scroll', () => {
      if (!pinkTrigger) return;
      const rect = pinkTrigger.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.75) {
        activatePinkMode();
      }
    }, { passive: true });

    function startPetals() {
      const flowers = ['✿', '❀', '♡', '🌸', '🌺', '🌻', '🌼', '💐'];
      setInterval(() => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.fontSize = (12 + Math.random() * 15) + 'px';
        petal.style.animationDuration = (6 + Math.random() * 6) + 's';
        document.body.appendChild(petal);
        setTimeout(() => petal.remove(), 12000);
      }, 650);
    }

    function stayOnShore() {
      const note = document.getElementById('stayNote');
      if (note) note.classList.add('show');
    }