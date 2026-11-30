// ===== CONFIGURACIÓN =====
// Para conectar Google Sheets, pegá aquí el enlace CSV publicado:
const SHEETS_CSV_URL = '';
// Número en formato internacional, sin + ni espacios:
const WHATSAPP_NUMBER = '5491112345678';

const demoProducts = [
  { id: 1, name: 'Tomate perita', category: 'Verduras', price: 1800, oldPrice: null, unit: 'kg', offer: '', image: 'https://images.unsplash.com/photo-1546470427-e5ac89b7e4d8?auto=format&fit=crop&w=500&q=80' },
  { id: 2, name: 'Lechuga criolla', category: 'Verduras', price: 1200, oldPrice: null, unit: 'unidad', offer: '', image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=500&q=80' },
  { id: 3, name: 'Palta', category: 'Frutas', price: 2900, oldPrice: 3400, unit: 'kg', offer: '15% OFF', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=500&q=80' },
  { id: 4, name: 'Limones', category: 'Frutas', price: 1600, oldPrice: null, unit: 'kg', offer: '', image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=500&q=80' },
  { id: 5, name: 'Papa blanca', category: 'Verduras', price: 950, oldPrice: null, unit: 'kg', offer: '', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=500&q=80' },
  { id: 6, name: 'Frutillas', category: 'Frutas', price: 3200, oldPrice: 3800, unit: 'kg', offer: 'Oferta', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=500&q=80' },
  { id: 7, name: 'Zanahoria', category: 'Verduras', price: 1100, oldPrice: null, unit: 'kg', offer: '', image: 'https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=500&q=80' },
  { id: 8, name: 'Banana', category: 'Frutas', price: 2100, oldPrice: null, unit: 'kg', offer: '', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=500&q=80' },
  { id: 9, name: 'Cebolla', category: 'Verduras', price: 890, oldPrice: null, unit: 'kg', offer: '', image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=500&q=80' },
  { id: 10, name: 'Naranja jugosa', category: 'Frutas', price: 1700, oldPrice: null, unit: 'kg', offer: '', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=500&q=80' },
  { id: 11, name: 'Morrones', category: 'Verduras', price: 2800, oldPrice: null, unit: 'kg', offer: '', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=500&q=80' },
  { id: 12, name: 'Canasta semanal', category: 'Canastas', price: 15500, oldPrice: 17500, unit: 'unidad', offer: 'Ahorro', image: 'https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=500&q=80' }
];

let products = [];
let cart = {};
let activeCategory = 'Todos';

const money = value => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);

async function loadProducts() {
  if (!SHEETS_CSV_URL) return demoProducts;
  try {
    const response = await fetch(SHEETS_CSV_URL);
    if (!response.ok) throw new Error('No se pudo conectar con Google Sheets');
    const csv = await response.text();
    const rows = parseCSV(csv);
    return rows.slice(1).map((row, index) => ({
      id: index + 1,
      name: row[0]?.trim(),
      category: row[1]?.trim() || 'Otros',
      price: Number(String(row[2] || 0).replace(/[^0-9.,]/g, '').replace(',', '.')),
      oldPrice: row[3] ? Number(String(row[3]).replace(/[^0-9.,]/g, '').replace(',', '.')) : null,
      unit: row[4]?.trim() || 'unidad',
      offer: row[5]?.trim() || '',
      image: row[6]?.trim() || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80'
    })).filter(product => product.name);
  } catch (error) {
    console.warn(error);
    return demoProducts;
  }
}

function parseCSV(text) {
  const rows = []; let row = []; let value = ''; let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') { if (quoted && text[i + 1] === '"') { value += '"'; i++; } else quoted = !quoted; }
    else if (char === ',' && !quoted) { row.push(value); value = ''; }
    else if ((char === '\n' || char === '\r') && !quoted) { if (char === '\r' && text[i + 1] === '\n') i++; row.push(value); if (row.some(cell => cell)) rows.push(row); row = []; value = ''; }
    else value += char;
  }
  row.push(value); if (row.some(cell => cell)) rows.push(row);
  return rows;
}

function renderFilters() {
  const categories = ['Todos', ...new Set(products.map(product => product.category))];
  document.getElementById('filters').innerHTML = categories.map(category => `<button class="filter ${category === activeCategory ? 'active' : ''}" data-category="${category}">${category}</button>`).join('');
}

function renderProducts() {
  const query = document.getElementById('search').value.trim().toLowerCase();
  const visible = products.filter(product => (activeCategory === 'Todos' || product.category === activeCategory) && product.name.toLowerCase().includes(query));
  document.getElementById('productGrid').innerHTML = visible.length ? visible.map(product => `
    <article class="card">
      <div class="card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.offer ? `<span class="offer">${product.offer}</span>` : ''}
      </div>
      <div class="card-body">
        <span class="card-category">${product.category}</span>
        <h3 class="card-name">${product.name}</h3>
        <div class="card-bottom">
          <div class="price-wrap">
            ${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ''}
            <span class="price">${money(product.price)}</span>
            <span class="unit">por ${product.unit}</span>
          </div>
          <button class="add" data-id="${product.id}" aria-label="Agregar ${product.name}">+</button>
        </div>
      </div>
    </article>`).join('') : '<p style="grid-column:1/-1;text-align:center;color:#818b84;padding:50px">No encontramos productos.</p>';
}

function updateCart() {
  const entries = Object.entries(cart).map(([id, quantity]) => ({ product: products.find(item => item.id === Number(id)), quantity })).filter(item => item.product);
  const count = entries.reduce((sum, item) => sum + item.quantity, 0);
  const total = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = money(total);
  document.getElementById('cartItems').innerHTML = entries.length ? entries.map(({ product, quantity }) => `
    <div class="cart-row">
      <img src="${product.image}" alt="">
      <div><div class="cart-row-name">${product.name}</div><div class="cart-row-price">${money(product.price)}</div></div>
      <div class="qty"><button data-change="-1" data-id="${product.id}" aria-label="Quitar">−</button><span>${quantity}</span><button data-change="1" data-id="${product.id}" aria-label="Agregar">+</button></div>
    </div>`).join('') : '<div class="empty"><p>Tu carrito está vacío.<br>Agregá productos frescos.</p></div>';
}

function openCart() { document.getElementById('cart').classList.add('open'); document.getElementById('overlay').classList.add('open'); }
function closeCart() { document.getElementById('cart').classList.remove('open'); document.getElementById('overlay').classList.remove('open'); }

function checkout() {
  const entries = Object.entries(cart).map(([id, quantity]) => ({ product: products.find(item => item.id === Number(id)), quantity })).filter(item => item.product);
  if (!entries.length) return openCart();
  const lines = entries.map(({ product, quantity }) => `• ${quantity} x ${product.name} - ${money(product.price * quantity)}`);
  const total = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const message = `Hola! Quiero hacer un pedido:\n\n${lines.join('\n')}\n\nTotal estimado: ${money(total)}\n\n¿Está disponible para entrega?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}

async function init() {
  products = await loadProducts();
  renderFilters(); renderProducts(); updateCart();
  document.getElementById('filters').addEventListener('click', event => { const button = event.target.closest('[data-category]'); if (!button) return; activeCategory = button.dataset.category; renderFilters(); renderProducts(); });
  document.getElementById('search').addEventListener('input', renderProducts);
  document.getElementById('productGrid').addEventListener('click', event => { const button = event.target.closest('[data-id]'); if (!button) return; const id = Number(button.dataset.id); cart[id] = (cart[id] || 0) + 1; updateCart(); openCart(); });
  document.getElementById('cartItems').addEventListener('click', event => { const button = event.target.closest('[data-change]'); if (!button) return; const id = Number(button.dataset.id); cart[id] = (cart[id] || 0) + Number(button.dataset.change); if (cart[id] <= 0) delete cart[id]; updateCart(); });
  document.getElementById('openCart').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('overlay').addEventListener('click', closeCart);
  document.getElementById('checkout').addEventListener('click', checkout);
}
init();
