// wishlist.js

const wishlistKey = "wishlistItems";

/**
 * Get all wishlist items from localStorage
 * @returns {Array} Array of product objects
 */
export function getWishlist() {
  return JSON.parse(localStorage.getItem(wishlistKey)) || [];
}

/**
 * Add a product to the wishlist
 * @param {Object} product - Product object to add
 */
export function addToWishlist(product) {
  const wishlist = getWishlist();
  const exists = wishlist.find((item) => item.id === product.id);
  if (!exists) {
    wishlist.push(product);
    localStorage.setItem(wishlistKey, JSON.stringify(wishlist));
  }
}

/**
 * Remove a product from the wishlist by ID
 * @param {number} productId - ID of the product to remove
 */
export function removeFromWishlist(productId) {
  const updated = getWishlist().filter((item) => item.id !== productId);
  localStorage.setItem(wishlistKey, JSON.stringify(updated));
}

/**
 * Render wishlist items into a container
 * @param {string} containerId - ID of the container element
 */
export function renderWishlist(containerId) {
  const container = document.getElementById(containerId);
  const wishlist = getWishlist();
  container.innerHTML = "";

  if (wishlist.length === 0) {
    container.innerHTML =
      '<p class="text-center col-span-full text-gray-500">Your wishlist is empty.</p>';
    return;
  }

  wishlist.forEach((product) => {
    const card = document.createElement("div");
    card.className = "bg-white shadow rounded p-4";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="w-full h-40 object-contain mb-4">
      <h4 class="text-lg font-bold">${product.title}</h4>
      <p class="text-gray-600">$${product.price}</p>
      <button class="mt-2 bg-red-500 text-white px-4 py-2 rounded remove-btn" data-id="${product.id}">Remove</button>
    `;
    container.appendChild(card);
  });

  // Attach event listeners to remove buttons
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const productId = parseInt(btn.dataset.id);
      removeFromWishlist(productId);
      renderWishlist(containerId);
    });
  });
}

// Auto-render wishlist on page load
document.addEventListener("DOMContentLoaded", () => {
  renderWishlist("wishlist-container");
});
