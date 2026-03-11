// js/script.js

document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const dob = document.getElementById("dob");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevent default form submission

        let messages = [];

        // Username validation
        if (username.value.trim() === "") {
            messages.push("Username is required");
        }

        // Email validation (basic pattern)
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.value.match(emailPattern)) {
            messages.push("Enter a valid email");
        }

        // Date of Birth validation
        if (dob.value === "") {
            messages.push("Date of Birth is required");
        }

        // Password validation
        if (password.value.length < 6) {
            messages.push("Password must be at least 6 characters");
        }

        // Confirm Password validation
        if (password.value !== confirmPassword.value) {
            messages.push("Passwords do not match");
        }

        if (messages.length > 0) {
            // Show error messages
            alert(messages.join("\n"));
        } else {
            // Success message
            alert("Details submitted successfully!");

            // Optionally, clear the form
            form.reset();
        }
    });
});