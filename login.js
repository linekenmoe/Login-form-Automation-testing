const form = document.getElementById("form");
const log = document.getElementById("log");
const logsuc = document.getElementById("logsuc");

const TEST_EMAIL = "test@example.com";
const TEST_PASSWORD = "Password123!";

function logSubmit(event) {
  event.preventDefault();

  log.textContent = "";
  logsuc.textContent = "";

  const email = document.getElementById("inp1").value.trim();
  const password = document.getElementById("inp2").value;

  if (!formValidation(email, password)) {
    return;
  }

  if (email === TEST_EMAIL && password === TEST_PASSWORD) {
    logsuc.textContent = "Login successful. Welcome!";
  } else {
    log.textContent = "Error: email or password incorrect.";
  }
}

function formValidation(email, password) {
  const errors = [];

  if (email === "" || !email.includes("@") || !email.includes(".")) {
    errors.push("Please enter a valid email address.");
  }

  if (password === "" || password.length < 8) {
    errors.push("Please enter a password of at least 8 characters.");
  }

  if (errors.length > 0) {
    log.textContent = errors.join(" ");
    return false;
  }

  return true;
}

form.addEventListener("submit", logSubmit);