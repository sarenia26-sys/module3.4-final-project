const bodyReference = document.querySelector("body");

function openmenu() {
  bodyReference.classList.add("menu--open");
}

function closemenu() {
  bodyReference.classList.remove("menu--open");
}