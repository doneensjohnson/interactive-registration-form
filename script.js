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

// Check Local Storage for Username
const savedUsername = localStorage.getItem("username");
if (savedUsername) {
  usernameInput.value = savedUsername;
}

// True/False Function for Username
function trueUsername() {
    const value=usernameInput.value.trim();
    if (!usernameInput.validity.valid) {        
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
    if (!emailInput.validity.valid) {        
        emailError.textContent="Enter a valid email address.";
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
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;  // Requirements for Password Pattern
    
    if (!passwordPattern.test(value)) {
        passwordInput.setCustomValidity ("Invalid password")       
        passwordError.textContent="Enter a valid password.";
        console.log("This is an invalid password.", value);
        return false;
    }
        passwordInput.setCustomValidity("");
        passwordError.textContent="";
        console.log("This is a valid password.", value);
        return true;
}

// True/False Function for Confirm Password
function trueConfirmPassword() {
    const value=confirmPasswordInput.value();
    if (value ==="" || value !== passwordInput.value) {        
        confirmPasswordInput.setCustomValidity ("Passwords do not match.");
        confirmPasswordError.textContent="Enter a matching password.";
        console.log("The passwords do not match.", value);
        return false;
    }
    confirmPasswordInput.setCustomValidity ("");
    confirmPasswordError.textContent="";
    console.log("The passwords match.", value);
    return true;
}

passwordInput.addEventListener("input", () => {
        truePassword();
    if (confirmPasswordInput.value !== "") {
        trueConfirmPassword ();
    }
});

confirmPasswordInput.addEventListener ("input", trueConfirmPassword);

// Submit the Form
form.addEventListener("submit", function (event){
    const validUsername = trueUsername();
    const validEmail = trueEmail();
    const validPassword = truePassword();
    const validConfirmPassword = trueConfirmPassword();

    if (validUsername && validEmail && validPassword && validConfirmPassword) {
        localStorage.setItem("username", usernameInput.value.trim());
        alert("You have successfully registered your account. Your username will be saved for login.");
        form.reset();       //after hitting submit

        } else{
            const firstInvalidField = form.querySelector (":invalid");
            if (firstInvalidField) {
                firstInvalidField.focus();
            }
            // if (!validUsername){
            //     usernameInput.focus();
            // } else if (!validEmail){
            //     emailInput.focus();
            // } else if (!validPassword){
            //     passwordInput.focus();
            // } else if (!validConfirmPassword){
            //     confirmPasswordInput.focus();
            // }
    }
});