(() => {
  const stars = document.getElementById('stars');
  const snow = document.getElementById('snowflakes');
  const rand = (min, max) => Math.random() * (max - min) + min;
  for (let i = 0; i < 28; i++) {
    const el = document.createElement('span');
    el.className = 'star'; el.textContent = '✦';
    el.style.left = `${rand(4, 96)}%`; el.style.top = `${rand(4, 46)}%`;
    el.style.fontSize = `${rand(7, 15)}px`; el.style.animationDelay = `${rand(0, 2)}s`;
    stars.appendChild(el);
  }
  for (let i = 0; i < 42; i++) {
    const el = document.createElement('span');
    el.className = 'snowflake'; el.style.left = `${rand(0, 100)}%`;
    el.style.animationDuration = `${rand(8, 18)}s`;
    el.style.animationDelay = `${rand(-18, 0)}s`;
    el.style.opacity = rand(.35, .9); el.style.width = `${rand(2, 6)}px`; el.style.height = el.style.width;
    snow.appendChild(el);
  }

  // Midnight on Christmas Day in India (IST, UTC+5:30).
  // Using an explicit UTC offset keeps the countdown independent of the viewer's device timezone.
  const christmas = new Date('2026-12-25T00:00:00+05:30').getTime();
  const screen = document.getElementById('countdownScreen');
  const fields = ['days', 'hours', 'minutes', 'seconds'].map(id => document.getElementById(id));
  const pad = n => String(n).padStart(2, '0');
  function updateCountdown() {
    const remaining = christmas - Date.now();
    if (remaining <= 0) { screen.classList.add('is-hidden'); return; }
    const total = Math.ceil(remaining / 1000);
    const values = [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60];
    fields.forEach((field, i) => field.textContent = pad(values[i]));
  }
  // Add ?preview=1 to the local URL to inspect the full design before Christmas.
  const previewMode = new URLSearchParams(location.search).has('preview');
  if (previewMode) screen.classList.add('is-hidden');
  updateCountdown(); setInterval(updateCountdown, 1000);
})();
