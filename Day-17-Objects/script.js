// ======================================
// Day 17 - Objects in JavaScript
// ======================================

const btn = document.getElementById('btn');

const output = document.getElementById('output');

btn.addEventListener('click', () => {
  const developer = {
    name: 'Subhash Yadav',

    role: '.NET Full Stack Developer',

    location: 'Hyderabad',

    skills: ['HTML', 'CSS', 'JavaScript', 'ASP.NET Core'],

    greet() {
      return 'Welcome to My JavaScript Journey 🚀';
    },
  };

  output.innerHTML = `

    <h3 style="color:#FFD700;">Developer Object</h3>

    <p><strong>Name :</strong> ${developer.name}</p>

    <p><strong>Role :</strong> ${developer.role}</p>

    <p><strong>Location :</strong> ${developer['location']}</p>

    <p><strong>Skills :</strong> ${developer.skills.join(', ')}</p>

    <p><strong>Method :</strong> ${developer.greet()}</p>

    `;

  console.clear();

  console.log(developer);

  console.table(developer.skills);
});
