/* =========================
   LOADER FIX
========================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.display = "none";

    }

});

/* =========================
   HEADER SCROLL EFFECT
========================= */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});

/* =========================
   COUNTER ANIMATION
========================= */

const counters = document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");

        let count = 0;

        const speed = target / 100;

        const updateCounter = () => {

            count += speed;

            if(count < target){

                counter.innerText = Math.floor(count);

                requestAnimationFrame(updateCounter);

            }else{

                counter.innerText = target + "+";

            }

        };

        updateCounter();

    });

};

let counterStarted = false;

window.addEventListener("scroll", () => {

    const statsSection = document.querySelector(".stats-section");

    if(!statsSection) return;

    const sectionTop = statsSection.offsetTop - 400;

    if(window.scrollY > sectionTop && !counterStarted){

        startCounter();

        counterStarted = true;

    }

});

/* =========================
   SHIPMENT TRACKING DEMO
========================= */

function trackShipment(){

    const input =
    document.getElementById("trackingNumber").value;

    const result =
    document.getElementById("trackingResult");

    if(input === ""){

        result.innerHTML =
        "Please enter tracking number.";

        return;

    }

    if(input === "NL240001"){

        result.innerHTML = `
        <div style="
        margin-top:20px;
        padding:20px;
        background:#111d31;
        border-radius:15px;
        color:white;
        ">
            <h3>Shipment Found</h3>
            <br>
            <p>Status : In Transit</p>
            <p>Location : Batam Port</p>
            <p>ETA : June 15, 2026</p>
        </div>
        `;

    }else if(input === "NL240002"){

        result.innerHTML = `
        <div style="
        margin-top:20px;
        padding:20px;
        background:#111d31;
        border-radius:15px;
        color:white;
        ">
            <h3>Shipment Found</h3>
            <br>
            <p>Status : Delivered</p>
            <p>Location : Jakarta</p>
            <p>Delivered : June 1, 2026</p>
        </div>
        `;

    }else{

        result.innerHTML = `
        <div style="
        margin-top:20px;
        padding:20px;
        background:#111d31;
        border-radius:15px;
        color:#ff4d4d;
        ">
            Tracking number not found.
        </div>
        `;

    }

}

/* =========================
   SMOOTH FADE ANIMATION
========================= */

const observer = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{
threshold:0.15
}

);

const hiddenElements =
document.querySelectorAll(
".service-card,.fleet-card,.project-card,.testimonial-card,.why-card,.stat-card"
);

hiddenElements.forEach(el => {

el.classList.add("hidden");

observer.observe(el);

});

/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "backToTop";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "100px";
topBtn.style.right = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#1da1f2";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

if(window.scrollY > 500){

topBtn.style.display = "block";

}else{

topBtn.style.display = "none";

}

});

topBtn.addEventListener("click", () => {

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* =========================
   ACTIVE MENU LINK
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop =
section.offsetTop;

if(pageYOffset >= sectionTop - 200){

current = section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(
link.getAttribute("href")
=== "#" + current
){

link.classList.add("active");

}

});

});

/* =========================
   CONTACT FORM DEMO
========================= */

const form =
document.querySelector("form");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

alert(
"Thank you! Your inquiry has been submitted."
);

form.reset();

});

}

/* =========================
   CONSOLE BRANDING
========================= */

console.log(
"%cNUSANTARA LOGISTICS",
"color:#1da1f2;font-size:24px;font-weight:bold;"
);

console.log(
"Premium Logistics Website Portfolio"
);