// ======================================
// Day 15 - Arrays in JavaScript
// ======================================

// Create an Array

const courses = ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'ASP.NET Core'];

// Select Button

const btn = document.getElementById('btn');

// Button Click Event

btn.addEventListener('click', function () {
  console.clear();

  console.log('========== Array Demo ==========\n');

  console.log('Complete Array :');
  console.log(courses);

  console.log('');

  console.log('First Element :', courses[0]);

  console.log('Second Element :', courses[1]);

  console.log('Third Element :', courses[2]);

  console.log('');

  console.log('Total Elements :', courses.length);

  console.log('');

  console.log('========== Using Loop ==========');

  courses.forEach(function (course, index) {
    console.log(`${index + 1}. ${course}`);
  });

  alert(
    `Array Executed Successfully ✅

Total Courses : ${courses.length}

Check the Console (F12)
to view the complete output.`,
  );

  // Create Output Card

  let oldResult = document.querySelector('.result');

  if (oldResult) {
    oldResult.remove();
  }

  const result = document.createElement('div');

  result.className = 'result';

  result.innerHTML = `

        <h3>📚 Array Output</h3>

        <p><strong>First :</strong> ${courses[0]}</p>

        <p><strong>Second :</strong> ${courses[1]}</p>

        <p><strong>Third :</strong> ${courses[2]}</p>

        <p><strong>Total :</strong> ${courses.length}</p>

    `;

  document.querySelector('.card').appendChild(result);
});
