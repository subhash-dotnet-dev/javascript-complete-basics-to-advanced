// ===============================
// Day 3 - Variables in JavaScript
// ===============================

// var
var course = 'JavaScript';

// let
let student = 'Subhash';

// const
const year = 2026;

console.log('Course :', course);
console.log('Student :', student);
console.log('Year :', year);

document.getElementById('btn').addEventListener('click', function () {
  alert('Course : ' + course + '\nStudent : ' + student + '\nYear : ' + year);
});
