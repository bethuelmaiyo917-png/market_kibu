const slides = document.querySelectorAll(".slide");
const dotsBox = document.querySelector(".dots");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let index = 0;
let startX = 0;

// dots
slides.forEach((_, i) => {
  const d = document.createElement("span");
  d.className = "dot" + (i === 0 ? " active" : "");
  d.onclick = () => show(i);
  dotsBox.appendChild(d);
});

const dots = document.querySelectorAll(".dot");

function show(i) {
  slides[index].classList.remove("active");
  dots[index].classList.remove("active");
  index = i;
  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

next.onclick = () => show((index + 1) % slides.length);
prev.onclick = () => show((index - 1 + slides.length) % slides.length);

setInterval(() => next.click(), 5000);

// swipe
document.querySelector(".hero-slider").addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});
document.querySelector(".hero-slider").addEventListener("touchend", e => {
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) next.click();
  if (endX - startX > 50) prev.click();
});