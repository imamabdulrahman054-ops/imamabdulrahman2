// Art Shop JavaScript for cart functionality

// Sample art products
const products = [
  { id: 1, name: 'Abstract Landscape', price: 150, category: 'Abstract', artist: 'John Doe', image: 'images/image1.jpg', description: 'A vibrant abstract landscape capturing the essence of nature through bold colors and shapes.' },
  { id: 2, name: 'Modern Portrait', price: 200, category: 'Portrait', artist: 'Jane Smith', image: 'images/image2.jpg', description: 'A contemporary portrait exploring human emotions through modern artistic techniques.' },
  { id: 3, name: 'Geometric Shapes', price: 120, category: 'Abstract', artist: 'Alex Johnson', image: 'images/image3.jpg', description: 'Intricate geometric patterns that play with light, shadow, and mathematical precision.' },
  { id: 4, name: 'Watercolor Sunset', price: 180, category: 'Landscape', artist: 'Maria Garcia', image: 'images/image4.jpg', description: 'A serene watercolor depiction of a breathtaking sunset over tranquil waters.' },
  { id: 5, name: 'Digital Art Piece', price: 250, category: 'Digital', artist: 'Tom Wilson', image: 'images/image5.jpg', description: 'A cutting-edge digital artwork blending traditional art styles with modern technology.' },
  { id: 6, name: 'Oil Painting', price: 300, category: 'Traditional', artist: 'Sarah Brown', image: 'images/image6.jpg', description: 'A classical oil painting showcasing masterful brushwork and rich, textured colors.' },
  { id: 7, name: 'Sketch Collection', price: 100, category: 'Sketch', artist: 'Mike Davis', image: 'images/image7.jpg', description: 'A collection of pencil sketches capturing everyday moments with delicate lines and shading.' },
  { id: 8, name: 'Nature Still Life', price: 220, category: 'Still Life', artist: 'Emma Taylor', image: 'images/image8.jpg', description: 'A beautiful arrangement of natural elements brought to life on canvas.' },
  { id: 9, name: 'Surreal Dreamscape', price: 280, category: 'Surreal', artist: 'David Lee', image: 'images/image9.jpg', description: 'A surreal exploration of the subconscious mind through dream-like imagery.' },
  { id: 10, name: 'Minimalist Composition', price: 160, category: 'Abstract', artist: 'Lisa Chen', image: 'images/image10.jpg', description: 'A minimalist artwork that speaks volumes with its simplicity and elegance.' },
  { id: 11, name: 'Urban Street Art', price: 190, category: 'Street Art', artist: 'Carlos Rodriguez', image: 'images/image11.jpg', description: 'Vibrant street art capturing the energy and diversity of urban life.' },
  { id: 12, name: 'Floral Watercolor', price: 140, category: 'Floral', artist: 'Anna Petrov', image: 'images/image12.jpg', description: 'Delicate watercolor flowers blooming with soft colors and intricate details.' }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('artShopCart')) || [];

