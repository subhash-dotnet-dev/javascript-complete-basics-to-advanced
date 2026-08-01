// ==========================================
// Day 40 - API Master Pro
// CRUD Operations with Fetch API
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
// GET Employees
// ==========================================

async function getEmployee() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

  if (!response.ok) {
    throw new Error('GET Request Failed');
  }

  return await response.json();
}

// ==========================================
// POST Employee
// ==========================================

async function createEmployee() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users', {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      name: 'Subhash Yadav',

      role: '.NET Full Stack Developer',
    }),
  });

  return await response.json();
}

// ==========================================
// PUT Employee
// ==========================================

async function updateEmployee() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1', {
    method: 'PUT',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      id: 1,

      name: 'Subhash Yadav',

      role: 'Senior .NET Developer',
    }),
  });

  return await response.json();
}

// ==========================================
// DELETE Employee
// ==========================================

async function deleteEmployee() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1', {
    method: 'DELETE',
  });

  return response.ok;
}

// ==========================================
// Main Dashboard
// ==========================================

async function runDashboard() {
  runBtn.disabled = true;

  // ======================================
  // GET
  // ======================================

  activateFeature(0);

  showCode(`const response = await fetch(url);

const employee = await response.json();`);

  showInfo(
    'GET Request',

    'Fetching employee information from server.',

    '<div class="status get">📥 GET</div>',
  );

  showConsole('Loading Employee Data...');

  await delay(2000);

  try {
    const employee = await getEmployee();

    showConsole(
      `Employee Loaded Successfully

ID      : ${employee.id}

Name    : ${employee.name}

Email   : ${employee.email}

Phone   : ${employee.phone}

Website : ${employee.website}`,
    );
  } catch (error) {
    showConsole(error.message);
  }

  await delay(3000);

  // ======================================
  // POST
  // ======================================

  activateFeature(1);

  showCode(`await fetch(url,{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(data)

});`);

  showInfo(
    'POST Request',

    'Creating a new employee record.',

    '<div class="status post">➕ POST</div>',
  );

  showConsole('Creating Employee...');

  await delay(1800);

  const newEmployee = await createEmployee();

  showConsole(
    `Employee Created Successfully

ID : ${newEmployee.id}

Name : ${newEmployee.name}

Role : ${newEmployee.role}`,
  );

  await delay(3000);

  // ======================================
  // PUT
  // ======================================

  activateFeature(2);

  showCode(`await fetch(url,{

method:"PUT",

body:JSON.stringify(updatedData)

});`);

  showInfo(
    'PUT Request',

    'Updating employee information.',

    '<div class="status put">✏ PUT</div>',
  );

  showConsole('Updating Employee...');

  await delay(1800);

  const updatedEmployee = await updateEmployee();

  showConsole(
    `Employee Updated Successfully

Name : ${updatedEmployee.name}

Role : ${updatedEmployee.role}`,
  );

  await delay(3000);

  // ======================================
  // DELETE
  // ======================================

  activateFeature(3);

  showCode(`await fetch(url,{

method:"DELETE"

});`);

  showInfo(
    'DELETE Request',

    'Removing employee record.',

    '<div class="status delete">🗑 DELETE</div>',
  );

  showConsole('Deleting Employee...');

  await delay(1800);

  const deleted = await deleteEmployee();

  if (deleted) {
    showConsole(
      `Employee Deleted Successfully

Record Removed From Database`,
    );
  } else {
    showConsole('Delete Failed');
  }

  await delay(2500);

  // ======================================
  // Summary
  // ======================================

  showCode(`CRUD Operations

GET

POST

PUT

DELETE

Completed Successfully`);

  showInfo(
    'Congratulations 🎉',

    'You have completed the CRUD Operations project using Fetch API and Async/Await.',
  );

  showConsole(
    `Topics Covered

✔ GET Request

✔ POST Request

✔ PUT Request

✔ DELETE Request

✔ Fetch API

✔ Async/Await

✔ JSON

✔ Headers

✔ Body

✔ Error Handling

✔ CRUD Operations

Project Completed Successfully.`,
  );

  runBtn.disabled = false;
}

runBtn.addEventListener('click', runDashboard);
