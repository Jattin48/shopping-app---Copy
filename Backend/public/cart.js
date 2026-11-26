// public/cart.js
async function loadCart() {
  const userId = localStorage.getItem("userId");
  const grid = document.getElementById("cartGrid");
  const totalEl = document.getElementById("cartTotal");

  if (!userId) {
    alert("Please sign in first.");
    window.location.href = "signin.html";
    return;
  }

  try {
    const res = await fetch(`/api/cart/${userId}`);
    const items = await res.json();

    grid.innerHTML = "";
    if (!items.length) {
      grid.innerHTML = "<h3>Your cart is empty</h3>";
      totalEl.textContent = "";
      return;
    }

    let total = 0;

    items.forEach((item) => {
      const p = item.productId;
      const qty = item.quantity;
      const subtotal = p.price * qty;
      total += subtotal;

      const div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Price: $${p.price.toFixed(2)}</p>
        <p>Quantity: ${qty}</p>
        <p><strong>Subtotal:</strong> $${subtotal.toFixed(2)}</p>
        <button data-id="${p._id}">Remove</button>
      `;
      div.querySelector("button").addEventListener("click", () => removeFromCart(p._id));
      grid.appendChild(div);
    });

    totalEl.textContent = `Total: $${total.toFixed(2)}`;
  } catch (err) {
    console.error("Error loading cart:", err);
    grid.innerHTML = "<h3>Failed to load cart</h3>";
  }
}

async function removeFromCart(productId) {
  const userId = localStorage.getItem("userId");
  try {
    const res = await fetch(`/api/cart/${userId}/${productId}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to remove item");
    await loadCart();
  } catch (err) {
    console.error("Remove error:", err);
    alert("Failed: " + err.message);
  }
}

window.addEventListener("DOMContentLoaded", loadCart);
