
const form = document.getElementById("regForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values
    let name = document.getElementById("fname").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // Validation
    if (name === "") {
        alert("Please enter your name");
    }
    else if (email === "") {
        alert("Please enter email");
    }
    else if (mobile.length !== 10 || isNaN(mobile)) {
        alert("Enter valid 10 digit mobile number");
    }
    else if (password.length < 6) {
        alert("Password must contain at least 6 characters");
    }
    else if (password !== confirmPassword) {
        alert("Password does not match");
    }
    else {
        alert("Registration Successful!");
        form.reset();
    }

});
