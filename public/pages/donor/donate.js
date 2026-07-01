const user    = JSON.parse(localStorage.getItem("user"));
const profile = JSON.parse(localStorage.getItem("profile"));

if (!user || user.role !== "donor") {
  window.location.href = "../../index.html";
}
window.addEventListener("pageshow", function (event) {
  if (event.persisted) window.location.reload();
});

let selectedNGO    = null;
let pendingRequest = null;

//Toggle
function showSection(type) {
  document.getElementById("ngoSection").classList.add("hidden");
  document.getElementById("requestSection").classList.add("hidden");

  if (type === "ngo") {
    document.getElementById("ngoSection").classList.remove("hidden");
  } else {
    document.getElementById("requestSection").classList.remove("hidden");
    loadRequests();
  }
}

//Dropdown
function toggleDropdown() {
  const dropdown = document.getElementById("ngoOptions");
  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
}

document.addEventListener("click", function (e) {
  const dropdown = document.getElementById("ngoOptions");
  const header   = document.querySelector(".dropdown-header");
  if (!header.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.style.display = "none";
  }
});

//Load NGO list
function loadNGOs() {
  fetch("http://localhost:3000/ngos")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("ngoOptions");
      container.innerHTML = "";

      data.forEach(ngo => {
        const div = document.createElement("div");
        div.innerText = `${ngo.name} (${ngo.city})`;

        div.onclick = () => {
          selectedNGO = ngo.ngo_id;
          document.getElementById("selectedNGO").innerText = div.innerText;
          container.style.display = "none";
        };

        container.appendChild(div);
      });
    })
    .catch(err => console.error("NGO load error:", err));
}

//Load open donation requests
function loadRequests() {
  const container = document.getElementById("ngoRequests");
  container.innerHTML = "Loading...";

  fetch("http://localhost:3000/donation-requests")
    .then(res => res.json())
    .then(data => {
      container.innerHTML = "";

      if (!data || data.length === 0) {
        container.innerHTML = "<p>No active requests 🐾</p>";
        return;
      }

      data.forEach(req => {
        const card = document.createElement("div");
        card.className = "request-card";

        card.innerHTML = `
          <h3>${req.title}</h3>
          <p>${req.description}</p>
          <p><b>${req.ngo_name}</b> (${req.ngo_city})</p>
          <button>Donate</button>
        `;

        card.querySelector("button").onclick = () => {
          confirmDonation(req.request_id, req.ngo_id, req.quantity, req.request_type);
        };

        container.appendChild(card);
      });
    })
    .catch(err => {
      container.innerHTML = "Error loading requests";
      console.error(err);
    });
}

//  Direct donation to NGO
function makeDonation() {
  if (!selectedNGO) {
    alert("Select an NGO first");
    return;
  }

  const donation_type = document.getElementById("type").value;
  const amount        = document.getElementById("amount").value;
  const description   = document.getElementById("desc").value;

  fetch("http://localhost:3000/donate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      donor_id: profile.donor_id,
      ngo_id: selectedNGO,
      donation_type,
      amount,
      description
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) { alert(data.error); return; }
    alert("Donation successful 🐾");
  })
  .catch(err => console.error("Donate error:", err));
}

//Popup for request based donation 
function confirmDonation(request_id, ngo_id, quantity, type) {
  pendingRequest = { request_id, ngo_id, quantity, type };
  document.getElementById("donatePopup").classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  loadNGOs();

  document.getElementById("cancelBtn").onclick = () => {
    document.getElementById("donatePopup").classList.add("hidden");
    pendingRequest = null;
  };

  document.getElementById("yesBtn").onclick = () => {
    if (!pendingRequest) return;

    fetch("http://localhost:3000/donate/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        donor_id:      profile.donor_id,
        ngo_id:        pendingRequest.ngo_id,
        request_id:    pendingRequest.request_id,
        donation_type: pendingRequest.type,
        amount:        pendingRequest.quantity
      })
    })
    .then(res => res.json())
    .then(data => {
      document.getElementById("donatePopup").classList.add("hidden");
      if (data.error) { alert(data.error); return; }
      alert("Donation Done 🐾");
      pendingRequest = null;
    })
    .catch(err => console.error("Request donate error:", err));
  };
});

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
window.toggleDropdown = toggleDropdown;
window.showSection    = showSection;
window.makeDonation   = makeDonation;
