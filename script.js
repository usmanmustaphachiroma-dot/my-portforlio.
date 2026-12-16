
// ==================================
// 1. WAIT FOR HTML TO LOAD
// ==================================

document.addEventListener("DOMContentLoaded", function() {

    console.log("Portfolio JavaScript loaded successfully!");


// ==================================
// 2. PROJECT BUTTON
// ==================================

    const projectsBtn = document.getElementById("projectsBtn");

    if (projectsBtn) {

        projectsBtn.addEventListener("click", function() {

            const projects = document.getElementById("projects");

            projects.scrollIntoView({
                behavior: "smooth"
            });

        });

    }


// ==================================
// 3. CONTACT FORM
// ==================================

    const contactForm = document.getElementById("contactForm");

    const response = document.getElementById("response");

    if (contactForm && response) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            // Get form information
            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const message = document.getElementById("message").value.trim();


            // Check empty fields
            if (name === "" || email === "" || message === "") {

                response.textContent = "Please fill in all fields.";

                return;

            }


            // Display success message
            response.textContent = "Thank you, " + name + "! Your message has been submitted successfully.";

            response.style.display = "block";

            response.style.color = "#38bdf8";

            response.style.fontSize = "18px";

            response.style.padding = "15px";

            response.style.marginTop = "20px";


            // Clear the form
            contactForm.reset();

        });

    }

});

// AUTOMATIC COPYRIGHT YEAR

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
