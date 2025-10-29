import { fetchProducts } from "./fetchProducts.js";
import { addToWishlist } from "./wishlist.js";

let allProducts = [];

function renderProducts(products) {
  const grid = document.getElementById("product-grid");
  const loading = document.getElementById("loading");
  const noResults = document.getElementById("no-results");

  loading.style.display = "none";
  grid.innerHTML = "";

  if (products.length === 0) {
    noResults.style.display = "block";
    return;
  } else {
    noResults.style.display = "none";
  }

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "bg-white shadow rounded p-4";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="w-full h-40 object-contain mb-4">
      <h4 class="text-lg font-bold">${product.title}</h4>
      <p class="text-gray-600">$${product.price}</p>
      <button class="mt-2 bg-green-500 text-white px-4 py-2 rounded add-btn" data-id="${product.id}">Add to Wishlist</button>
    `;
    grid.appendChild(card);
  });

  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = allProducts.find(
        (p) => p.id === parseInt(btn.dataset.id)
      );
      addToWishlist(product);
      alert("Added to wishlist!");
    });
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  allProducts = await fetchProducts();
  renderProducts(allProducts);
});

document.getElementById("search-input").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = allProducts.filter((p) =>
    p.title.toLowerCase().includes(query)
  );
  renderProducts(filtered);
});

document.getElementById("category-filter").addEventListener("change", (e) => {
  const category = e.target.value;
  const filtered = category
    ? allProducts.filter((p) => p.category === category)
    : allProducts;
  renderProducts(filtered);
});
