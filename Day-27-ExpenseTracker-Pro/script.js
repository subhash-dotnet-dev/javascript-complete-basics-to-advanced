// =====================================
// Day 27
// ExpenseTracker Pro
// =====================================

const title = document.getElementById('title');

const amount = document.getElementById('amount');

const type = document.getElementById('type');

const list = document.getElementById('list');

const balance = document.getElementById('balance');

const income = document.getElementById('income');

const expense = document.getElementById('expense');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

render();

document.getElementById('addBtn').onclick = () => {
  if (title.value === '' || amount.value === '') return;

  transactions.push({
    title: title.value,

    amount: Number(amount.value),

    type: type.value,
  });

  save();

  title.value = '';

  amount.value = '';
};

function save() {
  localStorage.setItem('transactions', JSON.stringify(transactions));

  render();
}

function render() {
  list.innerHTML = '';

  let inc = 0;

  let exp = 0;

  transactions.forEach((item, index) => {
    item.type === 'income' ? (inc += item.amount) : (exp += item.amount);

    const div = document.createElement('div');

    div.className = `transaction ${item.type}`;

    div.innerHTML = `

<div>

<strong>${item.title}</strong>

<br>

₹${item.amount}

</div>

<button onclick="removeTransaction(${index})">

Delete

</button>

`;

    list.appendChild(div);
  });

  income.textContent = `₹${inc}`;

  expense.textContent = `₹${exp}`;

  balance.textContent = `₹${inc - exp}`;
}

function removeTransaction(index) {
  transactions.splice(index, 1);

  save();
}
