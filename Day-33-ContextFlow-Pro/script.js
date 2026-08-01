// ===========================================
// Day 33
// ContextFlow Pro
// this • call() • apply() • bind()
// ===========================================

// DOM Elements

const runBtn = document.getElementById('runBtn');
const consoleBox = document.getElementById('consoleBox');
const infoBox = document.getElementById('infoBox');
const contextBox = document.getElementById('contextBox');
const demos = document.querySelectorAll('.demo');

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

function activate(index) {
  demos.forEach((item) => item.classList.remove('active'));
  demos[index].classList.add('active');
}

function showContext(title, color = '#FFD700') {
  contextBox.innerHTML = `
        <div class="context-card"
             style="background:${color};">
             ${title}
        </div>
    `;
}

// ------------------------------------
// Objects
// ------------------------------------

const student = {
  name: 'Subhash',

  course: 'Advanced JavaScript',

  showInfo() {
    return `${this.name} - ${this.course}`;
  },
};

const employee = {
  name: 'Rahul',

  course: 'React.js',
};

// ------------------------------------
// Function for call/apply/bind
// ------------------------------------

function introduce(city, country) {
  return `
Name : ${this.name}

Course : ${this.course}

City : ${city}

Country : ${country}
`;
}

// ------------------------------------
// Main Demo
// ------------------------------------

async function runDemo() {
  runBtn.disabled = true;

  clearConsole();

  // --------------------------------

  // this Keyword

  // --------------------------------

  activate(0);

  showContext('this ➜ student');

  infoBox.innerHTML = `
<b>this Keyword</b>

Inside an object method,
<b>this</b> refers to the current object.
`;

  log('===== this Keyword =====\n');

  await sleep(1800);

  log(student.showInfo());

  await sleep(2500);

  // --------------------------------

  // call()

  // --------------------------------

  activate(1);

  showContext('Context Changed ➜ employee', '#ffb700');

  infoBox.innerHTML = `
<b>call()</b>

Immediately invokes the function
and allows changing the value of <b>this</b>.
`;

  log('\n===== call() =====\n');

  await sleep(1800);

  log(
    introduce.call(
      employee,

      'Hyderabad',

      'India',
    ),
  );

  await sleep(3000);

  // --------------------------------

  // apply()

  // --------------------------------

  activate(2);

  showContext('apply() Context', '#f7d000');

  infoBox.innerHTML = `
<b>apply()</b>

Works like call(),
but accepts arguments as an array.
`;

  log('\n===== apply() =====\n');

  await sleep(1800);

  log(
    introduce.apply(
      employee,

      ['Mumbai', 'India'],
    ),
  );

  await sleep(3000);

  // --------------------------------

  // bind()

  // --------------------------------

  activate(3);

  showContext('bind() ➜ New Function', '#ffcf33');

  infoBox.innerHTML = `
<b>bind()</b>

Returns a new function.

It does not execute immediately.
`;

  log('\n===== bind() =====\n');

  await sleep(1800);

  const newFunction = introduce.bind(
    student,

    'Delhi',

    'India',
  );

  log('New function created...');

  await sleep(1800);

  log(newFunction());

  await sleep(2500);

  log('\nDemo Completed Successfully.');

  runBtn.disabled = false;
}

runBtn.addEventListener(
  'click',

  runDemo,
);
