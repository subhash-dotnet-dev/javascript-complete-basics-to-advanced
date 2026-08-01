// ======================================
// Day 7 - Type Conversion in JavaScript
// ======================================

// Implicit Type Conversion
let result1 = '10' + 5;

// Explicit Type Conversion
let result2 = Number('10') + 5;

console.log('Implicit :', result1);

console.log('Explicit :', result2);

document.getElementById('btn').addEventListener('click', function () {
  alert('Implicit : ' + result1 + '\nExplicit : ' + result2);
});
