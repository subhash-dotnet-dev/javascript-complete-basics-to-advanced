// =======================================
// Day 16 - Array Methods
// =======================================

const btn = document.getElementById('btn');

const output = document.getElementById('output');

btn.addEventListener('click', () => {
  let skills = ['HTML', 'CSS', 'JavaScript'];

  let result = '';

  result += `<h3 style="color:#FFD700;">Initial Array</h3>`;

  result += `<p>${skills.join(' , ')}</p>`;

  skills.push('Bootstrap');

  result += `<h3 style="color:#FFD700;">After push()</h3>`;

  result += `<p>${skills.join(' , ')}</p>`;

  skills.pop();

  result += `<h3 style="color:#FFD700;">After pop()</h3>`;

  result += `<p>${skills.join(' , ')}</p>`;

  skills.unshift('C#');

  result += `<h3 style="color:#FFD700;">After unshift()</h3>`;

  result += `<p>${skills.join(' , ')}</p>`;

  skills.shift();

  result += `<h3 style="color:#FFD700;">After shift()</h3>`;

  result += `<p>${skills.join(' , ')}</p>`;

  output.innerHTML = result;

  console.clear();

  console.table(skills);
});
