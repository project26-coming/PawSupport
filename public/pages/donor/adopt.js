const user    = JSON.parse(localStorage.getItem("user"));
const profile = JSON.parse(localStorage.getItem("profile"));

if (!user || user.role !== "donor") {
  window.location.href = "../../index.html";
}

window.addEventListener("pageshow", function (event) {
  if (event.persisted) window.location.reload();
});

//Load available animals
function loadAnimals() {
  fetch("http://localhost:3000/animals")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("animalGrid");
      container.innerHTML = "";

      if (!data || data.length === 0) {
        container.innerHTML = "<p>No animals available right now 🐾</p>";
        return;
      }

      data.forEach(animal => {
        container.innerHTML += `
          <div class="animal-card">
            <img src="${animal.image_url || 'https://placehold.co/300'}" alt="${animal.name}">
            <h2>${animal.name}</h2>
            <p>${animal.age} yrs • ${animal.gender}</p>
            <p><b>${animal.ngo_name}</b> (${animal.ngo_city})</p>
            <p>${animal.description}</p>
            <button onclick="openAdopt(${animal.animal_id})">Request Adoption</button>
          </div>
        `;
      });
    })
    .catch(err => console.error("Animal load error:", err));
}

loadAnimals();

//Adoption popup
let selectedAnimalId = null;

function openAdopt(id) {
  selectedAnimalId = id;
  document.getElementById("adoptPopup").classList.remove("hidden");
}

function closePopup() {
  const popup = document.getElementById("adoptPopup");
  if (popup) popup.classList.add("hidden");
  selectedAnimalId = null;
}

function submitAdoption() {
  if (!selectedAnimalId) {
    alert("No animal selected");
    return;
  }

  const req_desc = document.getElementById("adoptDesc").value;

  fetch("http://localhost:3000/adopt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      donor_id:  profile.donor_id,
      animal_id: selectedAnimalId,
      req_desc
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) { alert("Error: " + data.error); return; }
    alert("Request sent! 🐾");
    closePopup();
  })
  .catch(err => console.error("Adopt error:", err));
}


function logout() {
  showModal(
    "👋 Logging Out",
    "Thank you for your wonderful work caring for animals. See you soon!",
    "Log Out",
    () => {
      localStorage.removeItem("user");
      localStorage.removeItem("profile");
      showToast("🐾 Thank you for your kindness! <br> Come back soon.", "success");
      setTimeout(() => window.location.href = "../../index.html", 1500);
    }
  );
}

// ── TOAST ───────────────────────────────────────────────
function showToast(message, type = "success") {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  const icons = { success: "✅", error: "❌", info: "ℹ️" };
  toast.innerHTML = `<span>${icons[type] || "🐾"}</span> <span>${message}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => toast.style.opacity = "0", 2800);
  setTimeout(() => toast.remove(), 3200);
}

// ── MODAL ───────────────────────────────────────────────
function showModal(title, body, confirmLabel, onConfirm, danger = false) {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal">
      <h2>${title}</h2>
      <p>${body}</p>
      <div class="modal-actions">
        <button class="btn-secondary" id="modalCancel">Cancel</button>
        <button class="${danger ? 'btn-danger' : 'btn-primary'}" id="modalConfirm">${confirmLabel}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector("#modalCancel").onclick  = () => overlay.remove();
  overlay.querySelector("#modalConfirm").onclick = () => { overlay.remove(); onConfirm(); };
  overlay.addEventListener("click", e => { if (e.target === overlay) overlay.remove(); });
}
window.openAdopt      = openAdopt;
window.closePopup     = closePopup;
window.submitAdoption = submitAdoption;
