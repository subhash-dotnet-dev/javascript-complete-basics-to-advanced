// ==========================================

// Day 20

// JavaScript Events

// ==========================================

const button = document.getElementById('clickBtn');

const input = document.getElementById('input');

const status = document.getElementById('status');

button.addEventListener('click', () => {
  status.innerHTML = '🖱 Click Event Triggered';
});

button.addEventListener('dblclick', () => {
  status.innerHTML = '⚡ Double Click Event Triggered';
});

button.addEventListener('mouseover', () => {
  button.style.background = '#00ff99';

  button.innerHTML = 'Hovering...';
});

button.addEventListener('mouseout', () => {
  button.style.background = '#FFD700';

  button.innerHTML = 'Click Me';
});

input.addEventListener('keyup', () => {
  status.innerHTML = `⌨ You Typed : ${input.value}`;
});

console.clear();

console.log('Event Playground Ready...');
