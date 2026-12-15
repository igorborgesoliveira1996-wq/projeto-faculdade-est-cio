// Josi Cosméticos — catálogo demonstrativo.
// Altere os produtos, preços e imagens neste arquivo quando quiser.

const WHATSAPP_NUMBER = "5551990128592"; // Brasil + DDD 51 + número informado

const products = [
  {
    id: 1,
    name: "Conjunto Azul",
    category: "Lingerie",
    price: 39.90,
    description: "Lindo conjunto de lingerie azul.",
    tag: "NOVIDADE",
    image: "conjunto azul.jpeg"
  },
  {
    id: 2,
    name: "Conjunto Rosa",
    category: "Lingerie",
    price: 39.90,
    description: "Lindo conjunto de lingerie rosa.",
    tag: "DESTAQUE",
    image: "conjunto rosa.jpeg"
  },
  {
    id: 3,
    name: "Conjunto Vermelho",
    category: "Lingerie",
    price: 39.90,
    description: "Lindo conjunto de lingerie vermelho.",
    tag: "NOVIDADE",
    image: "conjunto vermelho.jpeg"
  },
{
  id: 4,
  name: "Conjunto azul Claro",
  category: "Lingerie",
  price: 39.90,
  description: "Lindo conjunto de lingerie azul claro.",
  tag: "NOVIDADE",
  image: "conjunto azul claro.jpeg"
}

];


   
let cart = [];
let customer = "";

const loginScreen = document.getElementById("loginScreen");
const store = document.getElementById("store");
const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const toast = document.getElementById("toast");

function money(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2300);
}

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const password = document.getElementById("demoPassword").value;
  const error = document.getElementById("loginError");

  if (password !== "1234") {
    error.textContent = "Senha demonstrativa incorreta. Digite 1234.";
    return;
  }
  if (!name) {
    error.textContent = "Digite seu nome para entrar.";
    return;
  }
  customer = name;
  error.textContent = "";
  loginScreen.classList.add("hidden");
  store.classList.remove("hidden");
  document.getElementById("welcomeText").textContent = `Olá, ${customer}!`;
  renderProducts();
});

document.getElementById("logoutButton").addEventListener("click", () => {
  cart = [];
  updateCart();
  store.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  document.getElementById("loginForm").reset();
  customer = "";
});

function renderProducts(category = "Todos") {
  const visibleProducts = category === "Todos" ? products : products.filter(p => p.category === category);
  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback')">
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-buy-row">
          <span class="product-price">${money(product.price)}</span>
          <button class="add-button" data-add="${product.id}" aria-label="Adicionar ${product.name} à sacola">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.getElementById("filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.category);
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = Number(button.dataset.add);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...products.find(p => p.id === id), quantity: 1 });
  updateCart();
  showToast("Produto adicionado à sua sacola ♡");
});

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  const container = document.getElementById("cartItems");

  if (!cart.length) {
    container.innerHTML = '<p class="empty-cart">Sua sacola está esperando por escolhas especiais. ♡</p>';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-line">
      <div><strong>${item.name}</strong><small>${money(item.price)} cada</small></div>
      <div class="quantity-controls">
        <button data-change="-1" data-id="${item.id}" aria-label="Diminuir quantidade">−</button>
        <span>${item.quantity}</span>
        <button data-change="1" data-id="${item.id}" aria-label="Aumentar quantidade">+</button>
      </div>
    </div>
  `).join("");
}

document.getElementById("cartItems").addEventListener("click", (event) => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  const item = cart.find(product => product.id === Number(button.dataset.id));
  if (!item) return;
  item.quantity += Number(button.dataset.change);
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== item.id);
  updateCart();
});

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}
document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Adicione pelo menos um produto à sacola.");
    return;
  }
  const lines = cart.map(item => `• ${item.name} — ${item.quantity} x ${money(item.price)} = ${money(item.price * item.quantity)}`);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = [
    "Olá! Gostaria de fazer um pedido na Lust Cosméticos. ♡",
    `Nome: ${customer}`,
    "",
    ...lines,
    "",
    `*Total: ${money(total)}*`,
    "",
    "Pode confirmar a disponibilidade, por favor?"
  ].join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
updateCart();
