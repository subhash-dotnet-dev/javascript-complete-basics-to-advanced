// ======================================
// Day 21
// Smart Form Validation System
// ======================================

const form = document.getElementById('form');

const nameInput = document.getElementById('name');

const emailInput = document.getElementById('email');

const passwordInput = document.getElementById('password');

const status = document.getElementById('status');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  let valid = true;

  validate(
    nameInput,
    nameInput.value.trim().length >= 3,
    'Minimum 3 characters',
  );

  validate(
    emailInput,
    /^\S+@\S+\.\S+$/.test(emailInput.value),
    'Enter a valid email',
  );

  validate(
    passwordInput,
    passwordInput.value.length >= 6,
    'Minimum 6 characters',
  );

  document.querySelectorAll('input').forEach((input) => {
    if (input.classList.contains('error')) {
      valid = false;
    }
  });

  if (valid) {
    status.innerHTML = '✅ Form Validated Successfully';

    status.style.color = '#00ff99';
  } else {
    status.innerHTML = '❌ Please fix validation errors';

    status.style.color = '#ff5555';
  }
});

function validate(input, condition, message) {
  const error = input.nextElementSibling;

  if (condition) {
    input.classList.remove('error');

    input.classList.add('success');

    error.textContent = '';
  } else {
    input.classList.remove('success');

    input.classList.add('error');

    error.textContent = message;
  }
}
