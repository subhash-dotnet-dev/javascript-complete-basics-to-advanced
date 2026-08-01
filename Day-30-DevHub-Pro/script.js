// =========================================
// Day 30
// DevHub Pro
// Ultimate JavaScript Dashboard
// =========================================

const clock = document.getElementById('clock');

const date = document.getElementById('date');

function updateClock() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString();

  date.textContent = now.toDateString();
}

setInterval(updateClock, 1000);

updateClock();

const taskInput = document.getElementById('taskInput');

const taskList = document.getElementById('tasks');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

render();

document.getElementById('addTask').onclick = () => {
  if (taskInput.value === '') return;

  tasks.push(taskInput.value);

  localStorage.setItem('tasks', JSON.stringify(tasks));

  taskInput.value = '';

  render();
};

function render() {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');

    li.textContent = task;

    taskList.appendChild(li);
  });
}

const note = document.getElementById('note');

note.value = localStorage.getItem('note') || '';

document.getElementById('saveNote').onclick = () => {
  localStorage.setItem('note', note.value);

  alert('Note Saved Successfully!');
};
