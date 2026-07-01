const supabase = window.supabase.createClient("https://qhnqtaduuczqxobpftoq.supabase.co",
  "sb_publishable_LeqrEWyvNylpFWud_UEJQA_DNZw2U2-");

const profile = JSON.parse(localStorage.getItem("profile"));
const user = JSON.parse(localStorage.getItem("user"));

if (!user || user.role !== "ngo") {
  window.location.href = "../../index.html";
}
document.getElementById("requestForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const type = document.getElementById("type").value;
  const quantity = document.getElementById("quantity").value;
  const desc = document.getElementById("desc").value;

  await supabase.from("requests").insert([{
    ngo_id: profile.ngo_id || profile.id,
    title: title,
    required_type: type,
    quantity: quantity,
    description: desc
  }]);

  alert("Request created ✅");
});