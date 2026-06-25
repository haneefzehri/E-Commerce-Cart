// Sample products
const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Smartphone", price: 500 },
  { id: 3, name: "Headphones", price: 100 },
];

// Cart array
let cart = [];

// Get DOM elements
const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const totalSpan = document.getElementById('total');

// Function to display products
function displayProducts() {
  products.forEach(({ id, name, price }) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${name} - $${price}</span>
      <button onclick="addToCart(${id})">Add to Cart</button>
    `;
    productList.appendChild(li);
  });
}

// Function to add product to cart
function addToCart(productId) {
  const product = products.find(({ id }) => id === productId);
  if (product) {
    // Add product using spread operator
    cart = [...cart, product];
    updateCart();
  }
}

// Function to remove product from cart
function removeFromCart(productId) {
  // Filter out the product
  cart = cart.filter(({ id }) => id !== productId);
  updateCart();
}

// Function to update cart display
function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;

  // Use destructuring to get product details
  cart.forEach(({ id, name, price }) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${name} - $${price}</span>
      <button onclick="removeFromCart(${id})">Remove</button>
    `;
    cartItems.appendChild(li);
    total += price;
  });

  // Update total
  document.getElementById('total').textContent = total;
}

// Initialize the product list
displayProducts();