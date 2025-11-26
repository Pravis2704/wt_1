// script.js - simple validation and real-time feedback

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');

  const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    age: document.getElementById('age'),
    phone: document.getElementById('phone'),
  };

  const errors = {
    nameError: document.getElementById('nameError'),
    emailError: document.getElementById('emailError'),
    passwordError: document.getElementById('passwordError'),
    confirmPasswordError: document.getElementById('confirmPasswordError'),
    ageError: document.getElementById('ageError'),
    phoneError: document.getElementById('phoneError'),
  };

  const successMessage = document.getElementById('successMessage');

  // small helper functions
  function showError(fieldErrorElem, message) {
    fieldErrorElem.textContent = message;
  }
  function clearError(fieldErrorElem) {
    fieldErrorElem.textContent = '';
  }

  function isEmailValid(email) {
    // simple, practical regex (not perfect but fine for client-side)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isPhoneValid(phone) {
    // allow only 10 digits
    return /^\d{10}$/.test(phone);
  }

  function validateAll() {
    let valid = true;
    // name
    if (!fields.name.value.trim() || fields.name.value.trim().length < 2) {
      showError(errors.nameError, 'Please enter your full name (min 2 characters).');
      valid = false;
    } else {
      clearError(errors.nameError);
    }

    // email
    if (!fields.email.value.trim()) {
      showError(errors.emailError, 'Email is required.');
      valid = false;
    } else if (!isEmailValid(fields.email.value.trim())) {
      showError(errors.emailError, 'Enter a valid email address.');
      valid = false;
    } else {
      clearError(errors.emailError);
    }

    // password
    if (!fields.password.value) {
      showError(errors.passwordError, 'Password is required.');
      valid = false;
    } else if (fields.password.value.length < 6) {
      showError(errors.passwordError, 'Password must be at least 6 characters.');
      valid = false;
    } else {
      clearError(errors.passwordError);
    }

    // confirm password
    if (!fields.confirmPassword.value) {
      showError(errors.confirmPasswordError, 'Please confirm your password.');
      valid = false;
    } else if (fields.confirmPassword.value !== fields.password.value) {
      showError(errors.confirmPasswordError, 'Passwords do not match.');
      valid = false;
    } else {
      clearError(errors.confirmPasswordError);
    }

    // age
    const ageVal = Number(fields.age.value);
    if (!fields.age.value) {
      showError(errors.ageError, 'Age is required.');
      valid = false;
    } else if (!Number.isFinite(ageVal) || ageVal < 18 || ageVal > 100) {
      showError(errors.ageError, 'Age must be a number between 18 and 100.');
      valid = false;
    } else {
      clearError(errors.ageError);
    }

    // phone
    if (!fields.phone.value) {
      showError(errors.phoneError, 'Phone is required.');
      valid = false;
    } else if (!isPhoneValid(fields.phone.value.trim())) {
      showError(errors.phoneError, 'Enter a valid 10-digit phone number (digits only).');
      valid = false;
    } else {
      clearError(errors.phoneError);
    }

    return valid;
  }

  // real-time: validate fields when user types or leaves field
  Object.values(fields).forEach((input) => {
    input.addEventListener('input', () => {
      // quick partial validation for each field
      // we call validateAll for simplicity (small form)
      validateAll();
      successMessage.textContent = '';
    });
  });

  // submit handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successMessage.textContent = '';

    const ok = validateAll();
    if (!ok) {
      successMessage.textContent = '';
      return;
    }

    // at this point data is valid client-side.
    // In real app: send to server (fetch / XHR)
    const data = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      age: Number(fields.age.value),
      phone: fields.phone.value.trim(),
    };

    // For demo, just show a success message and reset (don't show password)
    successMessage.textContent = `Account created for ${data.name}. (Demo only — no server call made.)`;
    form.reset();
    // clear visible errors
    Object.values(errors).forEach(clearError);
  });
});
