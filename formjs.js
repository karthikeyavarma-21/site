function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let age = document.getElementById("age").value.trim();
    let gender = document.querySelector('input[name="gender"]:checked');
    let agree = document.getElementById("agree").checked;

    if (name === "") {
        alert("Please enter your name.");
        return false;
    }

    if (email === "") {
        alert("Please enter your email.");
        return false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return false;
    }

    if (isNaN(age) || age <= 0) {
        alert("Please enter a valid age.");
        return false;
    }

    if (!gender) {
        alert("Please select your gender.");
        return false;
    }

    if (!agree) {
        alert("You must agree before submitting.");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}