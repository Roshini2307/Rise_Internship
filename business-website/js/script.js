function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let service = document.getElementById("service").value;

    if (name === "" || email === "" || phone === "" || service === "") {
        alert("Please fill all fields!");
        return false;
    }

    alert("Thank you! Our team will contact you soon.");
    return true;
}