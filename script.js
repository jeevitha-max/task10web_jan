
const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

function showError(input, message) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error");
  input.className = "error-input";
  error.textContent = message;
}

function showSuccess(input) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error");
  input.className = "success";
  error.textContent = "";
}

function checkName() {
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    return false;
  }
  showSuccess(nameInput);
  return true;
}

function checkEmail() {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(emailInput.value)) {
    showError(emailInput, "Enter valid email");
    return false;
  }
  showSuccess(emailInput);
  return true;
}

function checkPassword() {
  if (passwordInput.value.length < 6) {
    showError(passwordInput, "Password must be at least 6 characters");
    return false;
  }
  showSuccess(passwordInput);
  return true;
}

function checkConfirmPassword() {
  if (confirmPasswordInput.value !== passwordInput.value) {
    showError(confirmPasswordInput, "Passwords do not match");
    return false;
  }
  showSuccess(confirmPasswordInput);
  return true;
}

form.addEventListener("submit", function(e) {
  e.preventDefault();
  if (checkName() & checkEmail() & checkPassword() & checkConfirmPassword()) {
    alert("Registration Successful!");
    form.reset();
  }
});

nameInput.addEventListener("keyup", checkName);
emailInput.addEventListener("keyup", checkEmail);
passwordInput.addEventListener("keyup", checkPassword);
confirmPasswordInput.addEventListener("keyup", checkConfirmPassword);
