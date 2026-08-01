// ==========================================
// Day 37 - AsyncFlow Pro
// Synchronous vs Asynchronous JavaScript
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

function showInfo(title, description) {
  infoBox.innerHTML = `
        <h3>${title}</h3>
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
  // Synchronous JavaScript
  // ======================================

  activateFeature(0);

  showCode(`console.log("Start");

console.log("Learning JavaScript");

console.log("End");`);

  showInfo(
    'Synchronous JavaScript',
    'Synchronous code executes line by line. JavaScript waits for each statement to finish before moving to the next.',
  );

  showConsole(`Executing...

Start`);

  await delay(1200);

  showConsole(`Executing...

Start

Learning JavaScript`);

  await delay(1200);

  showConsole(`Executing...

Start

Learning JavaScript

End`);

  await delay(2500);

  // ======================================
  // setTimeout()
  // ======================================

  activateFeature(1);

  showCode(`console.log("Start");

setTimeout(() => {

    console.log("Executed after 2 Seconds");

}, 2000);

console.log("End");`);

  showInfo(
    'setTimeout()',
    'setTimeout() schedules a function to execute after a specified delay without blocking the execution flow.',
  );

  showConsole(`Start

Waiting for 2 Seconds...

End`);

  await delay(2200);

  showConsole(`Start

Waiting for 2 Seconds...

End

Executed after 2 Seconds`);

  await delay(2500);

  // ======================================
  // setInterval()
  // ======================================

  activateFeature(2);

  showCode(`let count = 1;

const timer = setInterval(() => {

    console.log("Tick", count);

    count++;

    if(count > 5){

        clearInterval(timer);

    }

},1000);`);

  showInfo(
    'setInterval()',
    'setInterval() repeatedly executes a function after a fixed time interval until it is stopped.',
  );

  let intervalOutput = 'Timer Started\n';

  showConsole(intervalOutput);

  for (let i = 1; i <= 5; i++) {
    await delay(1000);

    intervalOutput += `\nTick ${i}`;

    showConsole(intervalOutput);
  }

  intervalOutput += '\n\nTimer Stopped';

  showConsole(intervalOutput);

  await delay(2500);

  // ======================================
  // Callback Function
  // ======================================

  activateFeature(3);

  showCode(`function greet(name, callback){

    console.log("Hello " + name);

    callback();

}

function finished(){

    console.log("Learning Completed");

}

greet("Subhash", finished);`);

  showInfo(
    'Callback Function',
    'A callback is a function passed as an argument to another function and executed later.',
  );

  showConsole(`Hello Subhash

Executing Callback...

Learning Completed`);

  await delay(2500);

  // ======================================
  // Event Loop Summary
  // ======================================

  showCode(`Execution Flow

Call Stack

↓

Web APIs

↓

Callback Queue

↓

Event Loop

↓

Call Stack`);

  showInfo(
    'JavaScript Event Loop',
    'The Event Loop continuously checks whether the Call Stack is empty. If it is, callbacks from the Callback Queue are moved to the Call Stack for execution.',
  );

  showConsole(`Execution Completed ✔

Topics Covered

✔ Synchronous Code

✔ setTimeout()

✔ setInterval()

✔ Callback Function

✔ Event Loop (Basic)

Congratulations 🎉`);

  runBtn.disabled = false;
}

runBtn.addEventListener('click', runDemo);
