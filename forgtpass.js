function validateForm() {
    var email = document.getElementById("email").value;
    var emailError = document.getElementById("emailError");

    emailError.innerHTML = "";

    if (email == "") {
        emailError.innerHTML = "Email must not empty";
        emailError.style.color = "red";
        return false;
    }

    return true;
}