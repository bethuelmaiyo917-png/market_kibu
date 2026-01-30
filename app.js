const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const adminNumber = "254740786025";
document.getElementById("postBtn").href =
  `https://wa.me/${adminNumber}?text=Hello%20Admin,%20I%20want%20to%20post%20an%20item%20(KSh%2050).`;

const itemsDiv = document.getElementById("items");

db.collection("items").onSnapshot(snapshot => {
  itemsDiv.innerHTML = "";
  snapshot.forEach(doc => {
    const item = doc.data();
    itemsDiv.innerHTML += `
      <div class="card">
        <img src="${item.image}">
        <h3>${item.name}</h3>
        <p>${item.price}</p>
        <p>${item.location}</p>
        <a class="btn" href="https://wa.me/${item.seller}" target="_blank">
          Chat Seller
        </a>
      </div>
    `;
  });
});