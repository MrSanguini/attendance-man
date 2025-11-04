// Email validation hint for login and signup forms
const email = document.getElementById('email');
const hint = document.createElement('small');

email.parentNode.appendChild(hint);

email.addEventListener('input', () => {
  const value = email.value.trim();
  const validFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (!validFormat && value !== '') {
    hint.textContent = 'Please enter a valid email (e.g., name@example.com)';
    hint.style.color = '#e53935';
  } else {
    hint.textContent = '';
  }
});

// Password matching for signup
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm');
const matchHint = document.createElement('small');
confirmPassword.parentNode.appendChild(matchHint);

confirmPassword.addEventListener('input', () => {
  if (confirmPassword.value !== password.value) {
    confirmPassword.setCustomValidity('Passwords do not match');
    matchHint.textContent = 'Passwords do not match';
    matchHint.style.color = '#e53935';
  } else {
    confirmPassword.setCustomValidity('');
    matchHint.textContent = '';
  }
});

// Password strength hint for signup
const passwordField = document.getElementById('password');
const strengthText = document.createElement('small');
passwordField.parentNode.appendChild(strengthText);

passwordField.addEventListener('input', () => {
  const val = passwordField.value;
  let strength = 0;

  if (val.length >= 8) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;

  const messages = ['Too weak', 'Weak', 'Okay', 'Strong', 'Very strong'];
  strengthText.textContent = messages[strength];
  strengthText.style.color = ['#e53935','#fb8c00','#fbc02d','#43a047','#00796b'][strength];
});