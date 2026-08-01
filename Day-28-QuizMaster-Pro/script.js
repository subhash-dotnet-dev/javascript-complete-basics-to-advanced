// =====================================
// Day 28
// QuizMaster Pro
// =====================================

const quiz = [
  {
    question: 'Which language runs inside the browser?',

    options: ['C#', 'Java', 'JavaScript', 'Python'],

    answer: 2,
  },

  {
    question: 'Which keyword declares a constant?',

    options: ['var', 'const', 'let', 'static'],

    answer: 1,
  },

  {
    question: 'Which method prints output?',

    options: ['print()', 'echo()', 'console.log()', 'write()'],

    answer: 2,
  },

  {
    question: 'JavaScript is mainly used for?',

    options: ['Database', 'Frontend', 'Operating System', 'Compiler'],

    answer: 1,
  },

  {
    question: 'Which symbol starts an array?',

    options: ['{', '(', '[', '<'],

    answer: 2,
  },
];

let current = 0;

let score = 0;

let selected = -1;

const question = document.getElementById('question');

const options = document.getElementById('options');

const nextBtn = document.getElementById('nextBtn');

const questionNo = document.getElementById('questionNo');

const timer = document.getElementById('timer');

function loadQuestion() {
  selected = -1;

  questionNo.textContent = `Question ${current + 1} / ${quiz.length}`;

  question.textContent = quiz[current].question;

  options.innerHTML = '';

  quiz[current].options.forEach((item, index) => {
    const div = document.createElement('div');

    div.className = 'option';

    div.textContent = item;

    div.onclick = () => {
      document
        .querySelectorAll('.option')
        .forEach((x) => x.classList.remove('selected'));

      div.classList.add('selected');

      selected = index;
    };

    options.appendChild(div);
  });
}

nextBtn.onclick = () => {
  if (selected === quiz[current].answer) {
    score++;
  }

  current++;

  if (current < quiz.length) {
    loadQuestion();
  } else {
    document.querySelector('.quiz-card').innerHTML = `

<div class="badge">🏆 COMPLETED</div>

<h1>Quiz Finished</h1>

<h2 style="color:#FFD700;margin-top:20px;">

Score : ${score} / ${quiz.length}

</h2>

`;
  }
};

loadQuestion();

let seconds = 20;

setInterval(() => {
  seconds--;

  timer.textContent = `${seconds}s`;

  if (seconds === 0) {
    seconds = 20;
  }
}, 1000);
