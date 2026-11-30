function validateForm() {
    var name = document.getElementById("fullname").value;
    var phone = document.getElementById("phone").value;
    var address = document.getElementById("address").value;
    var district = document.getElementById("district").value;
    var blood = document.getElementById("blood-group").value;

    var nameError = document.getElementById("nameError");
    var phoneError = document.getElementById("phoneError");
    var addressError = document.getElementById("addressError");
    var districtError = document.getElementById("districtError");
    var bloodError = document.getElementById("bloodError");

    
    nameError.innerHTML = "";
    phoneError.innerHTML = "";
    addressError.innerHTML = "";
    districtError.innerHTML = "";
    bloodError.innerHTML = "";

    var valid = true;

    if (name.trim() === "") {
        nameError.innerHTML = "Please enter your full name";
        nameError.style.color = "red";
        valid = false;
    }

    
    var onlyDigits = true;
    for (var i = 0; i < phone.length; i++) {
        if (phone[i] < "0" || phone[i] > "9") {
            onlyDigits = false;
        }
    }

    if (phone === "") {
        phoneError.innerHTML = "Please enter your contact number";
        phoneError.style.color = "red";
        valid = false;
    } else if (phone.length !== 11 || onlyDigits === false) {
        phoneError.innerHTML = "Contact number must be exactly 11 digits";
        phoneError.style.color = "red";
        valid = false;
    }

    if (address.trim() === "") {
        addressError.innerHTML = "Please enter your address";
        addressError.style.color = "red";
        valid = false;
    }

    if (district === "") {
        districtError.innerHTML = "Please select a district";
        districtError.style.color = "red";
        valid = false;
    }

    if (blood === "") {
        bloodError.innerHTML = "Please select a blood group";
        bloodError.style.color = "red";
        valid = false;
    }

    if (valid === false) {
        return false;
    }
    return true;
}