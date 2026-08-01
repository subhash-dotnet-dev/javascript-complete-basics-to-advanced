// =======================================
// Day 19
// DOM Manipulation Studio
// =======================================

const title = document.getElementById('title');

const subtitle = document.getElementById('subtitle');

const status = document.getElementById('status');

const button = document.getElementById('btn');

button.addEventListener('click', () => {
  title.innerHTML = '🚀 DOM Updated Successfully';

  subtitle.innerText = 'JavaScript changed this text using innerText.';

  status.textContent = 'Live DOM Manipulation Completed';

  status.classList.add('success');

  title.style.color = '#00ff99';

  button.innerHTML = 'Demo Completed ✅';

  console.clear();

  console.log('innerHTML Executed');

  console.log('innerText Executed');

  console.log('textContent Executed');

  console.log('style Applied');

  console.log('classList Added');
});
