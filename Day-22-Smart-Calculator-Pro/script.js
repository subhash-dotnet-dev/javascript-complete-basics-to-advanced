// ======================================
// Day 22
// Smart Calculator Pro
// ======================================

const display = document.getElementById('display');

const buttons = document.querySelectorAll('button');

let expression = '';

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'C') {
      expression = '';

      display.value = '';
    } else if (value === '←') {
      expression = expression.slice(0, -1);

      display.value = expression;
    } else if (value === '=') {
      try {
        expression = eval(expression).toString();

        display.value = expression;
      } catch {
        display.value = 'Error';

        expression = '';
      }
    } else {
      expression += value;

      display.value = expression;
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (/[0-9+\-*/.=]/.test(event.key)) {
    const btn = [...buttons].find((b) => b.textContent === event.key);

    if (btn) {
      btn.click();
    }
  }

  if (event.key === 'Enter') {
    document.querySelector('.equal').click();
  }

  if (event.key === 'Backspace') {
    document.querySelector('.operator:nth-child(4)').click();
  }
});
