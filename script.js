const products = [
  {id:1, name:"Wireless Headphones", price:1499, category:"Electronics", icon:"🎧"},
  {id:2, name:"Smart Watch", price:2199, category:"Electronics", icon:"⌚"},
  {id:3, name:"Stylish Backpack", price:999, category:"Accessories", icon:"🎒"},
  {id:4, name:"Casual Sneakers", price:1799, category:"Fashion", icon:"👟"},
  {id:5, name:"Classic Sunglasses", price:799, category:"Fashion", icon:"🕶️"},
  {id:6, name:"Travel Bottle", price:499, category:"Accessories", icon:"🧴"},
  {id:7, name:"Bluetooth Speaker", price:1299, category:"Electronics", icon:"🔊"},
  {id:8, name:"Fashion Watch", price:1599, category:"Accessories", icon:"⌚"},

  {id:9, name:"Vitamin C Serum", price:499, category:"Beauty", icon:"🧴"},
  {id:10, name:"Face Wash", price:249, category:"Beauty", icon:"🫧"},
  {id:11, name:"Moisturizer", price:299, category:"Beauty", icon:"🧴"},
  {id:12, name:"Sunscreen", price:349, category:"Beauty", icon:"☀️"},
  {id:13, name:"Lip Balm", price:149, category:"Beauty", icon:"💄"},
  {id:14, name:"Body Lotion", price:399, category:"Beauty", icon:"🧴"},
  {id:15, name:"Gaming Mouse", price:699, category:"Electronics", icon:"🖱️"},
  {id:16, name:"Mechanical Keyboard", price:1499, category:"Electronics", icon:"⌨️"},
  {id:17, name:"Power Bank", price:999, category:"Electronics", icon:"🔋"},
  {id:18, name:"Wireless Earbuds", price:1199, category:"Electronics", icon:"🎧"},
  {id:19, name:"Laptop Stand", price:599, category:"Accessories", icon:"💻"},
  {id:20, name:"Women's Handbag", price:1299, category:"Fashion", icon:"👜"},
  {id:21, name:"Denim Jacket", price:1799, category:"Fashion", icon:"🧥"},
  {id:22, name:"Sports Shoes", price:1999, category:"Fashion", icon:"👟"},
  {id:23, name:"Travel Backpack", price:1199, category:"Accessories", icon:"🎒"},
  {id:24, name:"Hair Shampoo", price:299, category:"Beauty", icon:"🧴"},
  {id:25, name:"Face Moisturizer", price:349, category:"Beauty", icon:"🧴"},
  {id:26, name:"Rose Lip Balm", price:199, category:"Beauty", icon:"💄"},
  {id:27, name:"Sunglasses Case", price:249, category:"Accessories", icon:"🕶️"},
  {id:28, name:"Ceramic Coffee Mug", price:299, category:"Home", icon:"☕"},
  {id:29, name:"Table Lamp", price:899, category:"Home", icon:"💡"},
  // FASHION
  {id:30, name:"Women Floral Kurti", price:599, category:"Fashion", image:"https://images.unsplash.com/photo-1583391733956-6c78276477e8"},
  {id:31, name:"Casual Women Top", price:399, category:"Fashion", image:"https://images.unsplash.com/photo-1483985988355-763728e1935b"},
  {id:32, name:"Men Casual Shirt", price:699, category:"Fashion", image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c"},
  {id:33, name:"Women Printed Dress", price:799, category:"Fashion", image:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b"},
  {id:34, name:"Stylish Jeans", price:899, category:"Fashion", image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246"},
  {id:35, name:"Cotton Saree", price:999, category:"Fashion", image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c"},
  {id:36, name:"Men T-Shirt", price:449, category:"Fashion", image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
  {id:37, name:"Women Hoodie", price:749, category:"Fashion", image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7"},
  {id:38, name:"Casual Jacket", price:1199, category:"Fashion", image:"https://images.unsplash.com/photo-1544022613-e87ca75a784a"},
  {id:39, name:"Party Wear Dress", price:1299, category:"Fashion", image:"https://images.unsplash.com/photo-1566174053879-31528523f8ae"},

  // BEAUTY
  {id:40, name:"Vitamin C Serum", price:299, category:"Beauty", image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"},
  {id:41, name:"Face Moisturizer", price:249, category:"Beauty", image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19"},
  {id:42, name:"Sunscreen SPF 50", price:349, category:"Beauty", image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8"},
  {id:43, name:"Lipstick", price:199, category:"Beauty", image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa"},
  {id:44, name:"Makeup Kit", price:699, category:"Beauty", image:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796"},

  // HOME
  {id:45, name:"Decorative Table Lamp", price:599, category:"Home", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c"},
  {id:46, name:"Wall Clock", price:399, category:"Home", image:"https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c"},
  {id:47, name:"Decorative Vase", price:349, category:"Home", image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d"},
  {id:48, name:"Cushion Set", price:499, category:"Home", image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2"},
  {id:49, name:"Indoor Plant Pot", price:299, category:"Home", image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411"},

  // ACCESSORIES
  {id:50, name:"Women Handbag", price:799, category:"Accessories", image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3"},
  {id:51, name:"Stylish Backpack", price:699, category:"Accessories", image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"},
  {id:52, name:"Classic Sunglasses", price:399, category:"Accessories", image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083"},
  {id:53, name:"Wrist Watch", price:999, category:"Accessories", image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"},
  {id:54, name:"Fashion Earrings", price:249, category:"Accessories", image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908"},

  // ELECTRONICS
  {id:55, name:"Wireless Headphones", price:1499, category:"Electronics", image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"},
  {id:56, name:"Smart Watch", price:1299, category:"Electronics", image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"},
  {id:57, name:"Bluetooth Speaker", price:999, category:"Electronics", image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1"},
  {id:58, name:"Wireless Mouse", price:499, category:"Electronics", image:"https://images.unsplash.com/photo-1527814050087-3793815479db"},
  {id:59, name:"Mobile Power Bank", price:899, category:"Electronics", image:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5"}
];


let cart = JSON.parse(localStorage.getItem("auraCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("auraWishlist") || "[]");

const money = n => "₹" + n.toLocaleString("en-IN");

function saveData() {
  localStorage.setItem("auraCart", JSON.stringify(cart));
  localStorage.setItem("auraWishlist", JSON.stringify(wishlist));
}

function productCard(p) {
  const liked = wishlist.includes(p.id);

  return `
    <div class="product-card">
      <div class="product-image">${p.icon}</div>
      <h3>${p.name}</h3>
      <p class="price">${money(p.price)}</p>
      <div class="card-actions">
        <button data-add="${p.id}">Add to Cart</button>
        <button class="wish-btn" data-wish="${p.id}">
          ${liked ? "♥" : "♡"}
        </button>
      </div>
    </div>
  `;
}

function renderProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;

  let list = products.filter(p =>
    p.name.toLowerCase().includes(search) &&
    (category === "All" || p.category === category)
  );

  if (sort === "low") list.sort((a,b) => a.price-b.price);
  if (sort === "high") list.sort((a,b) => b.price-a.price);

  document.getElementById("product-list").innerHTML =
    list.length ? list.map(productCard).join("") :
    `<p class="empty">No products found.</p>`;
}

function renderWishlist() {
  const list = products.filter(p => wishlist.includes(p.id));

  document.getElementById("wishlist-list").innerHTML =
    list.length ? list.map(productCard).join("") :
    `<p class="empty">Your wishlist is empty ♡</p>`;

  document.getElementById("wish-count").textContent = wishlist.length;
}

function renderCart() {
  const container = document.getElementById("cart-items");

  document.getElementById("cart-count").textContent =
    cart.reduce((sum,item) => sum + item.qty, 0);

  if (!cart.length) {
    container.innerHTML = `<p class="empty">Your cart is empty. Start shopping!</p>`;
  } else {
    container.innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id);

      return `
        <div class="cart-item">
          <span class="item-icon">${p.icon}</span>
          <div>
            <strong>${p.name}</strong>
            <p>${money(p.price)}</p>
          </div>
          <div class="quantity">
            <button data-minus="${p.id}">−</button>
            <span>${item.qty}</span>
            <button data-plus="${p.id}">+</button>
          </div>
          <strong>${money(p.price * item.qty)}</strong>
          <button class="remove-btn" data-remove="${p.id}">Remove</button>
        </div>
      `;
    }).join("");
  }

  const subtotal = cart.reduce((sum,item) => {
    const p = products.find(x => x.id === item.id);
    return sum + p.price * item.qty;
  }, 0);

  const delivery = subtotal > 0 ? (subtotal >= 999 ? 0 : 50) : 0;

  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("delivery").textContent =
    delivery === 0 && subtotal > 0 ? "FREE" : money(delivery);
  document.getElementById("total").textContent = money(subtotal + delivery);

  document.getElementById("checkout-btn").disabled = cart.length === 0;
}

function refresh() {
  saveData();
  renderProducts();
  renderWishlist();
  renderCart();
}

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const wish = event.target.closest("[data-wish]");
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (add) {
    const id = Number(add.dataset.add);
    const item = cart.find(x => x.id === id);

    if (item) item.qty++;
    else cart.push({id, qty:1});

    refresh();
    alert("Product added to your cart!");
  }

  if (wish) {
    const id = Number(wish.dataset.wish);

    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(x => x !== id);
    } else {
      wishlist.push(id);
    }
    refresh();
  }

  if (plus) {
    const item = cart.find(x => x.id === Number(plus.dataset.plus));
    if (item) item.qty++;
    refresh();
  }

  if (minus) {
    const id = Number(minus.dataset.minus);
    const item = cart.find(x => x.id === id);

    if (item) item.qty--;
    cart = cart.filter(x => x.qty > 0);
    refresh();
  }

  if (remove) {
    const id = Number(remove.dataset.remove);
    cart = cart.filter(x => x.id !== id);
    refresh();
  }
});

document.getElementById("search").addEventListener("input", renderProducts);
document.getElementById("category").addEventListener("change", renderProducts);
document.getElementById("sort").addEventListener("change", renderProducts);

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (!cart.length) return;
  document.getElementById("checkout").scrollIntoView({behavior:"smooth"});
});

document.getElementById("checkout-form").addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) {
    alert("Your cart is empty!");
    return;
  }

  const form = new FormData(event.target);
  const name = form.get("name");
  const orderTotal = document.getElementById("total").textContent;

  document.getElementById("order-details").textContent =
    `Thank you ${name}! Your demo order total is ${orderTotal}.`;

  cart = [];
  saveData();
  renderCart();

  event.target.hidden = true;
  document.getElementById("order-success").hidden = false;
});

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("contact-status").textContent =
    "Thank you! This demo form has been submitted locally.";
  event.target.reset();
});

renderProducts();
renderWishlist();
renderCart();