// ==========================
// TYPED TEXT ANIMATION
// ==========================

// Typing Animation

var typed = new Typed(".text", {
    strings: [
        "Frontend Developer",
        "Software Developer",
        "IT Student",
        "Problem Solver"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1200,
    loop: true
});


// Navbar Active Link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});


// Scroll Reveal Animation

const revealElements =
document.querySelectorAll(
".about-card, .skill-card, .project-card, .education-card, .contact-form"
);

function revealOnScroll() {

    revealElements.forEach(el => {

        const windowHeight = window.innerHeight;
        const elementTop =
        el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            el.style.opacity = "1";
            el.style.transform =
            "translateY(0px)";

        }

    });

}

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform =
    "translateY(50px)";
    el.style.transition =
    "all .8s ease";

});

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();


// Glow Mouse Effect

document.addEventListener(
"mousemove",
(e) => {

    const glow =
    document.querySelector(".glow1");

    if (!glow) return;

    glow.style.left =
    e.clientX - 120 + "px";

    glow.style.top =
    e.clientY - 120 + "px";

});


// Contact Form

const form =
document.querySelector(".contact-form");

if(form){

form.addEventListener(
"submit",
function(e){

e.preventDefault();

alert(
"Thank you! Your message has been sent."
);

form.reset();

});

}


// Smooth Scroll

document.querySelectorAll(
'a[href^="#"]'
).forEach(anchor => {

anchor.addEventListener(
"click",
function(e){

e.preventDefault();

document.querySelector(
this.getAttribute("href")
).scrollIntoView({

behavior:"smooth"

});

});

});