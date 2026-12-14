const burgerMenu = document.querySelector(".burger-menu");
const navigation = document.querySelector("header nav");

burgerMenu.addEventListener("click", function () {
  navigation.classList.toggle("aktiv");
});
