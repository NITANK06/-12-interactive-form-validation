const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");

const strengthBar = document.getElementById("strengthBar");


function validateName() {

  const name = nameInput.value.trim();

  if(name === "") {
    document.getElementById("nameError").innerText =
      "Name is required";
    return false;
  }

  document.getElementById("nameError").innerText = "";
  return true;
}

// Email Validation

function validateEmail() {

  const email = emailInput.value.trim();

  const emailPattern =
    /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(email === "") {
    document.getElementById("emailError").innerText =
      "Email is required";
    return false;
  }

  if(!emailPattern.test(email)) {
    document.getElementById("emailError").innerText =
      "Enter a valid email address";
    return false;
  }

  document.getElementById("emailError").innerText = "";
  return true;
}

// Phone Validation

function validatePhone() {

  const phone = phoneInput.value.trim();

  const phonePattern = /^[0-9]{10}$/;

  if(phone === "") {
    document.getElementById("phoneError").innerText =
      "Phone number is required";
    return false;
  }

  if(!phonePattern.test(phone)) {
    document.getElementById("phoneError").innerText =
      "Enter a valid 10-digit phone number";
    return false;
  }

  document.getElementById("phoneError").innerText = "";
  return true;
}

// Password Validation

function validatePassword() {

  const password = passwordInput.value;

  if(password.length < 6) {

    document.getElementById("passwordError").innerText =
      "Password must be at least 6 characters";

    strengthBar.style.width = "25%";
    strengthBar.style.background = "red";

    return false;
  }

  else if(password.length < 10) {

    document.getElementById("passwordError").innerText =
      "Medium strength password";

    strengthBar.style.width = "60%";
    strengthBar.style.background = "orange";

    return true;
  }

  else {

    document.getElementById("passwordError").innerText =
      "Strong password";

    strengthBar.style.width = "100%";
    strengthBar.style.background = "green";

    return true;
  }
}


nameInput.addEventListener("input", validateName);

emailInput.addEventListener("input", validateEmail);

phoneInput.addEventListener("input", validatePhone);

passwordInput.addEventListener("input", validatePassword);



form.addEventListener("submit", function(event){

  event.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isPasswordValid = validatePassword();

  if(
    isNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isPasswordValid
  ) {

    alert("Form submitted successfully!");

    form.reset();

    strengthBar.style.width = "0%";
  }

});
