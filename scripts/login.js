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

