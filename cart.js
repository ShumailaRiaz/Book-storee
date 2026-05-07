// 🔥 FIREBASE CONFIG (same as script.js)
const firebaseConfig = {
  apiKey: "AIzaSyANxBE59SiM76sg6z87p--yT0hcbYn_uLM",
  authDomain: "book-store-323fc.firebaseapp.com",
  projectId: "book-store-323fc",
  storageBucket: "book-store-323fc.firebasestorage.app",
  messagingSenderId: "508197927217",
  appId: "1:508197927217:web:82e2abb7679328a8249810"
};

// 🔥 INIT
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


// 📌 LOAD CART (LOCAL STORAGE BASED UI)
function loadCart() {
  const container = document.getElementById("cart-container");
  const totalEl = document.getElementById("total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<h2 style='text-align:center; color:#f5e6d3;'>Cart is empty 😢</h2>";
    totalEl.innerText = "";
    return;
  }

  cart.forEach(item => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.classList.add("book");

    div.innerHTML = `
      <img src="${item.image}">
      <div class="overlay">
        <h3>${item.title}</h3>
        <p>Rs. ${item.price}</p>

        <!-- ➕➖ -->
        <div style="margin-top:10px;">
          <button onclick="decrease(${item.id})">-</button>
          <span style="margin: 0 10px;">${item.quantity}</span>
          <button onclick="increase(${item.id})">+</button>
        </div>

        <!-- ❌ -->
        <button onclick="removeItem(${item.id})" style="margin-top:10px; background:#8b2e2e;">
          Remove
        </button>
      </div>
    `;

    container.appendChild(div);
  });

  totalEl.innerText = "Total: Rs. " + total;
}


// ➕ INCREASE
function increase(id) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  const item = cart.find(i => i.id === id);
  item.quantity++;

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// ➖ DECREASE
function decrease(id) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  const item = cart.find(i => i.id === id);

  if (item.quantity > 1) {
    item.quantity--;
  } else {
    cart = cart.filter(i => i.id !== id);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// ❌ REMOVE
function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart = cart.filter(item => item.id !== id);

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// 🔙 BACK
function goBack() {
  window.location.href = "index.html";
}

// 🚀 START
loadCart();