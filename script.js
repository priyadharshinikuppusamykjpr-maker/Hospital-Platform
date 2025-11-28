// Simple welcome message when the website loads
window.addEventListener("load", () => {
  console.log("Welcome to CityCare Hospital Website!");
});

// Highlight active navigation link
const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.style.textDecoration = "underline";
    link.style.fontWeight = "bold";
  }
});

// Example function for future form validation
function validateContactForm() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");

  if (name.value.trim() === "" || email.value.trim() === "") {
    alert("Please fill all required fields.");
    return false;
  }

  alert("Message sent successfully!");
  return true;
}
