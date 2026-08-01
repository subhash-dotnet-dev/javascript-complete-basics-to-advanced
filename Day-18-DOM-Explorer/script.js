// =======================================

// Day 18

// Interactive DOM Explorer

// =======================================

const heading = document.getElementById('heading');

const description = document.querySelector('#description');

const chips = document.querySelectorAll('.chips span');

const button = document.getElementById('btn');

const result = document.getElementById('result');

const status = document.getElementById('statusText');

button.addEventListener('click', () => {
  heading.innerHTML = 'DOM Successfully Connected';

  heading.style.color = '#00FF99';

  description.innerHTML =
    'JavaScript selected and updated HTML elements dynamically using DOM.';

  status.innerHTML = '🟢 Connected';

  chips.forEach((item) => {
    item.style.background = '#FFD700';

    item.style.color = '#111';

    item.style.fontWeight = '600';
  });

  result.style.display = 'block';

  result.innerHTML = `

<h3 style="color:#FFD700;">DOM Explorer Result</h3>

<p>✅ getElementById() selected the heading.</p>

<p>✅ querySelector() selected the paragraph.</p>

<p>✅ querySelectorAll() selected ${chips.length} elements.</p>

<p>🚀 HTML updated successfully.</p>

<p>🎉 DOM manipulation completed.</p>

`;

  console.clear();

  console.log('===== DOM Explorer =====');

  console.log(heading);

  console.log(description);

  console.log(chips);
});
