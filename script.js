let cartCount = 0;
const cart = document.getElementById("cart-count");
const buttons = document.querySelectorAll(".add-cart");
const message = document.getElementById("cart-message");

// Track products already added (optional)
let addedProducts = new Set();

buttons.forEach(function(button){
  button.addEventListener("click", function(){

    const product = button.parentElement; // parent = product-card
    const id = product.querySelector(".product-name").textContent;

    // Optional: only allow adding once per product
    if(!addedProducts.has(id)){
      addedProducts.add(id);

      cartCount++;
      cart.textContent = cartCount;

      // Show message
      message.style.display = "block";
      setTimeout(function(){
        message.style.display = "none";
      },1500);

    } else {
      alert("This product is already in cart ✅");
    }

  });
});

// Search functionality
const search = document.getElementById("search");

search.addEventListener("keyup", function(){
  let filter = search.value.toLowerCase();
  let products = document.querySelectorAll(".product-card");

  products.forEach(function(product){
    let name = product.querySelector(".product-name").textContent.toLowerCase();

    if(name.includes(filter)){
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});
/* Dark Mode Styles */
/* Dark Mode Styles */
const darkModeToggle = document.getElementById("dark-mode-toggle");

if(darkModeToggle){  // safety check
  darkModeToggle.addEventListener("click", function(e){
    e.preventDefault(); // prevent link jump

    document.body.classList.toggle("dark-mode");

    // Optional: change toggle text/icon
    if(document.body.classList.contains("dark-mode")){
      darkModeToggle.textContent = "☀️ Light Mode";
    } else {
      darkModeToggle.textContent = "🌙 Dark Mode";
    }
  });
}