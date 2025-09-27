
// Product data
const products = [
    { id: 1, name: "Pink Cloud", description: "Classic strawberry flavor", price: 4.99, image: "🍓", category: "classic" },
    { id: 2, name: "Blue Sky", description: "Refreshing blueberry flavor", price: 4.99, image: "🔵", category: "classic" },
    { id: 3, name: "Purple Dream", description: "Sweet grape flavor", price: 5.49, image: "🍇", category: "premium" },
    { id: 4, name: "Rainbow Swirl", description: "Mixed fruit flavors", price: 6.99, image: "🌈", category: "premium" },
    { id: 5, name: "Cotton Candy Cone", description: "Extra large serving", price: 7.99, image: "🍭", category: "special" },
    { id: 6, name: "Unicorn Magic", description: "Mystical mixed flavors", price: 6.49, image: "🦄", category: "special" },
    { id: 7, name: "Tropical Breeze", description: "Pineapple and coconut", price: 5.99, image: "🍍", category: "tropical" },
    { id: 8, name: "Berry Blast", description: "Mixed berry explosion", price: 5.99, image: "🍓", category: "berry" }
];

// Shopping cart
let cart = [];

// DOM elements
const productsContainer = document.getElementById('products');
const recommendationsContainer = document.getElementById('recommendations');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    renderRecommendations();
    updateCart();

    // Event listeners
    cartIcon.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartModal);
    
    // Close modal when clicking outside
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });
});

// Render products
function renderProducts() {
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });
}

// Render recommendations (shuffle and take first 4)
function renderRecommendations() {
    recommendationsContainer.innerHTML = '';
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 4);
    
    selected.forEach(product => {
        const productCard = createProductCard(product);
        recommendationsContainer.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <span style="font-size: 4rem;">${product.image}</span>
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">
                <span class="price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart" data-id="${product.id}">+</button>
            </div>
        </div>
    `;
    
    // Add event listener to the add to cart button
    const addButton = card.querySelector('.add-to-cart');
    addButton.addEventListener('click', function() {
        addToCart(product.id);
    });
    
    return card;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCart();
    
    // Show confirmation
    showConfirmation(`${product.name} added to cart!`);
}

// Show confirmation message
function showConfirmation(message) {
    const confirmation = document.createElement('div');
    confirmation.textContent = message;
    confirmation.style.position = 'fixed';
    confirmation.style.bottom = '20px';
    confirmation.style.right = '20px';
    confirmation.style.background = 'var(--purple)';
    confirmation.style.color = 'white';
    confirmation.style.padding = '10px 20px';
    confirmation.style.borderRadius = '5px';
    confirmation.style.zIndex = '1000';
    confirmation.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    document.body.appendChild(confirmation);
    
    setTimeout(() => {
        document.body.removeChild(confirmation);
    }, 2000);
}

// Update cart UI
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    cartItems.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="item-details">
                    <div class="item-image">
                        <span style="font-size: 2rem;">${item.image}</span>
                    </div>
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)} each</p>
                    </div>
                </div>
                <div class="item-controls">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">🗑️</button>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // Add event listeners to quantity buttons
        addCartEventListeners();
    }
    
    // Update total
    cartTotal.textContent = total.toFixed(2);
}

// Add event listeners to cart items
function addCartEventListeners() {
    const decreaseButtons = cartItems.querySelectorAll('.decrease');
    const increaseButtons = cartItems.querySelectorAll('.increase');
    const removeButtons = cartItems.querySelectorAll('.remove-item');
    
    decreaseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            decreaseQuantity(id);
        });
    });
    
    increaseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            increaseQuantity(id);
        });
    });
    
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            removeFromCart(id);
        });
    });
}

// Increase item quantity
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += 1;
        updateCart();
    }
}

// Decrease item quantity
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            removeFromCart(productId);
            return;
        }
        updateCart();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showConfirmation('Item removed from cart');
}

// Open cart modal
function openCart() {
    cartModal.style.display = 'flex';
}

// Close cart modal
function closeCartModal() {
    cartModal.style.display = 'none';
}