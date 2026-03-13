function enrollNow() {
  alert("Welcome to Aura Classes! Fill out the form below to join our batches.");
}

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for contacting Aura Classes! We’ll get back to you soon.");
  this.reset();
});