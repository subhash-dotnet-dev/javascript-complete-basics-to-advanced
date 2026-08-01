// ======================================
// Day 10 - Loops in JavaScript
// ======================================

document.getElementById('btn').addEventListener('click', function () {
  console.log('----- For Loop -----');

  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }

  console.log('----- While Loop -----');

  let j = 1;

  while (j <= 5) {
    console.log(j);

    j++;
  }

  console.log('----- Do While Loop -----');

  let k = 1;

  do {
    console.log(k);

    k++;
  } while (k <= 5);

  alert('Check the Console for Loop Output.');
});
