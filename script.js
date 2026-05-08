// Button Click Message

let joinBtn = document.getElementById("joinBtn");

joinBtn.addEventListener("click", function()
{
    alert("Welcome to OSCode Community!");
});


// Smooth Scroll Effect

let navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function(link)
{
    link.addEventListener("click", function(event)
    {
        event.preventDefault();

        let sectionId = this.getAttribute("href");

        document.querySelector(sectionId).scrollIntoView({
            behavior: "smooth"
        });
    });
});