// ==========================================
// Day 8 - Conditional Statements
// ==========================================

document.getElementById('btn').addEventListener('click', function () {
  let age = Number(prompt('Enter Your Age'));

  if (age >= 18) {
    alert('You are Eligible to Vote ✅');

    console.log('Eligible');
  } else if (age > 0) {
    alert('You are Not Eligible to Vote ❌');

    console.log('Not Eligible');
  } else {
    alert('Please Enter a Valid Age.');

    console.log('Invalid Input');
  }
});
