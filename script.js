// Theme toggle system
const toggleButton = document.getElementById("theme-toggle");

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Change button text and save mode
  if (document.body.classList.contains("dark-mode")) {
    toggleButton.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    toggleButton.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// Load saved mode
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    toggleButton.textContent = "☀️ Light Mode";
  }
});



let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const cartCount = document.querySelector("#cart-count");
  if (cartCount) cartCount.textContent = cart.length;
}

function toggleCartItem(product) {
  const index = cart.findIndex((item) => item.name === product.name);

  if (index === -1) {
    cart.push(product);
    alert(`${product.name} added to cart 🛒`);
  } else {
    cart.splice(index, 1);
    alert(`${product.name} removed from cart ❌`);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCartPopup();
}

function renderCartPopup() {
  const popup = document.querySelector(".cart-popup");
  const list = popup.querySelector(".cart-items");

  list.innerHTML = ""; 

  if (cart.length === 0) {
    list.innerHTML = "<p class='empty'>Your cart is empty.</p>";
  } else {
    cart.forEach((item, index) => {
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="info">
          <h4>${item.name}</h4>
          <p>${item.price}</p>
        </div>
        <button class="remove" data-index="${index}">✖</button>
      `;
      list.appendChild(div);
    });
  }

  list.querySelectorAll(".remove").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const i = e.target.dataset.index;
      cart.splice(i, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      renderCartPopup();
    });
  });
}
document.querySelectorAll(".product .btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    const productElement = e.target.closest(".product");
    const name = productElement.querySelector("h3").textContent;
    const price = productElement.querySelector("p").textContent;
    const img = productElement.querySelector("img").src;

    const product = { name, price, img };
    toggleCartItem(product);
  });
});
let heroText = document.querySelector(".hero h1");
let words = ["Welcome to MenStyle", "Upgrade Your Wardrobe", "Shop Smart, Dress Sharp"];
let i = 0;
setInterval(() => {
  heroText.textContent = words[i];
  i = (i + 1) % words.length;
}, 3500);

