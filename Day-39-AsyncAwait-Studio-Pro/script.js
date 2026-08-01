// ==========================================
// Day 39 - AsyncAwait Studio Pro
// Async / Await + Fetch API
// ==========================================

// ==============================
// DOM Elements
// ==============================

const runBtn = document.getElementById('runBtn');
const codeBox = document.getElementById('codeBox');
const consoleBox = document.getElementById('consoleBox');
const infoBox = document.getElementById('infoBox');
const features = document.querySelectorAll('.feature');

// ==============================
// Helper Functions
// ==============================

function activateFeature(index) {
  features.forEach((feature) => feature.classList.remove('active'));

  features[index].classList.add('active');
}

function showCode(code) {
  codeBox.textContent = code;
}

function showConsole(text) {
  consoleBox.textContent = text;
}

function showInfo(title, description, badge = '') {
  infoBox.innerHTML = `
        <h3>${title}</h3>

        <p>${description}</p>

        ${badge}
    `;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ==========================================
// Fetch User
// ==========================================

async function fetchUser() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

  if (!response.ok) {
    throw new Error('Unable to fetch data.');
  }

  return await response.json();
}

// ==========================================
// Main Visualizer
// ==========================================

async function runVisualizer() {
  runBtn.disabled = true;

  // ======================================
  // Async Function
  // ======================================

  activateFeature(0);

  showCode(`async function fetchUser(){

    // asynchronous code

}`);

  showInfo(
    'Async Function',

    'The async keyword makes a function return a Promise automatically.',

    '<div class="loading">⚡ Async Function</div>',
  );

  showConsole(`Creating Async Function...

Ready to call API...`);

  await delay(2500);

  // ======================================
  // Await Keyword
  // ======================================

  activateFeature(1);

  showCode(`const response = await fetch(url);`);

  showInfo(
    'Await Keyword',

    'await pauses execution until the Promise is resolved.',

    '<div class="loading">⏳ Waiting for Response...</div>',
  );

  showConsole(`Sending API Request...

Please Wait...`);

  await delay(2500);

  // ======================================
  // Fetch API
  // ======================================

  activateFeature(2);

  showCode(`const response = await fetch(

"https://jsonplaceholder.typicode.com/users/1"

);`);

  showInfo(
    'Fetch API',

    'Fetching real user data from a REST API.',

    '<div class="loading">🌐 Fetching Data...</div>',
  );

  showConsole('Connecting to API Server...');

  await delay(1200);

  // ======================================
  // JSON Response
  // ======================================

  activateFeature(3);

  try {
    const user = await fetchUser();

    showCode(`const user = await response.json();`);

    showInfo(
      'JSON Response',

      'Converting API response into a JavaScript object.',

      '<div class="success">✅ Success</div>',
    );

    showConsole(
      `User Data Loaded Successfully

ID      : ${user.id}

Name    : ${user.name}

Username: ${user.username}

Email   : ${user.email}

Phone   : ${user.phone}

Website : ${user.website}

Company : ${user.company.name}`,
    );
  } catch (error) {
    showConsole(error.message);
  }

  await delay(3500);

  // ======================================
  // try...catch
  // ======================================

  activateFeature(4);

  showCode(`try{

    const data = await fetchUser();

}

catch(error){

    console.log(error);

}`);

  showInfo(
    'Error Handling',

    'try...catch is used to safely handle API errors without crashing the application.',

    '<div class="success">🛡 Error Handling Ready</div>',
  );

  showConsole(
    `Application Finished

✔ Async Function

✔ Await

✔ Fetch API

✔ JSON

✔ try...catch

✔ Real API Integration`,
  );

  runBtn.disabled = false;
}

runBtn.addEventListener('click', runVisualizer);
