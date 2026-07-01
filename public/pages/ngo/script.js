// ── AUTH GUARD ─────────────────────────────────────────
const user    = JSON.parse(localStorage.getItem("user"));
const profile = JSON.parse(localStorage.getItem("profile"));

if (!user || user.role !== "ngo") {
  window.location.replace("../../index.html");
}

window.addEventListener("pageshow", function (event) {
  if (event.persisted) window.location.reload();
});

// ── WELCOME TEXT ────────────────────────────────────────
const welcomeEl = document.getElementById("welcomeText");
if (welcomeEl && profile) {
  welcomeEl.innerText = `Welcome back, ${profile.name} 🐾`;
}

// ── ACTIVE NAV LINK ─────────────────────────────────────
(function () {
  const current = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });
})();

// ── LOGOUT ──────────────────────────────────────────────
function logout() {
  showModal(
    "👋 Logging Out",
    "Thank you for your wonderful work caring for animals. See you soon!",
    "Log Out",
    () => {
      localStorage.removeItem("user");
      localStorage.removeItem("profile");
      showToast("🐾 Goodbye! See you soon.", "success");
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
