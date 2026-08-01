// =====================================
// Day 29
// TaskBoard Pro
// =====================================

const input = document.getElementById('taskInput');

const addBtn = document.getElementById('addBtn');

let tasks = JSON.parse(localStorage.getItem('kanban')) || [];

addBtn.onclick = () => {
  if (input.value === '') return;

  tasks.push({
    id: Date.now(),

    text: input.value,

    status: 'todo',
  });

  save();

  input.value = '';
};

function save() {
  localStorage.setItem('kanban', JSON.stringify(tasks));

  render();
}

function render() {
  ['todo', 'progress', 'done'].forEach((id) => {
    document.getElementById(id).innerHTML = '';
  });

  tasks.forEach((task) => {
    const div = document.createElement('div');

    div.className = 'task';

    div.draggable = true;

    div.textContent = task.text;

    div.dataset.id = task.id;

    div.ondragstart = (e) => {
      e.dataTransfer.setData('id', task.id);
    };

    document.getElementById(task.status).appendChild(div);
  });
}

document.querySelectorAll('.task-list').forEach((column) => {
  column.ondragover = (e) => e.preventDefault();

  column.ondrop = (e) => {
    const id = e.dataTransfer.getData('id');

    tasks = tasks.map((task) => {
      if (task.id == id) {
        task.status = column.id;
      }

      return task;
    });

    save();
  };
});

render();
