// ======================================
// Day 12 - Functions in JavaScript
// ======================================

function greet(name) {
  return 'Welcome ' + name + ' 🚀';
}

document.getElementById('btn').addEventListener('click', function () {
  let userName = prompt('Enter Your Name');

  let message = greet(userName);

  console.log(message);

  alert(message);
});
