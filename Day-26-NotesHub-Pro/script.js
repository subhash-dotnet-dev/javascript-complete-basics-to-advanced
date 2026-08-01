// ======================================
// Day 26
// NotesHub Pro
// ======================================

const input = document.getElementById('noteInput');

const addBtn = document.getElementById('addBtn');

const notes = document.getElementById('notes');

const search = document.getElementById('search');

let data = JSON.parse(localStorage.getItem('notes')) || [];

render();

addBtn.onclick = () => {
  if (input.value.trim() === '') return;

  data.push(input.value.trim());

  save();

  input.value = '';
};

function save() {
  localStorage.setItem('notes', JSON.stringify(data));

  render();
}

function render() {
  notes.innerHTML = '';

  data.forEach((note, index) => {
    const div = document.createElement('div');

    div.className = 'note';

    div.innerHTML = `

<span>${note}</span>

<div>

<button onclick="editNote(${index})">✏</button>

<button onclick="deleteNote(${index})">🗑</button>

</div>

`;

    notes.appendChild(div);
  });
}

function editNote(index) {
  const value = prompt('Edit Note', data[index]);

  if (value) {
    data[index] = value;

    save();
  }
}

function deleteNote(index) {
  data.splice(index, 1);

  save();
}

search.onkeyup = () => {
  const keyword = search.value.toLowerCase();

  document.querySelectorAll('.note').forEach((note) => {
    note.style.display = note.innerText.toLowerCase().includes(keyword)
      ? 'flex'
      : 'none';
  });
};
