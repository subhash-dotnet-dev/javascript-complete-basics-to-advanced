// ==========================================
// Day 38 - PromiseLab Pro
// JavaScript Promises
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

function showInfo(title, description, status = '') {
  infoBox.innerHTML = `
        <h3>${title}</h3>

        <p>${description}</p>

        ${status}
    `;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ==========================================
// Fake Login API
// ==========================================

function loginAPI(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) {
        resolve({
          user: 'Subhash',

          role: '.NET Full Stack Developer',
        });
      } else {
        reject('Invalid Username or Password.');
      }
    }, 2500);
  });
}

// ==========================================
// Main Visualizer
// ==========================================

async function runVisualizer() {
  runBtn.disabled = true;

  // ======================================
  // Pending State
  // ======================================

  activateFeature(0);

  showCode(`const promise = new Promise((resolve, reject) => {

    // Waiting...

});`);

  showInfo(
    'Promise State : Pending',

    'The Promise has been created but its result is not available yet.',

    '<div class="status pending">⏳ Pending</div>',
  );

  showConsole(`Creating Promise...

Waiting for server response...`);

  await delay(3000);

  // ======================================
  // Fulfilled State
  // ======================================

  activateFeature(1);

  showCode(`loginAPI(true)

.then(result => {

    console.log(result);

});`);

  showInfo(
    'Promise State : Fulfilled',

    'The Promise completed successfully and returned data.',

    '<div class="status success">✅ Fulfilled</div>',
  );

  showConsole('Connecting to Server...');

  try {
    const result = await loginAPI(true);

    showConsole(`Login Successful

User : ${result.user}

Role : ${result.role}`);
  } catch (error) {
    showConsole(error);
  }

  await delay(3000);

  // ======================================
  // Rejected State
  // ======================================

  activateFeature(2);

  showCode(`loginAPI(false)

.catch(error => {

    console.log(error);

});`);

  showInfo(
    'Promise State : Rejected',

    'The Promise failed because an error occurred.',

    '<div class="status error">❌ Rejected</div>',
  );

  showConsole('Connecting to Server...');

  try {
    await loginAPI(false);
  } catch (error) {
    showConsole(`Login Failed

${error}`);
  }

  await delay(3000);

  // ======================================
  // Promise Chaining
  // ======================================

  activateFeature(3);

  showCode(`loginAPI(true)

.then(user => {

    return "Welcome " + user.user;

})

.then(message => {

    console.log(message);

})

.catch(error => {

    console.log(error);

})

.finally(() => {

    console.log("Finished");

});`);

  showInfo(
    'Promise Chaining',

    'Promises can be chained using .then(). Errors are handled with .catch() and cleanup code runs inside .finally().',
  );

  showConsole(`Connecting...

Loading Profile...

Loading Dashboard...

Welcome Subhash

Finished`);

  await delay(3500);

  // ======================================
  // Final Summary
  // ======================================

  showCode(`Promise Flow

Pending

↓

Fulfilled / Rejected

↓

.then()

↓

.catch()

↓

.finally()`);

  showInfo(
    'Congratulations 🎉',

    'You have completed JavaScript Promises.',
  );

  showConsole(`Topics Covered

✔ Promise

✔ Pending

✔ Fulfilled

✔ Rejected

✔ resolve()

✔ reject()

✔ then()

✔ catch()

✔ finally()

✔ Promise Chaining

Completed Successfully.`);

  runBtn.disabled = false;
}

runBtn.addEventListener('click', runVisualizer);
