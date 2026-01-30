const items = JSON.parse(localStorage.getItem("items")) || [];
const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const box = document.getElementById("listingItems");
const search = document.getElementById("search");
const areaFilter = document.getElementById("areaFilter");

// areas
[...new Set(items.map(i => i.area))].forEach(a => {
  areaFilter.innerHTML += `<option>${a}</option>`;
});

function render(data) {
  box.innerHTML = "";
  if (!data.length) {
    box.innerHTML = "<p>No items found</p>";
    return;
  }

  data.forEach(i => {
    const saved = favorites.includes(i.id);
    box.innerHTML += `
      <div class="card">
        <img src="${i.image}" style="max-width: 100%; height: auto;">
        <h3>${i.name}</h3>
         <h4>${i.description}</h4>
        <p>Ksh ${i.price}</p>
        <p>${i.area}</p>
        <button onclick="toggleFav(${i.id})">
          ${saved ? "❤️ Saved" : "🤍 Save"}
        </button>
        <a class="btn" style="background-color: rgba(27, 213, 27, 1);" href="https://wa.me/254${i.whatsapp}" target="_blank">
          Contact
        </a>
      </div>
    `;
  });
}

function filter() {
  const q = search.value.toLowerCase();
  const a = areaFilter.value;
  render(items.filter(i =>
    i.name.toLowerCase().includes(q) &&
    (a === "" || i.area === a)
  ));
}

function toggleFav(id) {
  const i = favorites.indexOf(id);
  i === -1 ? favorites.push(id) : favorites.splice(i, 1);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  filter();
}

search.oninput = filter;
areaFilter.onchange = filter;

render(items);
window.addEventListener("storage", () => location.reload());