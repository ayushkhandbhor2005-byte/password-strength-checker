const passwordInput = document.getElementById("password");
const strengthLine = document.getElementById("strengthLine");
const statusText = document.getElementById("status");
const toggle = document.getElementById("togglePassword");

passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;
  let score = 0;

  if (value.length >= 8) score += 30;
  if (/[A-Z]/.test(value)) score += 20;
  if (/[0-9]/.test(value)) score += 20;
  if (/[^A-Za-z0-9]/.test(value)) score += 30;

  strengthLine.style.width = score + "%";

  if (value.length === 0) {
    strengthLine.style.width = "0%";
    statusText.textContent = "";
    return;
  }

  if (score < 40) {
    strengthLine.style.background = "#b91c1c";
    statusText.textContent = "Security level: Weak";
  } else if (score < 70) {
    strengthLine.style.background = "#d97706";
    statusText.textContent = "Security level: Fair";
  } else if (score < 90) {
    strengthLine.style.background = "#16a34a";
    statusText.textContent = "Security level: Good";
  } else {
    strengthLine.style.background = "#15803d";
    statusText.textContent = "Security level: Strong";
  }
});

// Show / Hide password
toggle.addEventListener("change", () => {
  passwordInput.type = toggle.checked ? "text" : "password";
});