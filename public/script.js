// public/script.js

// Load all products on homepage
async function loadProducts() {
  const grid = document.getElementById("productGrid");
  try {
    const res = await fetch("/api/products");
    const products = await res.json();

    grid.innerHTML = "";
    if (!products.length) {
      grid.innerHTML = "<h3>No products found. Seed the DB first.</h3>";
      return;
    }

    products.forEach((p) => {
      const div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>$${p.price.toFixed(2)}</p>
        <button data-id="${p._id}">Add to Cart</button>
      `;
      const btn = div.querySelector("button");
      btn.addEventListener("click", () => addToCart(p._id));
      grid.appendChild(div);
    });
  } catch (err) {
    console.error("Error loading products:", err);
    grid.innerHTML = "<h3>Failed to load products.</h3>";
  }
}

async function addToCart(productId) {
  const userId = localStorage.getItem("userId");
  if (!userId) {
    alert("Please sign in first.");
    window.location.href = "signin.html";
    return;
  }
  try {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, userId, quantity: 1 })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error adding to cart");
    alert("Added to cart!");
  } catch (err) {
    console.error("Add to cart error:", err);
    alert("Failed: " + err.message);
  }
}

window.addEventListener("DOMContentLoaded", loadProducts);
