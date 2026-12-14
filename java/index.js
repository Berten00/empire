const burgerMenu = document.querySelector(".burger-menu");
const navigation = document.querySelector("header nav");

burgerMenu.addEventListener("click", function () {
  navigation.classList.toggle("aktiv");
});

const slides = document.querySelectorAll(".slide");
const forrigePil = document.querySelector(".forrige");
const naestePil = document.querySelector(".naeste");

let currentSlide = 0;

function visSlide(index) {
  slides[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
}

let slideInterval = setInterval(() => {
  visSlide(currentSlide + 1);
}, 5000);

naestePil.addEventListener("click", () => {
  visSlide(currentSlide + 1);
  genstartInterval();
});

forrigePil.addEventListener("click", () => {
  visSlide(currentSlide - 1);
  genstartInterval();
});

function genstartInterval() {
  clearInterval(slideInterval);

  slideInterval = setInterval(() => {
    visSlide(currentSlide + 1);
  }, 5000);
}
