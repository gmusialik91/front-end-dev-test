function confirmEmailMatch() {
    let email = document.getElementById("email").value;
    let confirmEmail = document.getElementById('confirmEmail').value;

    if (email !== confirmEmail) {
        alert("Email addresses do not match, please check and try again.");
        event.preventDefault();
    }   else {
        return true;
    }
}

document.getElementById("contactForm").addEventListener("submit", confirmEmailMatch);