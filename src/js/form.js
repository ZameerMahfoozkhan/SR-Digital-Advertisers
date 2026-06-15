/* Form validation & submission */

import { showToast } from './utils.js';

export function initForms() {
  const forms = document.querySelectorAll('[data-form]');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      let isValid = true;
      const inputs = form.querySelectorAll('[required]');

      inputs.forEach(input => {
        clearError(input);

        if (!input.value.trim()) {
          showError(input, 'This field is required');
          isValid = false;
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
          showError(input, 'Please enter a valid email');
          isValid = false;
        } else if (input.type === 'tel' && !isValidPhone(input.value)) {
          showError(input, 'Please enter a valid phone number');
          isValid = false;
        }
      });

      if (isValid) {
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="spinner" style="width:20px;height:20px;border-width:2px;"></span>';
        btn.disabled = true;

        // Simulate submission
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
          form.reset();
          showToast('Thank you! We\'ll get back to you within 24 hours.', 'success');
        }, 1500);
      }
    });

    // Clear errors on input
    form.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('input', () => clearError(input));
    });
  });
}

function showError(input, message) {
  input.classList.add('error');
  input.style.borderColor = 'var(--danger)';
  const error = document.createElement('div');
  error.className = 'form-error';
  error.textContent = message;
  input.parentNode.appendChild(error);
}

function clearError(input) {
  input.classList.remove('error');
  input.style.borderColor = '';
  const error = input.parentNode.querySelector('.form-error');
  if (error) error.remove();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[\+]?[\d\s\-()]{7,15}$/.test(phone);
}
