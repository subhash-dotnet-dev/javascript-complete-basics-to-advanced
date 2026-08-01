// ======================================
// Day 13 - Function Types
// ======================================

// Function Declaration
function greet(name) {
  return 'Hello ' + name;
}

// Function Expression
const add = function (a, b) {
  return a + b;
};

// Arrow Function
const multiply = (a, b) => a * b;

document.getElementById('btn').addEventListener('click', function () {
  console.log(greet('Subhash'));

  console.log('Addition :', add(10, 20));

  console.log('Multiplication :', multiply(10, 20));

  alert('Check the Console Output.');
});
