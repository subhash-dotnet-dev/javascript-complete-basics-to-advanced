// ==========================================
// Day 34 - ArrowLab Pro
// Arrow Functions • Default Parameters
// Rest Parameters • ES6
// ==========================================

// DOM Elements

const runBtn = document.getElementById('runBtn');
const codeBox = document.getElementById('codeBox');
const consoleBox = document.getElementById('consoleBox');
const infoBox = document.getElementById('infoBox');
const topics = document.querySelectorAll('.topic');

// ==========================================
// Utility Functions
// ==========================================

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
  topics.forEach((topic) => topic.classList.remove('active'));

  topics[index].classList.add('active');
}

function showCode(code) {
  codeBox.textContent = code;
}

function showInfo(title, description) {
  infoBox.innerHTML = `
        <h3>${title}</h3>
        <p>${description}</p>
    `;
}

// ==========================================
// Traditional Function
// ==========================================

function add(a, b) {
  return a + b;
}

// ==========================================
// Arrow Function
// ==========================================

const addArrow = (a, b) => a + b;

// ==========================================
// Default Parameters
// ==========================================

function welcome(name = 'Guest') {
  return `Welcome ${name}`;
}

// ==========================================
// Rest Parameters
// ==========================================

function totalMarks(...marks) {
  return marks.reduce((sum, mark) => sum + mark, 0);
}

// ==========================================
// Bonus
// ==========================================

const employee = {
  name: 'Subhash',

  normalFunction: function () {
    return this.name;
  },

  arrowFunction: () => {
    return this;
  },
};

// ==========================================
// Main Visualizer
// ==========================================

async function runDemo() {
  runBtn.disabled = true;

  clearConsole();

  // -------------------------
  // Arrow Functions
  // -------------------------

  activate(0);

  showInfo(
    'Arrow Functions',
    'Arrow Functions provide a shorter syntax for writing functions and are widely used in modern JavaScript.',
  );

  showCode(`function add(a, b){

    return a + b;

}

const addArrow = (a, b) => a + b;

console.log(add(10,20));

console.log(addArrow(10,20));`);

  await sleep(2000);

  log('===== Arrow Function =====');
  log('Traditional : ' + add(10, 20));
  log('Arrow : ' + addArrow(10, 20));

  await sleep(2500);

  // -------------------------
  // Default Parameters
  // -------------------------

  activate(1);

  showInfo(
    'Default Parameters',
    'Default Parameters automatically assign a value when no argument is passed.',
  );

  showCode(`function welcome(name = "Guest"){

    return \`Welcome \${name}\`;

}

console.log(welcome());

console.log(welcome("Subhash"));`);

  await sleep(2000);

  log('');
  log('===== Default Parameters =====');
  log(welcome());
  log(welcome('Subhash'));

  await sleep(2500);

  // -------------------------
  // Rest Parameters
  // -------------------------

  activate(2);

  showInfo(
    'Rest Parameters',
    'Rest Parameters collect multiple arguments into a single array.',
  );

  showCode(`function totalMarks(...marks){

    return marks.reduce(

        (sum, mark)=>sum+mark,

        0

    );

}

console.log(

totalMarks(80,90,95)

);`);

  await sleep(2000);

  log('');
  log('===== Rest Parameters =====');
  log('Total = ' + totalMarks(80, 90, 95));

  await sleep(2500);

  // -------------------------
  // Bonus
  // -------------------------

  showInfo(
    'Arrow Function & this',
    "Arrow Functions do not have their own 'this'. They inherit it from the surrounding scope.",
  );

  showCode(`const employee={

    name:"Subhash",

    normalFunction(){

        return this.name;

    },

    arrowFunction:()=>{

        return this;

    }

};`);

  await sleep(2000);

  log('');
  log('===== Bonus =====');
  log('Normal Function : ' + employee.normalFunction());

  log('Arrow Function :');

  console.log(employee.arrowFunction());

  log('Check browser console for Arrow Function output.');

  await sleep(1500);

  log('');
  log('✅ Day 34 Demonstration Completed.');

  runBtn.disabled = false;
}

runBtn.addEventListener('click', runDemo);
