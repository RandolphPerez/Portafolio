/* NAVIGATION BAR FUNCTION */

function myMenuFunction() {

    var menuBtn = document.getElementById("myNavMenu");

    if(menuBtn.className === "nav-menu") {
        menuBtn.className += " responsive";

    } else {
        menuBtn.className = "nav-menu";
    }
}

/* DOWNLOAD CV FUNCTION */
async function downloadCV() {

    const url = 'assets/files/RandolphPerez-CV.pdf';

    try {
        const response = await fetch(url,{method: "HEAD"});

        if (response.ok) {

            let link = document.createElement("a");
            link.href = "assets/files/RandolphPerez-CV.pdf";
            link.download = "RandolphPerez-CV.pdf";

            link.click();

        } else {
            alert("Error: El archivo no se encuentra disponible en este momento.");
        }
    } catch (error) {

        alert("Error al descargar el archivo. Por favor, inténtalo de nuevo más tarde.");
        console.error(error)
    };
}

/* SHADOW ON NAV BAR WHILE SCROLLING */
window.onscroll = function() {headerShadow()};

function headerShadow() {

    const navHeader = document.getElementById("header");

    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
        navHeader.style.height = "70px";
        navHeader.style.lineHeight = "70px";

    } else {

        navHeader.style.boxShadow = "none";
        navHeader.style.height = "90px";
        navHeader.style.lineHeight = "90px";
    }
}

/* TYPING EFFECT */
var typed = new Typed(".typedText", {
    strings : ["Developer", "Designer", "Freelancer", "Desarrollador"],
    loop: true,
    typeSpeed: 100,
    backSpeed: 80,
    backDelay: 2000
})

/* --------------- SCROLL REVEAL ANIMATION --------------- */
const sr = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 2000,
    reset: true
})

/* SCROLL HOME */
sr.reveal('.featured-text-card', {})
sr.reveal('.featured-name', {delay: 100})
sr.reveal('.featured-text-info', {delay: 200})
sr.reveal('.featured-text-btn', {delay: 200})
sr.reveal('.social-icons', {delay: 200})
sr.reveal('.featured-image', {delay: 400})

/* SCROLL PROJECTS */
sr.reveal('.project-box', {interval: 200})

/* SCROLL HEADERS */
sr.reveal('.top-header', {})

/* ------------- SCROLL REVEAL LEFT ANIMATION ------------- */
const srLeft = ScrollReveal({
    origin: 'left',
    distance: '80px',
    duration: 2000,
    reset: true
})

/* SCROLL ABOUT & CONTACT INFO */
srLeft.reveal('.about-info', {delay: 100})
srLeft.reveal('.contact-info', {delay: 100})

/* ------------- SCROLL REVEAL RIGHT ANIMATION ------------- */
const srRight = ScrollReveal({
    origin: 'right',
    distance: '80px',
    duration: 2000,
    reset: true
})

/* SCROLL SKILLS & FORM BOX */
srRight.reveal('.skills-box', {delay: 100})
srRight.reveal('.form-control', {delay: 100})

/* CHANGE ACTIVE LINK */
const sections = document.querySelectorAll("section[id]");

function scrollActive() {

    const scrollY = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 50,
            sectionId = current.getAttribute("id");
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-menu a[href*=' + sectionId +']').classList.add('active-link');

        } else {
            document.querySelector('.nav-menu a[href*=' + sectionId +']').classList.remove('active-link');
        }
    })
}

window.addEventListener('scroll', scrollActive)