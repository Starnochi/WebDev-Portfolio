// Contact form: validate, then show a thank-you alert
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
    alert("Please fill in your name, email address, and message.");
    return;
    }

    alert("Thank you for contacting me, " + name + "!");
    form.reset();
});

// Dark mode toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    themeBtn.textContent = document.body.classList.contains("dark") ? "Light mode" : "Dark mode";
});
