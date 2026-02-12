document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      navbar.classList.toggle("active");
    });
  }
  document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
});

});


function goHome() {
  window.location.href = "index.html";
}
  window.addEventListener("load", () => {
    document.querySelectorAll(".text-slide").forEach(el => {
      el.classList.add("show");
    });
  });
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

showSlide(currentSlide);

  const buttons = document.querySelectorAll('.book-btn');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const service = button.getAttribute('data-service');
      const phone = '918379821490'; 
      const message = `Hello! I want to book the "${service}" service.`;
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    });
  });
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.count');
  
  counters.forEach(counter => {
    let targetText = counter.innerText;
    let plus = targetText.includes('+') ? '+' : '';
    let target = parseInt(targetText);
    counter.innerText = '0';

    let duration = 2000; 
    let stepTime = Math.abs(Math.floor(duration / target));
    stepTime = stepTime < 20 ? 20 : stepTime;

    let countUp = () => {
      let current = parseInt(counter.innerText);
      let increment = Math.ceil(target / (duration / stepTime));

      if(current < target){
        counter.innerText = current + increment;
        setTimeout(countUp, stepTime);
      } else {
        counter.innerText = target + plus;
      }
    }

    countUp();
  });
});

const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.3
};
function sendWhatsApp() {
  var name = document.getElementById("name").value.trim();
  var service = document.getElementById("service").value.trim();
  var message = document.getElementById("message").value.trim();

  if(name === "" || service === "" || message === ""){
    alert("Please fill all fields");
    return;
  }

  var phoneNumber = "918379821490";

  var text = "Stylish Look Salon Enquiry:%0A%0A"
           + "Name: " + name + "%0A"
           + "Service: " + service + "%0A"
           + "Message: " + message;

  var url = "https://wa.me/" + phoneNumber + "?text=" + text;

  window.open(url, "_blank");
}
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: formData,
      headers: { 'Accept': 'application/json' }
    }).then(response => {
      if (response.ok) {
        successMsg.style.display = "block";
        form.reset();

        setTimeout(() => {
          window.open("https://wa.me/918379821490?text=Hello%20I%20just%20sent%20a%20message%20through%20your%20website", "_blank");
        }, 2000);

      } else {
        alert("Oops! Something went wrong.");
      }
    });
  });

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let phoneNumber = "919876543210";

    let whatsappMessage = `Hello, my name is ${name}.%0AEmail: ${email}%0AMessage: ${message}`;

    window.open(`https://wa.me/${phoneNumber}?text=${whatsappMessage}`, "_blank");

    document.getElementById("contactForm").reset();
});

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal, .fade-left, .fade-right");

  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
