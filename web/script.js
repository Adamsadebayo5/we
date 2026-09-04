document.addEventListener('DOMContentLoaded', function() {
  // Dropdown toggle functionality
  const dropdowns = document.querySelectorAll('.dropdown');

  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');

    if (toggle) {
      toggle.addEventListener('click', function(event) {
        event.preventDefault();
        event.stopPropagation();

        // Close other dropdowns if any
        dropdowns.forEach(otherDropdown => {
          if (otherDropdown !== dropdown) {
            otherDropdown.classList.remove('active');
          }
        });

        dropdown.classList.toggle('active');
      });
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', function() {
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('active');
    });
  });

  // Signup form validation functionality
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(event) {
      event.preventDefault();
      let isValid = true;

      const fullName = document.getElementById('fullName');
      const email = document.getElementById('email');
      const password = document.getElementById('password');
      const confirmPassword = document.getElementById('confirmPassword');

      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const passwordError = document.getElementById('passwordError');
      const confirmPasswordError = document.getElementById('confirmPasswordError');

      // Function to show error
      function showError(input, errorElement) {
        errorElement.style.display = 'block';
        input.classList.add('invalid');
      }

      // Function to clear error
      function clearError(input, errorElement) {
        errorElement.style.display = 'none';
        input.classList.remove('invalid');
      }

      // Reset errors
      clearError(fullName, nameError);
      clearError(email, emailError);
      clearError(password, passwordError);
      clearError(confirmPassword, confirmPasswordError);

      if (!fullName.value.trim()) {
        showError(fullName, nameError);
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        showError(email, emailError);
        isValid = false;
      }

      if (password.value.length < 6) {
        showError(password, passwordError);
        isValid = false;
      }

      if (password.value !== confirmPassword.value || !confirmPassword.value) {
        showError(confirmPassword, confirmPasswordError);
        isValid = false;
      }

      if (isValid) {
        alert('Sign up successful!');
        this.reset();
      }
    });

    // Clear error feedback dynamically on user input
    const inputs = signupForm.querySelectorAll('input');
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        this.classList.remove('invalid');
        const formGroup = this.closest('.form-group');
        if (formGroup) {
          const errorMsg = formGroup.querySelector('.error-message');
          if (errorMsg) {
            errorMsg.style.display = 'none';
          }
        }
      });
    });
  }
});
