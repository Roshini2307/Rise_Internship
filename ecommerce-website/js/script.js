let products = [
    { id: 1, name: "Laptop", price: 50000, category: "electronics", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
    { id: 2, name: "Phone", price: 20000, category: "electronics", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
    { id: 3, name: "Headphones", price: 2000, category: "electronics", image: "https://tse3.mm.bing.net/th/id/OIP.qmnyv9M2AiKGwZeH1KibvgHaKI?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: 4, name: "Shoes", price: 3000, category: "clothing", image: "https://tse3.mm.bing.net/th/id/OIP.vLzIPjw0JtJQ0U4m4e3irwHaHp?w=197&h=203&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3" },
    { id: 5, name: "T-Shirt", price: 800, category: "clothing", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b" },
    { id: 6, name: "Watch", price: 2500, category: "accessories", image: "https://tse4.mm.bing.net/th/id/OIP.ki9wsrJc5FAMRQkU1ot2WQHaFj?pid=ImgDet&w=202&h=151&c=7&dpr=2&o=7&rm=3" },
    { id: 7, name: "Backpack", price: 1500, category: "accessories", image: "https://images.unsplash.com/photo-1509762774605-f07235a08f1f" },
    { id: 8, name: "Sunglasses", price: 1200, category: "accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* Load Products */
function loadProducts(list = products) {
    let container = document.getElementById("product-list");
    if (!container) return;

    container.innerHTML = list.map(p => `
        <div class="product">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="buyNow()">Buy Now</button>
        </div>
    `).join("");
}

/* Filter */
function filterProducts(category) {
    if (category === "all") loadProducts(products);
    else loadProducts(products.filter(p => p.category === category));
}

/* Cart */
function addToCart(id) {
    let product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function loadCart() {
    let container = document.getElementById("cart-items");
    let total = 0;

    if (!container) return;

    container.innerHTML = cart.map((item, i) => {
        total += item.price;
        return `
        <div class="cart-item">
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${i})">Remove</button>
        </div>`;
    }).join("");

    document.getElementById("total").innerText = "Total: ₹" + total;
}

function goToPayment() {
    window.location.href = "payment.html";
}

function buyNow() {
    window.location.href = "payment.html";
}

function updateCartCount() {
    let count = document.getElementById("cart-count");
    if (count) count.innerText = cart.length;
}

/* Init */
loadProducts();
loadCart();
updateCartCount();