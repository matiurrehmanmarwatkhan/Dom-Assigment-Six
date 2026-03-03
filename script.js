(function () {
  const form = document.getElementById("mainForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const resetBtn = document.getElementById("resetBtn");
  const errorDiv = document.getElementById("errorMessage");

  // helper to clear error message
  function clearError() {
    errorDiv.textContent = "";
  }

  // helper to set error message
  function setError(message) {
    errorDiv.textContent = message;
  }

  //  validation function
  function validateForm() {
    const name = nameInput.value.trim();
    if (name === "") {
      return "Name is required";
    }

    //  Email includes '@'
    const email = emailInput.value.trim();
    if (!email.includes("@")) {
      return "Invalid Email";
    }

    //  Password length check
    const password = passwordInput.value;
    if (password.length < 6) {
      return "Password must be at least 6 characters";
    }

    return "";
  }

  //  submit handler
  function handleSubmit(event) {
    event.preventDefault();

    // Run validation
    const errorMsg = validateForm();

    if (errorMsg) {
      setError(errorMsg);
    } else {
      clearError();
      alert("Form Submitted Successfully");
    }
  }

  //  reset handler
  function handleReset() {
    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";

    clearError();
  }

  // "Clear message when input becomes correct."
  function clearErrorIfValid() {
    const errorMsg = validateForm();
    if (errorMsg === "") {
      clearError();
    }
  }

  // Attach listeners using addEventListener
  form.addEventListener("submit", handleSubmit);

  resetBtn.addEventListener("click", function () {
    handleReset();
  });

  // Input events to clear error when form becomes valid
  nameInput.addEventListener("input", clearErrorIfValid);
  emailInput.addEventListener("input", clearErrorIfValid);
  passwordInput.addEventListener("input", clearErrorIfValid);
})();
