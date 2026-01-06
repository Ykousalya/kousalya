let cartCount = 0;

function initApp() {
  document.getElementById("cartCount").innerText = cartCount;
}

function addToCart() {
  cartCount++;
  document.getElementById("cartCount").innerText = cartCount;
}

function expandImage(img) {
  document.getElementById("modalImg").src = img.src;
  document.getElementById("imgModal").classList.remove("hidden");
  document.getElementById("imgModal").classList.add("flex");
}

function closeImage() {
  document.getElementById("imgModal").classList.add("hidden");
}
