const supabase = window.supabase.createClient(
  "https://qhnqtaduuczqxobpftoq.supabase.co",
  "sb_publishable_LeqrEWyvNylpFWud_UEJQA_DNZw2U2-"
);
const user = JSON.parse(localStorage.getItem("user"));

if (!user || user.role !== "ngo") {
  window.location.href = "../../index.html";
}
const profile = JSON.parse(localStorage.getItem("profile"));

// LOAD DONATIONS
async function loadDonations() {
  const { data } = await supabase
    .from("donations")
    .select("*")
    .eq("ngo_id", profile.ngo_id || profile.id);

  const container = document.getElementById("donationsList");
  container.innerHTML = "";

  if (!data || data.length === 0) {
    container.innerHTML = "<p>No donations yet</p>";
    return;
  }

  data.forEach(d => {
    container.innerHTML += `
      <div class="card">
        <h3>${d.donation_type}</h3>
        <p>Amount: ${d.amount}</p>
        <p>${d.description}</p>
      </div>
    `;
  });
}

loadDonations();