const user    = JSON.parse(localStorage.getItem("user"));
const profile = JSON.parse(localStorage.getItem("profile"));

if (!user || user.role !== "donor") {
  window.location.href = "../../index.html";
}

window.addEventListener("pageshow", function (event) {
  if (event.persisted) window.location.reload();
});

//Donations
function loadDonations() {
  const container = document.getElementById("donationsList");
  container.innerHTML = "Loading donations...";

  fetch(`http://localhost:3000/donations/${profile.donor_id}`)
    .then(res => res.json())
    .then(data => {
      if (!data || data.length === 0) {
        container.innerHTML = "No donations found";
        return;
      }

      container.innerHTML = "";
      data.forEach(d => {
        const div = document.createElement("div");
        div.className = "card";
        const statusClass = d.status.toLowerCase();

        div.innerHTML = `
          <h3>Donation #${d.donation_id}</h3>
          <p><b>Request ID:</b> ${d.request_id || "Direct Donation"}</p>
          <p><b>Type:</b> ${d.donation_type}</p>
          <p><b>Amount:</b> ${d.amount}</p>
          <p><b>NGO ID:</b> ${d.ngo_id}</p>
          <p><b>Status:</b> <span class="status ${statusClass}">${d.status}</span></p>
        `;
        container.appendChild(div);
      });
    })
    .catch(err => {
      container.innerHTML = "Error loading donations";
      console.error(err);
    });
}

//Adoptions
function loadAdoptions() {
  const container = document.getElementById("adoptionsList");
  container.innerHTML = "Loading adoptions...";

  fetch(`http://localhost:3000/adoptions/${profile.donor_id}`)
    .then(res => res.json())
    .then(data => {
      if (!data || data.length === 0) {
        container.innerHTML = "No adoptions found";
        return;
      }

      container.innerHTML = "";
      data.forEach(a => {
        const div = document.createElement("div");
        div.className = "card";
        const statusClass = a.status.toLowerCase();

        div.innerHTML = `
          <h3>Adoption #${a.request_id}</h3>
          <p><b>Animal ID:</b> ${a.animal_id}</p>
          <p><b>Status:</b> <span class="status ${statusClass}">${a.status}</span></p>
        `;
        container.appendChild(div);
      });
    })
    .catch(err => {
      container.innerHTML = "Error loading adoptions";
      console.error(err);
    });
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
document.addEventListener("DOMContentLoaded", () => {
  loadDonations();
  loadAdoptions();
});
