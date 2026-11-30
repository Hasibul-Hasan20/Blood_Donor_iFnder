function validateForm() {
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var message = document.getElementById("message").value;

  var nameError = document.getElementById("nameError");
  var phoneError = document.getElementById("phoneError");
  var messageError = document.getElementById("messageError");

  
  nameError.innerHTML = "";
  phoneError.innerHTML = "";
  messageError.innerHTML = "";
  nameError.style.color = "red";
  phoneError.style.color = "red";
  messageError.style.color = "red";

  var valid = true;

  if (name == "") {
    nameError.innerHTML = "Name is required";
    valid = false;
  } else if (name.length < 3) {
    nameError.innerHTML = "Name must be at least 3 characters";
    valid = false;
  }

  if (phone == "") {
    phoneError.innerHTML = "Phone is required";
    valid = false;
  } else if (phone.length != 11) {
    phoneError.innerHTML = "Phone must be 11 digits";
    valid = false;
  }

  if (message == "") {
    messageError.innerHTML = "Message is required";
    valid = false;
  } else if (message.length < 10) {
    messageError.innerHTML = "Message must be at least 10 characters";
    valid = false;
  }

  if (valid == false) {
    return false; 
  }
  return true; 
}