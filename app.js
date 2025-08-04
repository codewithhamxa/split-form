const form = document.querySelector("#typeform-style");
const questions = form.querySelectorAll(".question");
let currentStep = 0;

// Show the current question step
function showStep(index) {
  questions.forEach((q, i) => {
    q.classList.remove("active");
    if (i === index) q.classList.add("active");
  });
}

// Handle "Next" button clicks
form.addEventListener("click", (e) => {
  if (e.target.classList.contains("next-btn")) {
    // Optional: Add validation here before proceeding
    if (currentStep < questions.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  }
});

// Handle form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  // Replace this with actual submission logic (e.g., AJAX or Formspree)
  alert("Form submitted! ✅ We'll get in touch soon.");
});
