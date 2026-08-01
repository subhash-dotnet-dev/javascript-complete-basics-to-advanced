// ==========================================
// Day 36 - ModuleFlow Pro
// ES6 Modules
// ==========================================

// Import Named Exports

import { showGreeting, calculateSum } from './utils.js';

// Import Default Export

import company from './utils.js';

// Import Data

import { developer, skills } from './data.js';

// ==========================================
// DOM Elements
// ==========================================

const runBtn = document.getElementById('runBtn');
const codeBox = document.getElementById('codeBox');
const consoleBox = document.getElementById('consoleBox');
const infoBox = document.getElementById('infoBox');
const features = document.querySelectorAll('.feature');

// ==========================================
// Helper Functions
// ==========================================

function activate(index) {
  features.forEach((feature) => feature.classList.remove('active'));

  features[index].classList.add('active');
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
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

// ==========================================
// Main Visualizer
// ==========================================

async function runVisualizer() {
  runBtn.disabled = true;

  // ======================================
  // Export
  // ======================================

  activate(0);

  showCode(`// utils.js

export function showGreeting(name){

    return "Welcome " + name;

}

export function calculateSum(a,b){

    return a + b;

}`);

  showInfo(
    'Named Export',
    'Named Export allows us to export multiple functions or variables from a JavaScript file.',
  );

  showConsole(
    `===== utils.js =====

✔ showGreeting()

✔ calculateSum()

Both functions are exported
using Named Export.`,
  );

  await delay(3500);

  // ======================================
  // Import
  // ======================================

  activate(1);

  showCode(`import {

    showGreeting,

    calculateSum

} from "./utils.js";`);

  showInfo(
    'Import',
    'Import allows us to use exported functions and variables from another JavaScript file.',
  );

  showConsole(
    `Greeting

${showGreeting(developer.name)}

Sum Result

10 + 15 = ${calculateSum(10, 15)}`,
  );

  await delay(3500);

  // ======================================
  // Default Export
  // ======================================

  activate(2);

  showCode(`export default function company(){

    return "OpenAI Learning Project";

}

import company from "./utils.js";`);

  showInfo(
    'Default Export',
    'A JavaScript file can have only one default export. It can be imported using any variable name.',
  );

  showConsole(
    `Company

${company()}`,
  );

  await delay(3500);

  // ======================================
  // Named Export Data
  // ======================================

  activate(3);

  showCode(`import {

    developer,

    skills

} from "./data.js";

console.log(developer);

console.log(skills);`);

  showInfo(
    'Import Objects & Arrays',
    'Modules can export arrays, objects, classes, variables, and functions.',
  );

  showConsole(
    `Developer

${developer.name}

${developer.role}

${developer.city}

-----------------------

Skills

${skills.join('\n')}`,
  );

  await delay(3500);

  showInfo(
    'Congratulations 🎉',
    'You have completed the ES6 Modules visualizer.',
  );

  showConsole(
    `✔ Named Export

✔ Default Export

✔ Import

✔ Multiple Files

✔ Modular JavaScript

Completed Successfully.`,
  );

  runBtn.disabled = false;
}

runBtn.addEventListener('click', runVisualizer);
