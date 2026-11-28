// =====================================
// AURAMART - COMPLETE JAVASCRIPT
// =====================================

// ALL PRODUCTS
const products = [
  // OLD PRODUCTS
  {id:1,name:"Wireless Headphones",price:1499,category:"Electronics",icon:"🎧"},
  {id:2,name:"Smart Watch",price:2199,category:"Electronics",icon:"⌚"},
  {id:3,name:"Stylish Backpack",price:999,category:"Accessories",icon:"🎒"},
  {id:4,name:"Casual Sneakers",price:1799,category:"Fashion",icon:"👟"},
  {id:5,name:"Classic Sunglasses",price:799,category:"Fashion",icon:"🕶️"},
  {id:6,name:"Travel Bottle",price:499,category:"Accessories",icon:"🧴"},
  {id:7,name:"Bluetooth Speaker",price:1299,category:"Electronics",icon:"🔊"},
  {id:8,name:"Fashion Watch",price:1599,category:"Accessories",icon:"⌚"},

  // FASHION PRODUCTS
  {id:30,name:"Women's Printed Kurti",price:399,category:"Fashion",icon:"👗"},
  {id:31,name:"Floral Cotton Kurti",price:449,category:"Fashion",icon:"🌸"},
  {id:32,name:"Women's Casual Top",price:299,category:"Fashion",icon:"👚"},
  {id:33,name:"Designer Saree",price:699,category:"Fashion",icon:"🥻"},
  {id:34,name:"Women's Palazzo Set",price:599,category:"Fashion",icon:"👖"},
  {id:35,name:"Men's Casual Shirt",price:499,category:"Fashion",icon:"👔"},
  {id:36,name:"Men's Printed T-Shirt",price:299,category:"Fashion",icon:"👕"},
  {id:37,name:"Women's Western Dress",price:549,category:"Fashion",icon:"👗"},
  {id:38,name:"Denim Jeans",price:699,category:"Fashion",icon:"👖"},
  {id:39,name:"Women's Night Suit",price:499,category:"Fashion",icon:"🌙"},

  // ACCESSORIES
  {id:40,name:"Fashion Earrings Set",price:149,category:"Accessories",icon:"💎"},
  {id:41,name:"Women's Handbag",price:499,category:"Accessories",icon:"👜"},
  {id:42,name:"Trendy Hair Clips",price:99,category:"Accessories",icon:"🎀"},
  {id:43,name:"Fashion Bracelet",price:129,category:"Accessories",icon:"📿"},
  {id:44,name:"Women's Wallet",price:199,category:"Accessories",icon:"👛"},
  {id:45,name:"Makeup Brush Set",price:249,category:"Accessories",icon:"💄"},
  {id:46,name:"Decorative Necklace",price:199,category:"Accessories",icon:"📿"},
  {id:47,name:"Ladies Sling Bag",price:399,category:"Accessories",icon:"👜"},
  {id:48,name:"Stylish Hair Band",price:99,category:"Accessories",icon:"🎀"},
  {id:49,name:"Makeup Organizer",price:299,category:"Accessories",icon:"🧴"},

  // ELECTRONICS
  {id:50,name:"Mini Bluetooth Earbuds",price:599,category:"Electronics",icon:"🎧"},
  {id:51,name:"LED Night Lamp",price:299,category:"Electronics",icon:"💡"},
  {id:52,name:"Mobile Phone Stand",price:149,category:"Electronics",icon:"📱"},
  {id:53,name:"USB Charging Cable",price:99,category:"Electronics",icon:"🔌"},
  {id:54,name:"Portable Mini Fan",price:399,category:"Electronics",icon:"🌀"},
  {id:55,name:"Wireless Mouse",price:349,category:"Electronics",icon:"🖱️"},
  {id:56,name:"Digital Alarm Clock",price:299,category:"Electronics",icon:"⏰"},
  {id:57,name:"LED Desk Light",price:349,category:"Electronics",icon:"💡"},
  {id:58,name:"Mobile Back Cover",price:149,category:"Accessories",icon:"📱"},
  {id:59,name:"Travel Jewellery Box",price:249,category:"Accessories",icon:"💍"}
];


// =====================================
// PRODUCT IMAGE KEYWORDS
// =====================================

