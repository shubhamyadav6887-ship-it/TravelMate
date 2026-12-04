function bookTrip(destination) {
    document.getElementById("destination").value = destination;

    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

const bookingForm = document.getElementById("inquiryForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const booking = {
        name: document.getElementById("customerName").value,
        email: document.getElementById("customerEmail").value,
        destination: document.getElementById("destination").value,
        date: document.getElementById("travelDate").value,
        travellers: document.getElementById("travellers").value,
        message: bookingForm.querySelector("textarea").value
    };

    let bookings = JSON.parse(
        localStorage.getItem("travelBookings")
    ) || [];

    bookings.push(booking);

    localStorage.setItem(
        "travelBookings",
        JSON.stringify(bookings)
    );

    alert("Booking Saved Successfully!");

    bookingForm.reset();
});
const searchInput = document.getElementById("destinationSearch");

searchInput.addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let packages = document.querySelectorAll(".card");

    let found = 0;

    packages.forEach(function(card) {

        let name = card.querySelector("h3").textContent.toLowerCase();

        if (name.includes(searchValue)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("searchMessage").textContent =
        found === 0 ? "No destination found!" : "";

});

// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("primary-menu");

function setMenuOpen(open) {
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", function() {
    setMenuOpen(!navMenu.classList.contains("is-open"));
});

navMenu.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        setMenuOpen(false);
    });
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
    }
});

window.matchMedia("(min-width: 769px)").addEventListener("change", function(e) {
    if (e.matches) setMenuOpen(false);
});
