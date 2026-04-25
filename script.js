let products = JSON.parse(localStorage.getItem("products")) || [];
if (!localStorage.getItem("products")) {
    const defaultProducts = [
        {
            id: 1,
            name: "Rose Petal Bliss",
            category: "Floral Collection",
            price: 14.99,
            image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            description: "A beautiful blend of roses.",
            waxType: "100% Soy Wax"
        }
    ];

    localStorage.setItem("products", JSON.stringify(defaultProducts));
    products = defaultProducts;
}

// Cart State
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    setupCartUI();
});

// Render Products
function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = '';
    
    const freshProducts = JSON.parse(localStorage.getItem("products")) || [];

        freshProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.innerHTML = `
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-action">
                    <button class="btn btn-primary" onclick="addToCart(${product.id}, event)">Add</button>
                </div>
            </div>

            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-desc">${product.description}</div>
                <div class="product-price">${product.price.toFixed(2)}Dh</div>

                <div class="admin-actions">
                    <button onclick="editProduct(${product.id})">✏️</button>
                    <button onclick="deleteProduct(${product.id})">❌</button>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Add to Cart
function addToCart(productId, event) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Check if already in cart
        const existingItem = cartItems.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cartItems.push({ ...product, quantity: 1 });
        }
        
        // Save to LocalStorage so it persists across pages
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        
        updateCartUI();
        
        // Open the shopping list automatically to show it was added
        const cartDropdown = document.getElementById('cart-dropdown');
        cartDropdown.classList.add('show');
        
        // Simple notification
        const btn = event.target;
        const originalText = btn.innerText;
        btn.innerText = 'Added!';
        btn.style.backgroundColor = 'var(--dark-color)';
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
        }, 1500);
    }
}

// Setup Cart Interactivity
function setupCartUI() {
    const cartToggle = document.getElementById('cart-toggle');
    const cartDropdown = document.getElementById('cart-dropdown');
    const closeCart = document.getElementById('close-cart');

    // OPEN CART
    if (cartToggle && cartDropdown) {
        cartToggle.addEventListener('click', (e) => {
            if (e.target.closest('.cart-dropdown')) return;
            cartDropdown.classList.toggle('show');
        });
    }

    // CLOSE BUTTON
    if (closeCart && cartDropdown) {
        closeCart.addEventListener('click', (e) => {
            e.stopPropagation();
            cartDropdown.classList.remove('show');
        });
    }

    // CLICK OUTSIDE
    document.addEventListener('click', (e) => {
        if (cartToggle && !cartToggle.contains(e.target)) {
            if (cartDropdown) {
                cartDropdown.classList.remove('show');
            }
        }
    });
}

// Update Cart UI
function updateCartUI() {
    const cartCountElement = document.querySelector('.cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    // Calculate totals
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update Badge
    if (cartCountElement) {
        cartCountElement.innerText = totalItems;
        // Animation effect
        cartCountElement.style.transform = 'scale(1.5)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }

    // Render Items in Dropdown (Qama)
    if (cartItemsContainer) {
        let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        if (cartItems.length === 0){
            cartItemsContainer.innerHTML = '<p class="empty-cart">Your shopping list is empty.</p>';
        } else {
            cartItemsContainer.innerHTML = '';
            cartItems.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
    
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-qty">
                            Qty: ${item.quantity} × 
                            <span class="cart-item-price">${item.price.toFixed(2)}Dh</span>
                        </div>
                    </div>

                    <button class="remove-btn" onclick="removeFromCart(${item.id})">❌</button>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }
    }

    // Update Total Price
    if (cartTotalElement) {
        cartTotalElement.innerText = totalPrice.toFixed(2);
    }
}

// Smooth Scrolling
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}
// Load saved products if exist
const savedProducts = JSON.parse(localStorage.getItem('products'));
if (savedProducts) {
    products.push(...savedProducts);
}

// Open panel
function openAdmin() {
    const pass = prompt("Password?");
    if (pass === "atlas123") {
        document.getElementById("admin-panel").style.display = "block";
    } else {
        alert("Wrong password");
    }
}
// open panel pack 
function openAdminPack() {
    const pass = prompt("Password?");
    if (pass === "atlas123") {
        document.getElementById("admin-pack").style.display = "block";
    } else {
        alert("Wrong password");
    }
}

// Close panel
function closeAdmin() {
    document.getElementById("admin-panel").style.display = "none";
}

// Add product
function addProduct() {
    const name = document.getElementById("p-name").value;
    const category = document.getElementById("p-category").value;
    const price = parseFloat(document.getElementById("p-price").value);
    const description = document.getElementById("p-description").value;
    const waxType = document.getElementById("p-wax").value;
    const file = document.getElementById("p-image-file").files[0];

    let products = JSON.parse(localStorage.getItem("products")) || [];

    const saveProduct = (image) => {

        if (window.editingId) {
            products = products.map(p => {
                if (p.id === window.editingId) {
                    return {
                        ...p,
                        name,
                        category,
                        price,
                        description,
                        waxType,
                        image: image || p.image
                    };
                }
                return p;
            });

            window.editingId = null;
        } else {
            const newProduct = {
                id: Date.now(),
                name,
                category,
                price,
                description,
                waxType,
                image
            };
            products.push(newProduct);
        }

        localStorage.setItem("products", JSON.stringify(products));

        renderProducts();
        closeAdmin();

        // 🔥 IMPORTANT RESET
        document.getElementById("p-name").value = "";
        document.getElementById("p-category").value = "";
        document.getElementById("p-price").value = "";
        document.getElementById("p-description").value = "";
        document.getElementById("p-wax").value = "";
        document.getElementById("p-image-file").value = "";
        document.getElementById("preview").style.display = "none";
    };

    if (file) {
        const reader = new FileReader();
        reader.onload = e => saveProduct(e.target.result);
        reader.readAsDataURL(file);
    } else {
        saveProduct(null);
    }
} 
function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;

    // خذ data من localStorage مباشرة
    let products = JSON.parse(localStorage.getItem("products")) || [];

    // نحيد غير المنتج اللي بغينا
    products = products.filter(p => p.id !== id);

    // نرجع نحفظ الباقي فقط
    localStorage.setItem("products", JSON.stringify(products));

    // نعاود نعرض
    renderProducts();
}


function editProduct(id) {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    const product = products.find(p => p.id === id);

    openAdmin();

    document.getElementById("p-name").value = product.name;
    document.getElementById("p-category").value = product.category;
    document.getElementById("p-price").value = product.price;
    document.getElementById("p-description").value = product.description;
    document.getElementById("p-wax").value = product.waxType;

    document.getElementById("preview").src = product.image;
    document.getElementById("preview").style.display = "block";

    window.editingId = id;
}
function removeFromCart(id) {
    cartItems = cartItems.filter(item => item.id !== id);

    localStorage.setItem('cartItems', JSON.stringify(cartItems));

    updateCartUI();
}
const imageInput = document.getElementById("p-image-file");

if (imageInput) {
    imageInput.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            const preview = document.getElementById("preview");
            if (preview) {
                preview.src = e.target.result;
                preview.style.display = "block";
            }
        };
        reader.readAsDataURL(file);
    });
}

console.log("BUTTON CLICKED");
function sendOrderWhatsApp(order) {
    const phone = "212720356050";

    const message = `New Order 🕯️

Name: ${order.name}
Phone: ${order.phone}
Address: ${order.address}

Order:
${order.items.map(i => i.name + " x" + i.quantity).join("\n")}

Total: ${order.total} Dh`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.location.href = url; // 🔥 هادي هي الحل
};