const imageTags = {
  1:"wireless headphones",
  2:"smart watch",
  3:"backpack",
  4:"casual sneakers",
  5:"sunglasses",
  6:"water bottle",
  7:"bluetooth speaker",
  8:"wrist watch",

  30:"women kurti",
  31:"floral kurti",
  32:"women casual top",
  33:"indian saree",
  34:"women palazzo",
  35:"men casual shirt",
  36:"men t shirt",
  37:"women dress",
  38:"denim jeans",
  39:"women night suit",

  40:"fashion earrings",
  41:"women handbag",
  42:"hair clips",
  43:"fashion bracelet",
  44:"women wallet",
  45:"makeup brushes",
  46:"fashion necklace",
  47:"sling bag",
  48:"hair band",
  49:"makeup organizer",

  50:"wireless earbuds",
  51:"LED night lamp",
  52:"mobile phone stand",
  53:"USB cable",
  54:"portable mini fan",
  55:"wireless computer mouse",
  56:"digital alarm clock",
  57:"LED desk lamp",
  58:"mobile phone case",
  59:"jewellery box"
};


// PRODUCT IMAGE FUNCTION
function productImage(p) {
  const tag = imageTags[p.id] || p.name;

  return `
    <img
      src="https://loremflickr.com/600/700/${encodeURIComponent(tag)}"
      alt="${p.name}"
      loading="lazy"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
    >
    <span class="image-fallback" style="display:none">
      ${p.icon}
    </span>
  `;
}


// =====================================
// LOCAL STORAGE
// =====================================

function loadData(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

let cart = loadData("auraCart", []);
let wishlist = loadData("auraWishlist", []);

cart = cart
  .filter(item =>
    products.some(p => p.id === Number(item.id)) &&
    Number(item.qty) > 0
  )
  .map(item => ({
    id: Number(item.id),
    qty: Number(item.qty)
  }));

wishlist = wishlist
  .filter(id => products.some(p => p.id === Number(id)))
  .map(Number);

const money = n => "₹" + Number(n).toLocaleString("en-IN");

function saveData() {
  localStorage.setItem("auraCart", JSON.stringify(cart));
  localStorage.setItem("auraWishlist", JSON.stringify(wishlist));
}


// =====================================
// PRODUCT CARD
// =====================================

function productCard(p) {
  const liked = wishlist.includes(p.id);

  return `
    <div class="product-card">

      <div class="product-image">
        ${productImage(p)}
      </div>

      <h3>${p.name}</h3>

      <p class="price">${money(p.price)}</p>

      <div class="card-actions">

        <button data-add="${p.id}">
          Add to Cart
        </button>

        <button class="wish-btn" data-wish="${p.id}">
          ${liked ? "♥" : "♡"}
        </button>

      </div>

      <button data-view="${p.id}" class="view-btn">
        View Details
      </button>

    </div>
  `;
}


// =====================================
// PRODUCT DETAILS MODAL
// =====================================

const modal = document.createElement("div");

modal.id = "product-modal";

modal.style.cssText = `
  display:none;
  position:fixed;
  inset:0;
  background:rgba(0,0,0,.75);
  z-index:9999;
  justify-content:center;
  align-items:center;
  padding:20px;
`;

modal.innerHTML = `
  <div style="
    background:white;
    color:#222;
    padding:25px;
    border-radius:15px;
    max-width:380px;
    width:100%;
    text-align:center;
    position:relative;
    max-height:90vh;
    overflow:auto;
  ">

    <button id="close-modal" style="
      position:absolute;
      right:12px;
      top:10px;
      border:0;
      background:none;
      font-size:26px;
      cursor:pointer;
    ">×</button>

    <div id="modal-content"></div>

  </div>
`;

document.body.appendChild(modal);


function showProductDetails(id) {
  const p = products.find(item => item.id === Number(id));
  const content = document.getElementById("modal-content");

  if (!p) {
    content.innerHTML = `
      <h2>Product Not Found</h2>
      <p>This product is not available.</p>
    `;
  } else {
    content.innerHTML = `
      <div class="product-image">
        ${productImage(p)}
      </div>

      <h2>${p.name}</h2>

      <p>Category: ${p.category}</p>

      <h3 style="color:#8b5cf6">
        ${money(p.price)}
      </h3>

      <button data-add="${p.id}">
        Add to Cart
      </button>
    `;
  }

  modal.style.display = "flex";
}

document.getElementById("close-modal").addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});


// =====================================
// RENDER PRODUCTS
// =====================================

function renderProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;

  let list = products.filter(p =>
    p.name.toLowerCase().includes(search) &&
    (category === "All" || p.category === category)
  );

  if (sort === "low") {
    list.sort((a,b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a,b) => b.price - a.price);
  }

  document.getElementById("product-list").innerHTML =
    list.length
      ? list.map(productCard).join("")
      : `<p class="empty">No products found.</p>`;
}


// =====================================
// WISHLIST
// =====================================

function renderWishlist() {
  const list = products.filter(p => wishlist.includes(p.id));

  document.getElementById("wishlist-list").innerHTML =
    list.length
      ? list.map(productCard).join("")
      : `<p class="empty">Your wishlist is empty ♡</p>`;

  document.getElementById("wish-count").textContent =
    wishlist.length;
}


