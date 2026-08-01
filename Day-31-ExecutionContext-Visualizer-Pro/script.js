// ============================================
// Day 31
// Execution Context Visualizer Pro
// ============================================

// DOM Elements

const startBtn = document.getElementById('startBtn');

const stack = document.getElementById('stack');

const memoryBox = document.getElementById('memoryBox');

const consoleBox = document.getElementById('consoleBox');

const flowSteps = document.querySelectorAll('.flow-step');

// ----------------------------
// Utility Functions
// ----------------------------

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clearConsole() {
  consoleBox.innerHTML = '';
}

function log(message) {
  consoleBox.innerHTML += message + '\n';
}

function updateMemory(html) {
  memoryBox.innerHTML = html;
}

function clearStack() {
  stack.innerHTML = `
        <div class="stack-item">
            Global()
        </div>
    `;
}

function pushStack(name) {
  const div = document.createElement('div');

  div.className = 'stack-item';

  div.textContent = name;

  stack.prepend(div);
}

function popStack() {
  const items = stack.querySelectorAll('.stack-item');

  if (items.length > 1) {
    items[0].remove();
  }
}

function activateStep(index) {
  flowSteps.forEach((step) => step.classList.remove('active'));

  flowSteps[index].classList.add('active');
}

// ----------------------------
// Demo Functions
// ----------------------------

function greet() {
  let message = 'Hello JavaScript';

  return message;
}

function calculate() {
  let total = 100 + 200;

  return total;
}

// ----------------------------
// Main Animation
// ----------------------------

async function startVisualization() {
  startBtn.disabled = true;

  clearConsole();

  clearStack();

  updateMemory('<p>Preparing Memory...</p>');

  // ---------------------
  // Global Execution Context
  // ---------------------

  activateStep(0);

  log('Creating Global Execution Context...');

  await sleep(1500);

  // ---------------------
  // Memory Creation Phase
  // ---------------------

  activateStep(1);

  log('Memory Creation Phase Started...');

  await sleep(1200);

  updateMemory(`

        <strong>Variables</strong>

        <hr>

        user = undefined

        <br>

        score = undefined

        <br><br>

        <strong>Functions</strong>

        <hr>

        greet() → Function

        <br>

        calculate() → Function

    `);

  log('Variables initialized as undefined.');

  log('Functions stored completely.');

  await sleep(2500);

  // ---------------------
  // Execution Phase
  // ---------------------

  activateStep(2);

  log('');

  log('Execution Phase Started...');

  await sleep(1200);

  updateMemory(`

        <strong>Variables</strong>

        <hr>

        user = "Subhash"

        <br>

        score = 100

        <br><br>

        <strong>Functions</strong>

        <hr>

        greet()

        <br>

        calculate()

    `);

  log('Variables received actual values.');

  await sleep(1500);

  // greet()

  log('');

  log('Calling greet()...');

  pushStack('greet()');

  await sleep(2000);

  const message = greet();

  log('Returned : ' + message);

  popStack();

  await sleep(1200);

  // calculate()

  log('');

  log('Calling calculate()...');

  pushStack('calculate()');

  await sleep(2000);

  const total = calculate();

  log('Returned : ' + total);

  popStack();

  await sleep(1200);

  log('');

  log('Program Finished Successfully.');

  activateStep(0);

  startBtn.disabled = false;
}

// ----------------------------
// Event

// ----------------------------

startBtn.addEventListener(
  'click',

  startVisualization,
);
