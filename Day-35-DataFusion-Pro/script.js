// ======================================
// Day 35 - DataFusion Pro
// Spread Operator & Destructuring
// ======================================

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

function showInfo(title, description) {
  infoBox.innerHTML = `
        <h3>${title}</h3>
        <br>
        <p>${description}</p>
    `;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ==============================
// Main Visualizer
// ==============================

async function runDemo() {
  runBtn.disabled = true;

  // ======================================
  // Spread Operator
  // ======================================

  activateFeature(0);

  showCode(`const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express"];

const skills = [...frontend, ...backend];

console.log(skills);`);

  showInfo(
    'Spread Operator (...)',
    'The Spread Operator expands arrays or objects into individual elements. It is mainly used for copying arrays, merging arrays, passing arguments, and cloning objects.',
  );

  const frontend = ['HTML', 'CSS', 'JavaScript'];
  const backend = ['Node.js', 'Express'];

  const skills = [...frontend, ...backend];

  showConsole(
    `===== Spread Operator =====

Frontend Skills
${frontend.join(', ')}

Backend Skills
${backend.join(', ')}

Merged Skills
${skills.join(', ')}`,
  );

  await delay(3500);

  // ======================================
  // Array Destructuring
  // ======================================

  activateFeature(1);

  showCode(`const skills = [
    "HTML",
    "CSS",
    "JavaScript"
];

const [first, second, third] = skills;

console.log(first);
console.log(second);
console.log(third);`);

  showInfo(
    'Array Destructuring',
    'Array Destructuring allows us to extract array values into separate variables using a clean and readable syntax.',
  );

  const [first, second, third] = frontend;

  showConsole(
    `===== Array Destructuring =====

First Skill  : ${first}

Second Skill : ${second}

Third Skill  : ${third}`,
  );

  await delay(3500);

  // ======================================
  // Object Destructuring
  // ======================================

  activateFeature(2);

  showCode(`const student = {

    name: "Subhash",

    role: ".NET Full Stack Developer",

    city: "Hyderabad"

};

const { name, role, city } = student;

console.log(name);
console.log(role);
console.log(city);`);

  showInfo(
    'Object Destructuring',
    'Object Destructuring extracts properties from an object into individual variables using property names.',
  );

  const student = {
    name: 'Subhash',
    role: '.NET Full Stack Developer',
    city: 'Hyderabad',
  };

  const { name, role, city } = student;

  showConsole(
    `===== Object Destructuring =====

Name : ${name}

Role : ${role}

City : ${city}`,
  );

  await delay(3500);

  // ======================================
  // Bonus Example
  // ======================================

  showCode(`const original = [10,20,30];

const copied = [...original];

copied.push(40);

console.log(original);

console.log(copied);`);

  showInfo(
    'Copy Array using Spread Operator',
    'The Spread Operator creates a new copy of an array. Changes made to the copied array do not affect the original array.',
  );

  const original = [10, 20, 30];
  const copied = [...original];

  copied.push(40);

  showConsole(
    `===== Copy Array =====

Original Array

${original.join(', ')}

Copied Array

${copied.join(', ')}

Original array remains unchanged.`,
  );

  runBtn.disabled = false;
}

runBtn.addEventListener('click', runDemo);
