// ======================================
// Day 14 - JavaScript Scope
// ======================================

// Global Scope

let course = 'JavaScript';

function showScope() {
  // Local Scope

  let student = 'Subhash';

  console.log('Global :', course);

  console.log('Local :', student);

  if (true) {
    // Block Scope

    let topic = 'Scope';

    console.log('Block :', topic);
  }
}

document.getElementById('btn').addEventListener('click', function () {
  showScope();

  alert('Check the Console Output.');
});
