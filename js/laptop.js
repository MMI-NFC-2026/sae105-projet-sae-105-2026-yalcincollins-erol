// Le lien et l'image fixe restent disponibles sans WebGL.
const laptopLink = document.querySelector(".laptop");
const laptopImage = laptopLink.querySelector("img");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function showLaptopPreview() {
  laptopImage.src = reducedMotion.matches
    ? "../assets/images/laptop.webp"
    : "../assets/images/laptop-tour.webp";
}

showLaptopPreview();
reducedMotion.addEventListener("change", showLaptopPreview);
