// Add All DOM Elements from html
const form = document.getElementById("registrationForm");

const usernameInput = document.getElementById("username");
const usernameError = document.getElementById("usernameError");

const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("passwordError");

const confirmPasswordInput = document.getElementById("confirmPassword");
const confirmPasswordError = document.getElementById("confirmPasswordError");

// True/False Function for Username
function trueUsername() {
    const value=usernameInput.value.trim();
    if (value === "") {
        usernameError.textContent="Enter a valid username.";
        console.log("This is an invalid username.", value);
        return false;
    }
    usernameError.textContent="";
    console.log("This is a valid username.", value);
    return true;
}
usernameInput.addEventListener("input", trueUsername);

// True/False Function for Email
function trueEmail() {
    const value=emailInput.value.trim();
    if (value === "") {
        usernameError.textContent="Enter a valid email address.";
        console.log("This is an invalid email.", value);
        return false;
    }
    emailError.textContent="";
    console.log("This is a valid email address.", value);
    return true;
}
emailInput.addEventListener("input", trueEmail);

// True/False Function for Password
function truePassword() {
    const value=passwordInput.value();
    // Code for Password Pattern
    
    if (value === "") {
        passwordError.textContent="Enter a valid password.";
        console.log("This is an invalid password.", value);
        return false;
    }
    passwordError.textContent="";
    console.log("This is a valid password.", value);
    return true;
}
passwordInput.addEventListener("input", truePassword);

// True/False Function for Confirm Password
function trueConfirmPassword() {
    const value=confirmPasswordInput.value();
    if (value === "") {
        usernameError.textContent="Enter a matching password.";
        console.log("The passwords do not match.", value);
        return false;
    }
    confirmPasswordError.textContent="";
    console.log("The passwords match.", value);
    return true;
}
confirmPasswordInput.addEventListener("input", trueConfirmPassword);