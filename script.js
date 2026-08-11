/* =========================================
   BUSINESS CONFIG
========================================= */

const BUSINESS = {
  name: "[BUSINESS NAME]",
  phone: "919608333409",
  city: "[CITY]"
};


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 30) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

});


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

  navMenu.classList.toggle("active");

});


document.querySelectorAll(".nav-menu a").forEach(link => {

  link.addEventListener("click", () => {

    navMenu.classList.remove("active");

  });

});


/* =========================================
   WHATSAPP PRODUCT ENQUIRY
========================================= */

function openProductWhatsApp(productName) {

  const message =
    `Hello, I am interested in ${productName}. ` +
    `Please share the available sizes, quantity options ` +
    `and wholesale price.`;

  const url =
    `https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");

  trackEvent("product_enquiry");

}


/* =========================================
   WHOLESALE QUOTE FORM
========================================= */

const quoteForm = document.getElementById("quoteForm");

quoteForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const name =
    document.getElementById("name").value.trim();

  const phone =
    document.getElementById("phone").value.trim();

  const product =
    document.getElementById("product").value;

  const quantity =
    document.getElementById("quantity").value.trim();

  const city =
    document.getElementById("city").value.trim();

  const requirement =
    document.getElementById("requirement").value.trim();


  if (!/^[0-9]{10}$/.test(phone)) {

    alert("Please enter a valid 10-digit phone number.");

    return;

  }


  const message =
`Hello, I want a wholesale quotation.

Name: ${name}
Phone: ${phone}
Product: ${product}
Quantity: ${quantity}
City: ${city}
Requirement: ${requirement || "Not specified"}

Source: Website`;


  const whatsappURL =
    `https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(message)}`;


  trackEvent("quote_form_submission");

  window.open(whatsappURL, "_blank");

});


/* =========================================
   SIMPLE EVENT TRACKING READY
========================================= */

function trackEvent(eventName) {

  console.log("Tracked event:", eventName);

  /*
    Later you can connect Google Analytics:

    gtag("event", eventName);
  */

}


/* =========================================
   PHONE INPUT
========================================= */

const phoneInput = document.getElementById("phone");

phoneInput.addEventListener("input", () => {

  phoneInput.value =
    phoneInput.value.replace(/\D/g, "").slice(0, 10);

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
  ".product-card, .trust-item, .about-content, .quote-card"
);

const revealObserver = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";

        revealObserver.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.08
  }
);


revealElements.forEach(element => {

  element.style.opacity = "0";
  element.style.transform = "translateY(20px)";
  element.style.transition = "opacity .6s ease, transform .6s ease";

  revealObserver.observe(element);

});