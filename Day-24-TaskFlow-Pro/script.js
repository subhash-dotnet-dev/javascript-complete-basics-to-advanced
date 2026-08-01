// =======================================
// Day 24
// TaskFlow Pro
// =======================================

const taskInput = document.getElementById('taskInput');

const addBtn = document.getElementById('addBtn');

const taskList = document.getElementById('taskList');

const totalTask = document.getElementById('totalTask');

const completedTask = document.getElementById('completedTask');

let completed = 0;

function updateCounter() {
  totalTask.textContent = taskList.children.length;

  completedTask.textContent = completed;
}

addBtn.addEventListener('click', () => {
  const task = taskInput.value.trim();

  if (task === '') return;

  const li = document.createElement('li');

  li.innerHTML = `

<span>${task}</span>

<div class="actions">

<button class="done">✔</button>

<button class="edit">✏</button>

<button class="delete">🗑</button>

</div>

`;

  taskList.appendChild(li);

  taskInput.value = '';

  updateCounter();

  li.querySelector('.done').onclick = () => {
    li.querySelector('span').classList.toggle('completed');

    if (li.querySelector('span').classList.contains('completed')) {
      completed++;
    } else {
      completed--;
    }

    updateCounter();
  };

  li.querySelector('.edit').onclick = () => {
    const updated = prompt('Edit Task', li.querySelector('span').textContent);

    if (updated) {
      li.querySelector('span').textContent = updated;
    }
  };

  li.querySelector('.delete').onclick = () => {
    if (li.querySelector('span').classList.contains('completed')) {
      completed--;
    }

    li.remove();

    updateCounter();
  };
});
