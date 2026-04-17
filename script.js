const whatsappNumber = "5533999397804";

function falarWhatsApp() {
  const mensagem = encodeURIComponent(
    "Olá Marcos, vim pelo seu site e quero pedir um orçamento para edição de vídeo."
  );
  const link = `https://wa.me/${whatsappNumber}?text=${mensagem}`;
  window.open(link, "_blank");
}

// Navbar scroll
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

function closeMenu() {
  mobileMenu.classList.remove("open");
}

// Reveal animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});