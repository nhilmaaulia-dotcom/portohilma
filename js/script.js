
// =====================================
// MY PORTFOLIO - NENG HILMA AULIA
// JAVASCRIPT
// =====================================


//  MENU NAVIGASI 

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

   
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}




document.querySelectorAll(".year").forEach(function (element) {

    element.textContent = new Date().getFullYear();

});


//  CONTACT

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();


        

        if (!name || !email || !subject || !message) {

            alert("Semua kolom harus diisi!");

            return;

        }


        

        const destination = "nhilmaaulia@gmail.com";


       

        const body =
            "Nama: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Pesan:\n" + message;


       

        const mailto =
            "mailto:" + destination +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);


        

        window.location.href = mailto;


        
        contactForm.reset();

    });

}
