function validateForm() {
    var date = document.getElementById("donation-date").value;
    var hospital = document.getElementById("hospital-name").value;
    var blood = document.getElementById("blood-group").value;
    var recipient = document.getElementById("recipient-name").value;

    var dateError = document.getElementById("dateError");
    var hospitalError = document.getElementById("hospitalError");
    var bloodError = document.getElementById("bloodError");
    var recipientError = document.getElementById("recipientError");

   
    dateError.innerHTML = "";
    hospitalError.innerHTML = "";
    bloodError.innerHTML = "";
    recipientError.innerHTML = "";

    var valid = true;

    if (date === "") {
        dateError.innerHTML = "Please select the donation date";
        dateError.style.color = "red";
        valid = false;
    }

    if (hospital.trim() === "") {
        hospitalError.innerHTML = "Please enter the hospital name";
        hospitalError.style.color = "red";
        valid = false;
    }

    if (blood === "") {
        bloodError.innerHTML = "Please select a blood group";
        bloodError.style.color = "red";
        valid = false;
    }

    if (recipient.trim() === "") {
        recipientError.innerHTML = "Please enter the recipient name";
        recipientError.style.color = "red";
        valid = false;
    }

    if (valid === false) {
        return false;
    }
    return true;
}