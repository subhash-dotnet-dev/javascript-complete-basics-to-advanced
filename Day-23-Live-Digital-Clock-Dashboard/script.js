// ======================================
// Day 23
// Live Digital Clock Dashboard
// ======================================

const time = document.getElementById('time');

const date = document.getElementById('date');

const day = document.getElementById('day');

function updateClock() {
  const now = new Date();

  time.innerHTML = now.toLocaleTimeString();

  date.innerHTML = now.toLocaleDateString();

  day.innerHTML = now.toLocaleDateString('en-US', {
    weekday: 'long',
  });
}

updateClock();

setInterval(updateClock, 1000);

// ======================================
// Day 23
// Live Digital Clock Dashboard
// ======================================

const time = document.getElementById('time');

const date = document.getElementById('date');

const day = document.getElementById('day');

function updateClock() {
  const now = new Date();

  time.innerHTML = now.toLocaleTimeString();

  date.innerHTML = now.toLocaleDateString();

  day.innerHTML = now.toLocaleDateString('en-US', {
    weekday: 'long',
  });
}

updateClock();

setInterval(updateClock, 1000);
