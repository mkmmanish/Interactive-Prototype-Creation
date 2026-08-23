// Change between application screens
function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Submit feedback
function submitFeedback() {

    const feedback = document.getElementById("feedbackText").value;
    const message = document.getElementById("message");

    if (feedback.trim() === "") {
        message.style.color = "red";
        message.textContent = "Please enter your feedback.";
        return;
    }

    message.style.color = "green";
    message.textContent = "✓ Thank you for your feedback!";

    document.getElementById("feedbackText").value = "";
}