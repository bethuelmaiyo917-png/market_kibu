/* ================= ELEMENTS ================= */
const loginBox = document.getElementById("loginBox");
const dashboard = document.getElementById("dashboard");

const adminName = document.getElementById("adminName");
const password = document.getElementById("password");
const securityA = document.getElementById("securityA");

const itemName = document.getElementById("itemName");
const price = document.getElementById("price");
const area = document.getElementById("area");
const whatsapp = document.getElementById("whatsapp");
const image = document.getElementById("image");
const preview = document.getElementById("preview");
const itemsDiv = document.getElementById("items");

/* ================= DATA ================= */
let admins = JSON.parse(localStorage.getItem("admins")) || [];
let items = JSON.parse(localStorage.getItem("items")) || [];

/* ================= HASH ================= */
async function hash(text) {
  const enc = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

/* ================= SESSION ================= */
function checkLogin() {
  if (localStorage.getItem("adminLogged")) {
    loginBox.classList.add("hidden");
    dashboard.classList.remove("hidden");
    loadItems();
  } else {
    loginBox.classList.remove("hidden");
    dashboard.classList.add("hidden");
  }
}
checkLogin();

/* ================= AUTH ================= */
async function signup() {
  if (!adminName.value || !password.value || !securityA.value)
    return alert("Fill all fields");

  if (securityA.value.toLowerCase() !== "maiyo")
    return alert("Security answer must be: maiyo");

  if (admins.find(a => a.n === adminName.value))
    return alert("Admin already exists");

  admins.push({
    n: adminName.value,
    p: await hash(password.value)
  });

  localStorage.setItem("admins", JSON.stringify(admins));
  alert("Admin created");
}

async function login() {
  const pHash = await hash(password.value);
  const admin = admins.find(a => a.n === adminName.value && a.p === pHash);
  if (!admin) return alert("Wrong login");

  localStorage.setItem("adminLogged", "true");
  checkLogin();
}

async function resetPassword() {
  const admin = admins.find(a => a.n === adminName.value);
  if (!admin) return alert("Admin not found");

  if (securityA.value.toLowerCase() !== "maiyo")
    return alert("Wrong security answer");

  admin.p = await hash(password.value);
  localStorage.setItem("admins", JSON.stringify(admins));
  alert("Password reset successful");
}

function logout() {
  localStorage.removeItem("adminLogged");
  checkLogin();
}

/* ================= IMAGE PREVIEW ================= */
image.onchange = () => {
  const reader = new FileReader();
  reader.onload = () => preview.src = reader.result;
  reader.readAsDataURL(image.files[0]);
};

/* ================= ITEMS ================= */
function addItem() {
  if (!itemName.value || !price.value || !area.value || !whatsapp.value)
    return alert("Fill all item fields");

  items.push({
    id: Date.now(),
    name: itemName.value,
    price: price.value,
    area: area.value,
    whatsapp: whatsapp.value,
    image: preview.src
  });

  localStorage.setItem("items", JSON.stringify(items));
  clearForm();
  loadItems();
}

function loadItems() {
  itemsDiv.innerHTML = "";
  items.forEach(i => {
    itemsDiv.innerHTML += `
      <div class="card">
        <img src="${i.image}">
        <input value="${i.name}" onchange="editItem(${i.id}, 'name', this.value)">
        <input value="${i.price}" onchange="editItem(${i.id}, 'price', this.value)">
        <button onclick="deleteItem(${i.id})">🗑 Delete</button>
      </div>
    `;
  });
}

function editItem(id, field, value) {
  items.find(i => i.id === id)[field] = value;
  localStorage.setItem("items", JSON.stringify(items));
}

function deleteItem(id) {
  items = items.filter(i => i.id !== id);
  localStorage.setItem("items", JSON.stringify(items));
  loadItems();
}

function clearForm() {
  itemName.value = price.value = area.value = whatsapp.value = "";
  preview.src = "";
  image.value = "";
}
