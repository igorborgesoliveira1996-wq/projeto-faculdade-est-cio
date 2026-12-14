// Josi Cosméticos — catálogo demonstrativo.
// Altere os produtos, preços e imagens neste arquivo quando quiser.

const WHATSAPP_NUMBER = "5551990128592"; // Brasil + DDD 51 + número informado

const products = [
  { id: 1, name: "Sérum Iluminador", category: "Skincare", price: 49.90, description: "Um cuidado leve para uma pele com viço.", tag: "MAIS VENDIDO", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85" },
  { id: 2, name: "Creme Hidratante", category: "Skincare", price: 59.90, description: "Hidratação e carinho para sua rotina.", tag: "CUIDADO DIÁRIO", image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85" },
  { id: 3, name: "Batom Rosé", category: "Maquiagem", price: 32.90, description: "Um toque de cor elegante para os lábios.", tag: "QUERIDINHO", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85" },
  { id: 4, name: "Paleta Nude", category: "Maquiagem", price: 69.90, description: "Tons versáteis para criar seu visual.", tag: "ESSENCIAL", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=85" },
  { id: 5, name: "Perfume Floral", category: "Perfumes", price: 89.90, description: "Uma fragrância delicada e marcante.", tag: "ESPECIAL", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85" },
  { id: 6, name: "Body Splash", category: "Perfumes", price: 44.90, description: "Frescor perfumado para todos os momentos.", tag: "LEVEZA", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85" },
  { id: 7, name: "Óleo Capilar", category: "Cabelos", price: 39.90, description: "Brilho e maciez para finalizar seus fios.", tag: "BRILHO EXTRA", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85" },
  { id: 8, name: "Máscara Nutritiva", category: "Cabelos", price: 54.90, description: "Um momento de cuidado para seus cabelos.", tag: "AUTOCUIDADO", image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=85" }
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
    "Olá! Gostaria de fazer um pedido na Josi Cosméticos. ♡",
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
