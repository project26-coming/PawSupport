document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email    = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) {
      alert(data.error);
      return;
    }

    const { user, profile } = data;

    localStorage.setItem("user",    JSON.stringify(user));
    localStorage.setItem("profile", JSON.stringify(profile));

    if (user.role === "donor") {
      window.location.href = "donor/dashboard.html";
    } else if (user.role === "ngo") {
      window.location.href = "ngo/dashboard.html";
    }
  })
  .catch(err => {
    alert("Could not reach server. Is it running?");
    console.error(err);
  });
});

//Background slideshow
const images = [
  "https://media.istockphoto.com/id/1195594034/photo/warmth-of-family.jpg?s=612x612&w=0&k=20&c=TkxVZ7wD0EXMs2B6f981wHMzXAC8wxvGElOubu29l2Y=",
  "https://www.livemint.com/lm-img/img/2025/08/22/600x338/Dog-Celebration-8_1755881725546_1755881739279.jpg",
  "https://hareeshclicks.com/wp-content/uploads/2015/06/stray-cat2.jpg",
  "https://www.santacruzpet.com/wp-content/uploads/2022/07/abandoned-kittens.jpg",
];

let index = 0;
function changeBackground() {
  document.body.style.backgroundImage = `url(${images[index]})`;
  index = (index + 1) % images.length;
}
setInterval(changeBackground, 3000);
changeBackground();
