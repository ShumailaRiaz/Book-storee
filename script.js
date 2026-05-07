// 🔥 FIREBASE CONFIG (tumhara wala)
const firebaseConfig = {
  apiKey: "AIzaSyANxBE59SiM76sg6z87p--yT0hcbYn_uLM",
  authDomain: "book-store-323fc.firebaseapp.com",
  projectId: "book-store-323fc",
  storageBucket: "book-store-323fc.firebasestorage.app",
  messagingSenderId: "508197927217",
  appId: "1:508197927217:web:82e2abb7679328a8249810"
};

// 🔥 INIT FIREBASE
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


// 📚 BOOK DATA
const books = [
  { id: 1, title: "Novel Book 1", price: 500, category: "novel", image: "images/novel1.jpg" },
  { id: 2, title: "Novel Book 2", price: 600, category: "novel", image: "images/novel2.jpg" },
  { id: 3, title: "Novel Book 3", price: 550, category: "novel", image: "images/novel3.jpg" },
  { id: 4, title: "Novel Book 4", price: 700, category: "novel", image: "images/novel4.jpg" },
  { id: 5, title: "Novel Book 5", price: 650, category: "novel", image: "images/novel5.jpg" },
  { id: 6, title: "Novel Book 6", price: 750, category: "novel", image: "images/novel6.jpg" },

  { id: 7, title: "Poetry Book 1", price: 400, category: "poetry", image: "images/poetry1.jpg" },
  { id: 8, title: "Poetry Book 2", price: 450, category: "poetry", image: "images/poetry2.jpg" },
  { id: 9, title: "Poetry Book 3", price: 500, category: "poetry", image: "images/poetry3.jpg" },
  { id: 10, title: "Poetry Book 4", price: 550, category: "poetry", image: "images/poetry4.jpg" },
  { id: 11, title: "Poetry Book 5", price: 600, category: "poetry", image: "images/poetry5.jpg" },
  { id: 12, title: "Poetry Book 6", price: 650, category: "poetry", image: "images/poetry6.jpg" },

  { id: 13, title: "Fiction Book 1", price: 700, category: "fiction", image: "images/fictional1.jpg" },
  { id: 14, title: "Fiction Book 2", price: 750, category: "fiction", image: "images/fictional2.jpg" },
  { id: 15, title: "Fiction Book 3", price: 800, category: "fiction", image: "images/fictional3.jpg" },
  { id: 16, title: "Fiction Book 4", price: 850, category: "fiction", image: "images/fictional4.jpg" },
  { id: 17, title: "Fiction Book 5", price: 900, category: "fiction", image: "images/fictional5.jpg" },
  { id: 18, title: "Fiction Book 6", price: 950, category: "fiction", image: "images/fictional6.jpg" }
];

let currentCategory = "all";

// 📌 DISPLAY BOOKS
function displayBooks() {
  const container = document.getElementById("books-container");
  if (!container) return;

  container.innerHTML = "";

  const filteredBooks =
    currentCategory === "all"
      ? books
      : books.filter(book => book.category === currentCategory);

  filteredBooks.forEach(book => {
    const div = document.createElement("div");
    div.classList.add("book");

    div.innerHTML = `
      <img src="${book.image}">
      <div class="overlay">
        <h3>${book.title}</h3>
        <p>Rs. ${book.price}</p>
        <button onclick="addToCart(${book.id})">Add to Cart</button>
      </div>
    `;

    container.appendChild(div);
  });
}

// 📌 FILTER
function filterBooks(category) {
  currentCategory = category;
  displayBooks();
}

// 🛒 ADD TO CART (NOW FIREBASE + LOCAL)
function addToCart(id) {
  const book = books.find(b => b.id === id);

  // 🔥 FIREBASE SAVE
  db.collection("cart").add({
    title: book.title,
    price: book.price,
    image: book.image,
    quantity: 1
  });

  // 👉 LOCAL STORAGE (UI ke liye)
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...book, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
}

// 🔢 COUNT
function updateCartCount() {
  const countEl = document.getElementById("cart-count");
  if (!countEl) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let totalItems = 0;
  cart.forEach(item => totalItems += item.quantity);

  countEl.innerText = totalItems;
}

// 📌 CART PAGE
function viewCart() {
  window.location.href = "cart.html";
}

// 🚀 LOAD
displayBooks();
updateCartCount();