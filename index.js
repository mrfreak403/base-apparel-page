const form = document.getElementById("form");
const email = document.getElementById("email");
const errorMessage = document.getElementById("error-message");
const errorIcon = document.getElementById("error-icon");

form.addEventListener("submit", (e) => {
  if (!email.validity.valid) {
    e.preventDefault();
    errorMessage.classList.remove("hidden");
    errorIcon.classList.remove("hidden");
    email.classList.add("border-red-500");
  } else {
    errorMessage.classList.add("hidden");
    errorIcon.classList.add("hidden");
    email.classList.remove("border-red-500");
  }
});