function updateCartCount() {
  const cartCount = document.getElementById('cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id: productId, quantity: 1 });
    }
    localStorage.setItem('artShopCart', JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('artShopCart', JSON.stringify(cart));
  updateCartCount();
  displayCart();
}

function updateQuantity(productId, newQuantity) {
  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = parseInt(newQuantity);
    localStorage.setItem('artShopCart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
  }
}

function displayCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  cartItems.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
    cartTotal.textContent = '0.00';
    return;
  }

  const table = document.createElement('table');
  table.className = 'table table-striped';
  table.innerHTML = `
    <thead>
      <tr>
        <th>Product</th>
        <th>Price</th>
        <th>Quantity</th>
        <th>Total</th>
        <th>Remove</th>
      </tr>
    </thead>
    <tbody id="cart-table-body"></tbody>
  `;
  cartItems.appendChild(table);

  const tbody = document.getElementById('cart-table-body');

  cart.forEach((item) => {
    const product = products.find(p => p.id === item.id);
    if (product) {
      const itemTotal = product.price * item.quantity;
      total += itemTotal;
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; margin-right: 10px;">
          ${product.name}
        </td>
        <td>$${product.price}</td>
        <td>
          <input type="number" class="form-control form-control-sm" value="${item.quantity}" min="1" style="width: 60px;" onchange="updateQuantity(${item.id}, this.value)">
        </td>
        <td>$${itemTotal.toFixed(2)}</td>
        <td><button class="btn btn-sm btn-danger" onclick="removeFromCart(${item.id})">Remove</button></td>
      `;
      tbody.appendChild(row);
    }
  });

  cartTotal.textContent = total.toFixed(2);
}

function clearCart() {
  cart = [];
  localStorage.removeItem('artShopCart');
  updateCartCount();
  displayCart();
}

// Search and filter functionality
let filteredProducts = [...products];
let currentCategory = 'All';

function filterProducts(category) {
  currentCategory = category;
  if (category === 'All') {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(product => product.category === category);
  }
  renderProducts();
}

function searchProducts(query) {
  const searchTerm = query.toLowerCase();
  filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.artist.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  );
  if (currentCategory !== 'All') {
    filteredProducts = filteredProducts.filter(product => product.category === currentCategory);
  }
  renderProducts();
}

function renderProducts() {
  const productGrid = document.getElementById('product-grid');
  productGrid.innerHTML = '';

  filteredProducts.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';
    productCard.innerHTML = `
      <div class="card product-card h-100">
        <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text text-muted">by ${product.artist}</p>
          <p class="card-text">${product.description}</p>
          <p class="card-text fw-bold">$${product.price}</p>
          <div class="mt-auto">
            <button class="btn btn-add-cart me-2" onclick="addToCart(${product.id})">Add to Cart</button>
            <button class="btn btn-outline-primary" onclick="viewProductDetails(${product.id})">View Details</button>
          </div>
        </div>
      </div>
    `;
    productGrid.appendChild(productCard);
  });
}

let currentProductId = null;

function viewProductDetails(productId) {
  currentProductId = productId;
  const product = products.find(p => p.id === productId);
  if (product) {
    const modalBody = document.getElementById('productModalBody');
    modalBody.innerHTML = `
      <div class="row">
        <div class="col-md-6">
          <img src="${product.image}" class="img-fluid" alt="${product.name}">
        </div>
        <div class="col-md-6">
          <h3>${product.name}</h3>
          <p class="text-muted">by ${product.artist}</p>
          <p><strong>Category:</strong> ${product.category}</p>
          <p><strong>Price:</strong> $${product.price}</p>
          <p>${product.description}</p>
          <button class="btn btn-add-cart me-2" onclick="addToCart(${product.id}); $('#productModal').modal('hide');">Add to Cart</button>
          <button class="btn btn-outline-danger wishlist-btn" data-product-id="${product.id}" onclick="toggleWishlist(${product.id})">
            <i class="far fa-heart"></i> Add to Wishlist
          </button>
        </div>
      </div>
    `;
    updateWishlistButton(productId);
    displayReviews(productId);
    new bootstrap.Modal(document.getElementById('productModal')).show();
  }
}

// Wishlist functionality
let wishlist = JSON.parse(localStorage.getItem('artShopWishlist')) || [];

function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(productId);
  }
  localStorage.setItem('artShopWishlist', JSON.stringify(wishlist));
  updateWishlistButton(productId);
}

function updateWishlistButton(productId) {
  const button = document.querySelector(`.wishlist-btn[data-product-id="${productId}"]`);
  if (button) {
    const isInWishlist = wishlist.includes(productId);
    button.innerHTML = isInWishlist ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
    button.classList.toggle('text-danger', isInWishlist);
  }
}

// Review system
function addReview(productId, rating, comment) {
  const reviews = JSON.parse(localStorage.getItem('artShopReviews')) || {};
  if (!reviews[productId]) {
    reviews[productId] = [];
  }
  reviews[productId].push({ rating: parseInt(rating), comment, date: new Date().toISOString() });
  localStorage.setItem('artShopReviews', JSON.stringify(reviews));
  displayReviews(productId);
}

function displayReviews(productId) {
  const reviews = JSON.parse(localStorage.getItem('artShopReviews')) || {};
  const productReviews = reviews[productId] || [];
  const reviewsContainer = document.getElementById('reviews-container');
  if (reviewsContainer) {
    reviewsContainer.innerHTML = productReviews.map(review => `
      <div class="review mb-3">
        <div class="rating">
          ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
        </div>
        <p>${review.comment}</p>
        <small class="text-muted">${new Date(review.date).toLocaleDateString()}</small>
      </div>
    `).join('');
  }
}

// Checkout functionality
function displayCheckout() {
  const checkoutItems = document.getElementById('checkout-items');
  const checkoutSubtotal = document.getElementById('checkout-subtotal');
  const checkoutTax = document.getElementById('checkout-tax');
  const checkoutTotal = document.getElementById('checkout-total');

  checkoutItems.innerHTML = '';
  let subtotal = 0;

  cart.forEach((item) => {
    const product = products.find(p => p.id === item.id);
    if (product) {
      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;
      const itemElement = document.createElement('div');
      itemElement.className = 'd-flex justify-content-between mb-2';
      itemElement.innerHTML = `
        <span>${product.name} (x${item.quantity})</span>
        <span>$${itemTotal.toFixed(2)}</span>
      `;
      checkoutItems.appendChild(itemElement);
    }
  });

  const shipping = 10.00;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  checkoutSubtotal.textContent = subtotal.toFixed(2);
  checkoutTax.textContent = tax.toFixed(2);
  checkoutTotal.textContent = total.toFixed(2);
}

function processPayment() {
  // Get form data
  const firstName = document.getElementById('first-name').value;
  const lastName = document.getElementById('last-name').value;
  const email = document.getElementById('checkout-email').value;
  const address = document.getElementById('address').value;
  const city = document.getElementById('city').value;
  const state = document.getElementById('state').value;
  const zip = document.getElementById('zip').value;
  const cardNumber = document.getElementById('card-number').value;
  const expiry = document.getElementById('expiry').value;
  const cvv = document.getElementById('cvv').value;

  // Basic validation
  if (!firstName || !lastName || !email || !address || !city || !state || !zip || !cardNumber || !expiry || !cvv) {
    alert('Please fill in all required fields.');
    return;
  }

  // Generate order ID
  const orderId = 'ART' + Date.now();

  // Store order details (in a real app, this would be sent to a server)
  const orderDetails = {
    orderId,
    customer: { firstName, lastName, email, address, city, state, zip },
    items: cart,
    total: document.getElementById('checkout-total').textContent,
    date: new Date().toISOString()
  };

  const orders = JSON.parse(localStorage.getItem('artShopOrders')) || [];
  orders.push(orderDetails);
  localStorage.setItem('artShopOrders', JSON.stringify(orders));

  // Clear cart
  cart = [];
  localStorage.setItem('artShopCart', JSON.stringify(cart));
  updateCartCount();

  // Close checkout modal and show confirmation
  $('#checkoutModal').modal('hide');
  document.getElementById('order-id').textContent = orderId;
  new bootstrap.Modal(document.getElementById('confirmationModal')).show();

  // Reset form
  document.getElementById('checkout-form').reset();
}

// Newsletter subscription
function subscribeNewsletter(email) {
  const subscribers = JSON.parse(localStorage.getItem('artShopSubscribers')) || [];
  if (!subscribers.includes(email)) {
    subscribers.push(email);
    localStorage.setItem('artShopSubscribers', JSON.stringify(subscribers));
    alert('Thank you for subscribing to our newsletter!');
  } else {
    alert('You are already subscribed!');
  }
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  renderProducts();
});
