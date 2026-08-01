// ========================================
// Day 11 - Break & Continue
// ========================================

document.getElementById('btn').addEventListener('click', function () {
  console.log('----- break Statement -----');

  for (let i = 1; i <= 10; i++) {
    if (i === 6) {
      break;
    }

    console.log(i);
  }

  console.log('----- continue Statement -----');

  for (let j = 1; j <= 10; j++) {
    if (j === 6) {
      continue;
    }

    console.log(j);
  }

  alert('Check the Console Output.');
});
