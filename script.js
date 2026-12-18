
// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// Booking Form

const bookingForm = document.getElementById("bookingForm");
const successMessage = document.getElementById("successMessage");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const destination = document.getElementById("destination").value;
    const people = document.getElementById("people").value;

    successMessage.textContent =
        `Thank you ${name}! Your ${destination} booking request for ${people} people has been received.`;

    bookingForm.reset();
});

// Book Now Buttons

document.querySelectorAll(".book-btn").forEach(button => {
    button.addEventListener("click", function() {

        const tour = this.dataset.tour;

        document.getElementById("destination").value =
            tour === "Mountain Adventure" ? "Switzerland" :
            tour === "Beach Paradise" ? "Bali" : "Dubai";

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    });
});
