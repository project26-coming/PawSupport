function showForm(type) {
  document.getElementById("donorForm").style.display = type === "donor" ? "block" : "none";
  document.getElementById("ngoForm").style.display   = type === "ngo"   ? "block" : "none";
}

//Donor registration
document.getElementById("donorForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name     = document.getElementById("d_name").value;
  const email    = document.getElementById("d_email").value;
  const password = document.getElementById("d_password").value;

  fetch("http://localhost:3000/register/donor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) {
      alert("Error: " + data.error);
      return;
    }
    alert("Donor Registered Successfully 🐾");
    window.location.href = "login.html";
  })
  .catch(err => {
    alert("Could not reach server. Is it running?");
    console.error(err);
  });
});

//NGO registration
document.getElementById("ngoForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name     = document.getElementById("n_name").value;
  const email    = document.getElementById("n_email").value;
  const phone    = document.getElementById("n_phone").value;
  const city     = document.getElementById("n_city").value;
  const reg_no   = document.getElementById("n_reg").value;
  const password = document.getElementById("n_password").value;

  fetch("http://localhost:3000/register/ngo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, phone, city, reg_no })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) {
      alert("Error: " + data.error);
      return;
    }
    alert("NGO Registered Successfully 🏢");
    window.location.href = "login.html";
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