// =====================================
// CART
// =====================================

function renderCart() {
  const container = document.getElementById("cart-items");

  document.getElementById("cart-count").textContent =
    cart.reduce((sum,item) => sum + item.qty, 0);

  if (!cart.length) {
    container.innerHTML =
      `<p class="empty">Your cart is empty. Start shopping!</p>`;
  } else {

    container.innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id);

      if (!p) return "";

      return `
        <div class="cart-item">

          <div class="cart-product-image">
            ${productImage(p)}
          </div>

          <div>
            <strong>${p.name}</strong>
            <p>${money(p.price)}</p>
          </div>

          <div class="quantity">

            <button data-minus="${p.id}">−</button>

            <span>${item.qty}</span>

            <button data-plus="${p.id}">+</button>

          </div>

          <strong>
            ${money(p.price * item.qty)}
          </strong>

          <button class="remove-btn" data-remove="${p.id}">
            Remove
          </button>

        </div>
      `;
    }).join("");
  }

  const subtotal = cart.reduce((sum,item) => {
    const p = products.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const delivery =
    subtotal > 0 ? (subtotal >= 999 ? 0 : 50) : 0;

  document.getElementById("subtotal").textContent =
    money(subtotal);

  document.getElementById("delivery").textContent =
    delivery === 0 && subtotal > 0 ? "FREE" : money(delivery);

  document.getElementById("total").textContent =
    money(subtotal + delivery);

  document.getElementById("checkout-btn").disabled =
    cart.length === 0;
}


// =====================================
// REFRESH ALL
// =====================================

function refresh() {
  saveData();
  renderProducts();
  renderWishlist();
  renderCart();
}


// =====================================
// ALL BUTTON ACTIONS
// =====================================

document.addEventListener("click", event => {

  const add = event.target.closest("[data-add]");
  const wish = event.target.closest("[data-wish]");
  const view = event.target.closest("[data-view]");
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  // VIEW DETAILS
  if (view) {
    showProductDetails(view.dataset.view);
  }

  // ADD TO CART
  if (add) {
    const id = Number(add.dataset.add);

    if (!products.some(p => p.id === id)) {
      alert("Product not found!");
      return;
    }

    const item = cart.find(x => x.id === id);

    if (item) {
      item.qty++;
    } else {
      cart.push({id, qty:1});
    }

    refresh();
    alert("Product added to your cart!");
  }

  // WISHLIST
  if (wish) {
    const id = Number(wish.dataset.wish);

    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(x => x !== id);
    } else {
      wishlist.push(id);
    }

    refresh();
  }

  // INCREASE QUANTITY
  if (plus) {
    const item = cart.find(
      x => x.id === Number(plus.dataset.plus)
    );

    if (item) {
      item.qty++;
    }

    refresh();
  }

  // DECREASE QUANTITY
  if (minus) {
    const id = Number(minus.dataset.minus);
    const item = cart.find(x => x.id === id);

    if (item) {
      item.qty--;
    }

    cart = cart.filter(x => x.qty > 0);

    refresh();
  }

  // REMOVE FROM CART
  if (remove) {
    const id = Number(remove.dataset.remove);

    cart = cart.filter(x => x.id !== id);

    refresh();
  }

});


// =====================================
// SEARCH, CATEGORY AND SORT
// =====================================

document.getElementById("search").addEventListener(
  "input",
  renderProducts
);

document.getElementById("category").addEventListener(
  "change",
  renderProducts
);

document.getElementById("sort").addEventListener(
  "change",
  renderProducts
);


// =====================================
// CHECKOUT
// =====================================

document.getElementById("checkout-btn").addEventListener("click", () => {

  if (!cart.length) return;

  document.getElementById("checkout").scrollIntoView({
    behavior:"smooth"
  });

});


document.getElementById("checkout-form").addEventListener("submit", event => {

  event.preventDefault();

  if (!cart.length) {
    alert("Your cart is empty!");
    return;
  }

  const form = new FormData(event.target);
  const name = form.get("name");

  const orderTotal =
    document.getElementById("total").textContent;

  document.getElementById("order-details").textContent =
    `Thank you ${name}! Your demo order total is ${orderTotal}.`;

  cart = [];

  saveData();
  renderCart();

  event.target.hidden = true;

  document.getElementById("order-success").hidden = false;

});


// =====================================
// CONTACT FORM
// =====================================

document.getElementById("contact-form").addEventListener("submit", event => {

  event.preventDefault();

  document.getElementById("contact-status").textContent =
    "Thank you! This demo form has been submitted locally.";

  event.target.reset();

});


// =====================================
// INITIAL LOAD
// =====================================

refresh();