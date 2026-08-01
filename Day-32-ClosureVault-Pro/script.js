// ===========================================
// Day 32
// ClosureVault Pro
// Hoisting • Scope • Lexical Environment • Closures
// ===========================================

const runBtn = document.getElementById('runBtn');

const memoryBox = document.getElementById('memoryBox');

const consoleBox = document.getElementById('consoleBox');

const scopeBox = document.getElementById('scopeBox');

const concepts = document.querySelectorAll('.concept');

// -----------------------------

// Utility Functions

// -----------------------------

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function log(message) {
  consoleBox.innerHTML += message + '\n';
}

function clearConsole() {
  consoleBox.innerHTML = '';
}

function activate(index) {
  concepts.forEach((item) => item.classList.remove('active'));

  concepts[index].classList.add('active');
}

function updateMemory(html) {
  memoryBox.innerHTML = html;
}

function addScope(name) {
  const div = document.createElement('div');

  div.className = 'scope';

  div.textContent = name;

  scopeBox.appendChild(div);
}

function resetScope() {
  scopeBox.innerHTML = `

    <div class="scope global">

        Global Scope

    </div>

    `;
}

// -----------------------------

// Closure Example

// -----------------------------

function createCounter() {
  let count = 0;

  return function () {
    count++;

    return count;
  };
}

// -----------------------------

// Main Animation

// -----------------------------

async function runDemo() {
  runBtn.disabled = true;

  clearConsole();

  resetScope();

  // -----------------

  // Hoisting

  // -----------------

  activate(0);

  log('Topic : Hoisting\n');

  updateMemory(`

    <strong>Memory Phase</strong>

    <hr>

    course = undefined

    <br><br>

    greet() → Function

    `);

  await sleep(2500);

  log('Variables are hoisted as undefined.');

  log('Functions are completely hoisted.');

  await sleep(2500);

  // -----------------

  // Scope

  // -----------------

  activate(1);

  log('\n');

  log('Topic : Scope\n');

  addScope('Function Scope');

  await sleep(1800);

  addScope('Block Scope');

  await sleep(1800);

  log('Global Scope');

  log('Function Scope');

  log('Block Scope');

  // -----------------

  // Lexical Environment

  // -----------------

  activate(2);

  await sleep(2000);

  log('\n');

  log('Topic : Lexical Environment\n');

  updateMemory(`

    <strong>Outer Variable</strong>

    <hr>

    username = "Subhash"

    <br><br>

    <strong>Inner Function</strong>

    <hr>

    Can access username

    `);

  await sleep(2500);

  log('Inner function accessed outer variable.');

  // -----------------

  // Closures

  // -----------------

  activate(3);

  await sleep(2000);

  log('\n');

  log('Topic : Closures\n');

  const counter = createCounter();

  log('Counter : ' + counter());

  await sleep(1200);

  log('Counter : ' + counter());

  await sleep(1200);

  log('Counter : ' + counter());

  await sleep(1200);

  log('\nClosure preserved count value.');

  updateMemory(`

    <strong>Closure Memory</strong>

    <hr>

    count = 3

    <br><br>

    The inner function remembers

    its outer variable even after

    execution is completed.

    `);

  runBtn.disabled = false;
}

runBtn.addEventListener(
  'click',

  runDemo,
);
