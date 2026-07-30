// Replace this with your Public Key
emailjs.init("Hxt3hHxJ7XWBNtgDS");

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(
        "service_axc6k1f",      // Your Service ID
        "template_p54c5bk",     // Replace with your Template ID
        this
    )
    .then(() => {
        alert("Message sent successfully! 😊");
        form.reset();
    })
    .catch((error) => {
        console.error(error);
        alert("Failed to send message.");
    });

});