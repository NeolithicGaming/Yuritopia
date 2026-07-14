const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
    });
}

const greeting = document.getElementById("greeting");
if (greeting) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Good morning!";
    } else if (hour < 18) {
        greeting.textContent = "Good afternoon!";
    } else {
        greeting.textContent = "Good evening!";
    }
}

const currentDate = document.getElementById("currentDate");
if (currentDate) {
    currentDate.textContent = `Today is ${new Date().toLocaleDateString()}`;
}

const changeTextBtn = document.getElementById("changeTextBtn");
const buttonMessage = document.getElementById("buttonMessage");

if (changeTextBtn && buttonMessage) {
    changeTextBtn.addEventListener("click", () => {
        buttonMessage.textContent = "Thanks for clicking!";
    });
}

// Contact form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");
        const formSuccess = document.getElementById("formSuccess");

        let isValid = true;

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formSuccess.textContent = "";

        if (name.value.trim() === "") {
            nameError.textContent = "Name is required.";
            isValid = false;
        }

        if (email.value.trim() === "") {
            emailError.textContent = "Email is required.";
            isValid = false;
        } else if (!email.value.includes("@")) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (message.value.trim().length < 10) {
            messageError.textContent = "Message must be at least 10 characters.";
            isValid = false;
        }

        if (isValid) {
            formSuccess.textContent = "Your message has been sent successfully!";
            contactForm.reset();
        }
    });
}