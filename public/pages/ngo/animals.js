const supabase = window.supabase.createClient(
  "https://qhnqtaduuczqxobpftoq.supabase.co",
  "sb_publishable_LeqrEWyvNylpFWud_UEJQA_DNZw2U2-"
);

const profile = JSON.parse(localStorage.getItem("profile"));
const user = JSON.parse(localStorage.getItem("user"));

if (!user || user.role !== "ngo") {
  window.location.href = "../../index.html";
}
// ADD ANIMAL
document.getElementById("animalForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const type = document.getElementById("type").value;
  const age = document.getElementById("age").value;

  await supabase.from("animals").insert([{
    name,
    type,
    age,
    ngo_id: profile.ngo_id || profile.id
  }]);

  alert("Animal added 🐶");

  loadAnimals();
});

// LOAD ANIMALS
async function loadAnimals() {
  const { data } = await supabase
    .from("animals")
    .select("*")
    .eq("ngo_id", profile.ngo_id);

  const container = document.getElementById("animalList");
  container.innerHTML = "";

  data.forEach(a => {
    container.innerHTML += `
      <div class="card">
        <h3>${a.name}</h3>
        <p>Type: ${a.type}</p>
        <p>Age: ${a.age}</p>
      </div>
    `;
  });
}

loadAnimals();