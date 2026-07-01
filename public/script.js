function goTo(page) {
  window.location.href = page;
}
const images = [
  "https://media.istockphoto.com/id/1195594034/photo/warmth-of-family.jpg?s=612x612&w=0&k=20&c=TkxVZ7wD0EXMs2B6f981wHMzXAC8wxvGElOubu29l2Y=", // dog
  "https://www.livemint.com/lm-img/img/2025/08/22/600x338/Dog-Celebration-8_1755881725546_1755881739279.jpg",
  "https://hareeshclicks.com/wp-content/uploads/2015/06/stray-cat2.jpg",
  "https://www.santacruzpet.com/wp-content/uploads/2022/07/abandoned-kittens.jpg"
];

let index = 0;

function changeBackground() {
  document.querySelector(".hero").style.backgroundImage = `url(${images[index]})`;
  index = (index + 1) % images.length;
}

setInterval(changeBackground, 3000);
changeBackground();