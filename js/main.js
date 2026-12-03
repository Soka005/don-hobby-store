// =====================================================
//  D.O.N HOBBY STORE – main.js  (full rewrite)
// =====================================================

// ===== UTILS =====
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const money = n => n.toLocaleString('vi-VN') + 'đ';

// Chống XSS: escape mọi dữ liệu text trước khi đưa vào innerHTML
const esc = v => String(v ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Chuẩn hóa chuỗi để tìm kiếm không dấu (mô hình = mo hinh)
const norm = s => String(s ?? '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

// Phí vận chuyển: chỉ định nghĩa ở MỘT chỗ
const FREE_SHIP = 1000000;
const SHIP_FEE  = 30000;
const shippingFee = sub => (sub > 0 && sub < FREE_SHIP) ? SHIP_FEE : 0;

const store = {
  get(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } },
  set(k, v)   { try { localStorage.setItem(k, JSON.stringify(v)); }         catch {} }
};

function starsHTML(rating, count='') {
  const r    = Math.round(rating * 2) / 2;          // làm tròn tới 0.5
  const full = Math.floor(r);
  const half = r - full === 0.5;
  const icons = '★'.repeat(full) + (half ? '<span class="star-half">★</span>' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
  return `<span class="star-icons">${icons}</span><span class="star-label">${rating}${count ? ` (${count})` : ''}</span>`;
}

// ===== SVG ART (placeholder khi không có ảnh thật) =====
function svgArt(p) {
  const h = p.hue ?? 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#edf1f6"/><g fill="none" stroke="#8493a8" stroke-width="5"><rect x="145" y="122" width="110" height="95" rx="9"/><circle cx="174" cy="151" r="10"/><path d="M148 210l34-35 23 22 18-19 29 32"/></g><text x="200" y="255" text-anchor="middle" font-family="Arial" font-size="16" fill="#53657c">Chưa có ảnh sản phẩm</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// Trả về ảnh thật nếu có, fallback về SVG
// Danh sách ảnh của sản phẩm: ảnh thật (images[] hoặc image) -> fallback SVG minh họa
function galleryOf(p) {
  const list = (p.images && p.images.length ? p.images : (p.image ? [p.image] : [])).filter(DON8.safe).map(DON8.resolve).filter(Boolean).map(esc);
  return list.length ? list : [svgArt(p)];
}
function art(p) {
  return galleryOf(p)[0];
}

// ===== STATE =====
const filter = { q: '', cat: 'all', price: 'all', sort: 'default', stock: 'all', brand: 'all' };
let cart    = store.get('hw_cart',    []);
let wish    = store.get('hw_wish',    []);
let compare = store.get('hw_compare', []);
let user    = store.get('hw_user',    null);
let theme   = store.get('hw_theme',   'dark');
let authMode = 'login';
let _prods  = [];
let page    = 1;
const PAGE_SIZE = 8;

// ===== ADMIN DATA MERGE =====
function loadAdminData() {
  DON8.categories();
  const adds  = store.get('hw_admin_add',  []);
  const dels  = store.get('hw_admin_del',  []);
  const edits = store.get('hw_admin_edit', {});
  _prods = PRODUCTS
    .filter(p => !dels.includes(p.id))
    .map(p => edits[String(p.id)] ? { ...p, ...edits[String(p.id)] } : p);
  const baseIds = new Set(PRODUCTS.map(p => p.id));
  _prods = [...adds.filter(p => !baseIds.has(p.id) && !dels.includes(p.id)).sort((a,b)=>b.id-a.id), ..._prods];
  // Gắn ảnh theo mã sản phẩm từ js/images.js (nếu sản phẩm chưa có ảnh riêng)
  const map = (typeof PRODUCT_IMAGES !== 'undefined') ? PRODUCT_IMAGES : {};
  _prods = _prods.map(p => Array.isArray(p.images) ? p : { ...p, images: map[p.code] || [] }).map(p=>DON8.sale(p)?{...p,old:p.price,price:p.flashPrice}:p);
  _prods = mergeOrderReviews(_prods, store.get('hw_orders', []));
}

const catName    = id => (CATEGORIES.find(c => c.id === id) || {}).name || id;
const findProduct = id => _prods.find(p => p.id === id);

// ===== TOAST =====
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 2800);
}

// ===== THEME =====
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  const btn = $('#themeBtn');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}
function toggleTheme() {
  theme = theme === 'dark' ? 'light' : 'dark';
  store.set('hw_theme', theme);
  applyTheme();
}

// ===== CATEGORIES =====
function renderCategories() {
  $('#catGrid').innerHTML = CATEGORIES.map(c => `
    <article class="cat-card">
      <div class="cat-art" style="background:linear-gradient(135deg,hsl(${Number(c.hue)||0},55%,20%),#111)">
        <img class="category-photo" src="${art(_prods.find(p=>p.code===({shf:'SHF-001',gundam:'GUN-003',anime:'ANI-001',kit:'KIT-002',acc:'ACC-001'}[c.id])) || _prods.find(p=>p.cat===c.id) || {})}" alt="${esc(c.name)}" loading="lazy">
      </div>
      <div class="t">
        <h3>${esc(c.name)}</h3>
        <button data-go="${esc(c.id)}">Xem sản phẩm</button>
      </div>
    </article>`).join('');

  $('#catSelect').innerHTML =
    `<option value="all">Tất cả danh mục</option>` +
    CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');


  $('#brandSelect').innerHTML = '<option value="all">Mọi thương hiệu</option>' + [...new Set(_prods.map(p=>p.brand).filter(Boolean))].sort().map(b=>`<option value="${esc(b)}">${esc(b)}</option>`).join('');
  $('#catSelect').value=filter.cat;$('#brandSelect').value=filter.brand;
  $('#searchSuggestions').innerHTML = _prods.map(p=>`<option value="${esc(p.name)}"></option>`).join('');
}

// ===== SKELETON LOADING =====
function renderSkeleton() {
  $('#productGrid').innerHTML = Array(8).fill(0).map(() => `
    <article class="card skeleton">
      <div class="thumb sk-box" style="aspect-ratio:1"></div>
      <div class="info" style="gap:8px">
        <div class="sk-line" style="width:40%;height:11px"></div>
        <div class="sk-line" style="width:85%;height:15px;margin-top:4px"></div>
        <div class="sk-line" style="width:65%;height:15px"></div>
        <div class="sk-line" style="width:50%;height:26px;margin-top:4px"></div>
        <div class="sk-line" style="width:38%;height:12px"></div>
        <div style="display:flex;gap:8px;margin-top:8px">
          <div class="sk-line" style="flex:1;height:34px;border-radius:4px"></div>
          <div class="sk-line" style="flex:1;height:34px;border-radius:4px"></div>
        </div>
      </div>
    </article>`).join('');
  $('#emptyState').hidden      = true;
  $('#productGrid').hidden     = false;
  $('#pagination').innerHTML   = '';
  $('#resultInfo').textContent = '';
}

// ===== FILTER + SORT =====
function getFiltered() {
  const q = norm(filter.q.trim());
  let list = _prods.filter(p => {
    if (q && !norm(p.name + ' ' + p.code + ' ' + (p.brand || '')).includes(q)) return false;
    if (filter.brand !== 'all' && p.brand !== filter.brand) return false;
    if (filter.sort === 'sale' && !(p.old > p.price)) return false;
    if (filter.cat !== 'all' && p.cat !== filter.cat) return false;
    if (filter.price !== 'all') {
      const [min, max] = filter.price.split('-').map(Number);
      if (p.price < min || p.price >= max) return false;
    }
    if (filter.stock === 'in'  && !p.stock) return false;
    if (filter.stock === 'out' &&  p.stock) return false;
    return true;
  });
  if (filter.sort === 'asc')    list.sort((a, b) => a.price  - b.price);
  if (filter.sort === 'desc')   list.sort((a, b) => b.price  - a.price);
  if (filter.sort === 'new')    list.sort((a, b) => (b.isNew - a.isNew) || (b.id - a.id));
  if (filter.sort === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  return list;
}

// ===== PAGINATION =====
function renderPagination(total) {
  const pag        = $('#pagination');
  const totalPages = Math.ceil(total / PAGE_SIZE);

  if (totalPages <= 1) { pag.innerHTML = ''; return; }

  // Build visible page numbers with ellipsis
  const nums = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) nums.push(i);
  } else {
    nums.push(1);
    if (page > 3)              nums.push('…');
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) nums.push(i);
    if (page < totalPages - 2) nums.push('…');
    nums.push(totalPages);
  }

  pag.innerHTML =
    `<button class="pag-btn arrow" data-page="${page - 1}" ${page === 1 ? 'disabled' : ''} aria-label="Trang trước">‹</button>` +
    nums.map(n =>
      n === '…'
        ? `<span class="pag-ellipsis">…</span>`
        : `<button class="pag-btn${n === page ? ' active' : ''}" data-page="${n}" aria-label="Trang ${n}">${n}</button>`
    ).join('') +
    `<button class="pag-btn arrow" data-page="${page + 1}" ${page === totalPages ? 'disabled' : ''} aria-label="Trang sau">›</button>`;
}

// ===== RENDER PRODUCTS =====
function renderProducts(reset = true) {
  if (reset) page = 1;
  const list   = getFiltered();
  page = Math.min(page, Math.max(1, Math.ceil(list.length / PAGE_SIZE)));
  const start  = (page - 1) * PAGE_SIZE;
  const sliced = list.slice(start, start + PAGE_SIZE);

  $('#productGrid').innerHTML = sliced.map(p => {
    const inWish = wish.includes(p.id);
    const inComp = compare.includes(p.id);
    const oos    = !p.stock;
    const compDis = !inComp && compare.length >= 3;
    return `
      <article class="card${oos ? ' oos' : ''}">
        <div class="thumb" data-view="${p.id}">
          <img src="${art(p)}" alt="${esc(p.name)}" loading="lazy" width="400" height="400">
          ${p.isNew ? '<span class="badge new">NEW</span>' : ''}
          ${p.old > p.price ? `<span class="badge sale">-${Math.round((1-p.price/p.old)*100)}%</span>` : ''}
          ${oos     ? '<div class="oos-overlay">HẾT HÀNG</div>' : ''}
          <button class="wish-btn${inWish ? ' active' : ''}" data-wish="${p.id}" aria-label="Yêu thích">♥</button>
        </div>
        <div class="info">
          <span class="code">${esc(p.brand || catName(p.cat))} · ${esc(p.code)}</span>
          <h3 class="name" data-view="${p.id}">${esc(p.name)}</h3>
          <div class="price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ''}</div>
          ${p.rating ? `<div class="stars-row">${starsHTML(p.rating, p.ratingCount)}</div>` : '<div class="stars-row"><span class="star-label">Chưa có đánh giá</span></div>'}
          <span class="stock ${p.stock ? 'in' : 'out'}">${p.stock ? (p.stock <= 3 ? `Chỉ còn ${p.stock}` : `Còn hàng (${p.stock})`) : 'Hết hàng'}</span>
          <div class="btns">
            <button class="btn-add" data-add="${p.id}" ${oos ? 'disabled' : ''}>+ Giỏ hàng</button>
            <button class="btn-view" data-view="${p.id}">Chi tiết</button>${p.preorderEnabled?`<button class="btn-view" data-preorder="${p.id}">Đặt trước</button>`:""}
          </div>
          <label class="compare-check" title="${compDis ? 'Tối đa 3 sản phẩm' : 'Thêm vào so sánh'}">
            <input type="checkbox" data-comp="${p.id}" ${inComp ? 'checked' : ''} ${compDis ? 'disabled' : ''}>
            So sánh
          </label>
        </div>
      </article>`;
  }).join('');

  $('#emptyState').hidden   = list.length > 0;
  $('#productGrid').hidden  = list.length === 0;
  renderPagination(list.length);
  $('#resultInfo').textContent = list.length
    ? `Trang ${page} / ${Math.ceil(list.length / PAGE_SIZE)} — ${list.length} sản phẩm`
    : '';
}

function setCategory(cat, scroll = true) {
  if (!$('#productPage').hidden) { history.pushState(null, '', '#products'); showCatalogPage(); }
  filter.cat = cat;
  $('#catSelect').value = cat;
  renderProducts();
  $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.cat === cat && cat !== ''));
  if (scroll) $('#products').scrollIntoView({ behavior: 'smooth' });
}

function resetFilters() {
  Object.assign(filter, { q: '', cat: 'all', price: 'all', sort: 'default', stock: 'all', brand: 'all' });
  $('#searchInput').value  = '';
  $('#priceSelect').value  = 'all';
  $('#sortSelect').value   = 'default';
  $('#stockSelect').value  = 'all';
  $('#brandSelect').value = 'all';
  setCategory('all', false);
}

// ===== WISHLIST =====
function saveWish() { store.set('hw_wish', wish); renderWishCount(); }

function toggleWish(id) {
  const p = findProduct(id);
  if (!p) return;
  if (wish.includes(id)) {
    wish = wish.filter(x => x !== id);
    toast(`Đã xóa "${esc(p.name)}" khỏi yêu thích`);
  } else {
    wish.push(id);
    toast(`Đã thêm "${esc(p.name)}" vào yêu thích ❤️`);
  }
  saveWish();
  $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle('active', wish.includes(id)));
}

function renderWishCount() {
  $('#wishCount').textContent = wish.length;
}

function renderWishDrawer() {
  if (!wish.length) {
    $('#wishItems').innerHTML = '<div class="cart-empty">Chưa có sản phẩm yêu thích.<br>Nhấn ♥ trên sản phẩm để thêm vào đây!</div>';
    return;
  }
  $('#wishItems').innerHTML = wish.map(id => {
    const p = findProduct(id); if (!p) return '';
    return `<div class="cart-item">
      <img src="${art(p)}" alt="">
      <div>
        <strong>${esc(p.name)}</strong>
        <div style="color:var(--red);font-weight:700;font-size:16px">${money(p.price)}</div>
        <div class="row" style="margin-top:8px">
          <button class="btn-add" style="padding:6px 12px;font-size:13px;border-radius:4px" data-add="${p.id}" ${p.stock ? '' : 'disabled'}>+ Giỏ hàng</button>
          <button class="rm" data-unwish="${p.id}">Xóa</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ===== CART =====
function saveCart() { store.set('hw_cart', cart); renderCart(); }

function addToCart(id, qty = 1) {
  const p = findProduct(id);
  if (!p || !p.stock) return toast('Sản phẩm đã hết hàng');
  const item = cart.find(i => i.id === id);
  const next = (item ? item.qty : 0) + qty;
  if (next > p.stock) return toast(`Chỉ còn ${p.stock} sản phẩm trong kho`);
  if (item) item.qty = next; else cart.push({ id, qty });
  saveCart();
  toast(`Đã thêm "${esc(p.name)}" vào giỏ hàng 🛒`);
  const b = $('#cartBtn');
  b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  const p    = findProduct(id);
  if (!item) return;
  if (item.qty + delta > p.stock) return toast(`Chỉ còn ${p.stock} sản phẩm`);
  item.qty += delta;
  if (item.qty <= 0) return removeFromCart(id);
  saveCart();
}

function removeFromCart(id) {
  const p = findProduct(id);
  cart = cart.filter(i => i.id !== id);
  saveCart();
  if (p) toast(`Đã xóa "${esc(p.name)}" khỏi giỏ hàng`);
}

function cartSubtotal(items = cart) {
  return items.reduce((s, i) => {
    const p = findProduct(i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
}

function renderCart() {
  cart = cart.filter(i => findProduct(i.id));
  const qty   = cart.reduce((s, i) => s + i.qty, 0);
  const sub   = cartSubtotal();
  const ship  = shippingFee(sub);
  const total = sub + ship;
  const FREE  = FREE_SHIP;

  $('#cartCount').textContent = qty;
  $('#cartQty').textContent   = qty;
  $('#cartTotal').textContent = money(total);
  $('#checkoutBtn').disabled  = qty === 0;

  const note = $('#shippingNote');
  if (sub === 0) {
    note.textContent = '';
    note.className   = 'shipping-note';
  } else if (sub < FREE) {
    note.innerHTML = `🚚 Thêm <b>${money(FREE - sub)}</b> để được <b>miễn phí ship</b>`;
    note.className = 'shipping-note warn';
  } else {
    note.innerHTML = `✅ Bạn được <b>miễn phí giao hàng</b>!`;
    note.className = 'shipping-note ok';
  }

  $('#cartItems').innerHTML = cart.length
    ? cart.map(i => {
        const p = findProduct(i.id);
        return `<div class="cart-item">
          <img src="${art(p)}" alt="">
          <div>
            <strong>${esc(p.name)}</strong>
            <div style="margin:4px 0;font-size:13px;color:var(--gray)">${money(p.price)} × ${i.qty} = <b style="color:var(--ink)">${money(p.price * i.qty)}</b></div>
            <div class="row">
              <div class="qty">
                <button data-dec="${p.id}" aria-label="Giảm">−</button>
                <span>${i.qty}</span>
                <button data-inc="${p.id}" aria-label="Tăng">+</button>
              </div>
              <button class="rm" data-rm="${p.id}">Xóa</button>
            </div>
          </div>
        </div>`;
      }).join('')
    : '<div class="cart-empty">Giỏ hàng đang trống.<br>Hãy chọn một mô hình bạn thích! 🎁</div>';
}

// ===== COMPARE =====
function saveCompare() {
  store.set('hw_compare', compare);
  renderCompareBar();
  renderProducts(false);
}

function toggleCompare(id) {
  if (compare.includes(id)) {
    compare = compare.filter(x => x !== id);
  } else {
    if (compare.length >= 3) return toast('Chỉ so sánh tối đa 3 sản phẩm cùng lúc');
    compare.push(id);
  }
  saveCompare();
}

function renderCompareBar() {
  const bar = $('#compareBar');
  bar.hidden = compare.length === 0;
  if (!compare.length) return;

  $('#compareCount').textContent = `${compare.length}/3 sản phẩm`;
  $('#compareItems').innerHTML = compare.map(id => {
    const p = findProduct(id); if (!p) return '';
    const short = p.name.length > 22 ? p.name.substring(0, 22) + '…' : p.name;
    return `<div class="compare-thumb">
      <img src="${art(p)}" alt="${esc(p.name)}" width="40" height="40">
      <span>${esc(short)}</span>
      <button class="compare-rm" data-uncomp="${id}" aria-label="Xóa khỏi so sánh">×</button>
    </div>`;
  }).join('');
}

function openCompareModal() {
  compare = compare.filter(id => findProduct(id));
  if (compare.length < 2) return toast('Chọn ít nhất 2 sản phẩm để so sánh');
  const prods = compare.map(id => findProduct(id)).filter(Boolean);
  const specKeys = [...new Set(prods.flatMap(p => Object.keys(p.specs || {})))];

  const colHdr = `<th style="font-size:12px;text-transform:uppercase;letter-spacing:1px">Thuộc tính</th>` +
    prods.map(p => `<th>
      <img src="${art(p)}" alt="${esc(p.name)}">
      <div style="font-size:14px;font-weight:600;margin-top:4px">${esc(p.name)}</div>
    </th>`).join('');

  const makeRow = (label, fn) =>
    `<tr><th>${esc(label)}</th>${prods.map(p => `<td>${fn(p)}</td>`).join('')}</tr>`;

  const rows = [
    makeRow('Giá bán',      p => `<span style="color:var(--red);font-weight:700;font-size:16px">${money(p.price)}</span>${p.old ? `<br><s style="color:var(--gray);font-size:12px">${money(p.old)}</s>` : ''}`),
    makeRow('Thương hiệu',  p => esc(p.brand)),
    makeRow('Danh mục',     p => esc(catName(p.cat))),
    makeRow('Đánh giá',     p => p.rating ? starsHTML(p.rating, p.ratingCount) : '—'),
    makeRow('Tình trạng',   p => p.stock ? `<span style="color:var(--green)">✅ Còn hàng (${p.stock})</span>` : `<span style="color:var(--gray)">❌ Hết hàng</span>`),
    ...specKeys.map(k => makeRow(k, p => esc((p.specs || {})[k] || '—'))),
    makeRow('', p => `<button class="btn-add" data-add="${p.id}" ${p.stock ? '' : 'disabled'} style="width:100%;padding:9px;border-radius:4px;font-size:13px">+ Thêm vào giỏ</button>`)
  ].join('');

  closeAll();
  $('#compareTable').innerHTML = `<thead><tr>${colHdr}</tr></thead><tbody>${rows}</tbody>`;
  $('#compareModal').hidden = false;
  $('.compare-table-wrap').scrollLeft = 0;
}

// ===== CHECKOUT (3 steps) =====
let checkoutStep = 1;
let shippingData = {};
// Mua ngay: danh sách riêng, không ghi đè hoặc thêm vào giỏ hiện tại.
let checkoutItems = [];
let directCheckout = false;
const checkoutSubtotal = () => cartSubtotal(checkoutItems);
function openCheckout(selection = null) {
  const direct = Array.isArray(selection);
  loadAdminData();
  const items = (direct ? selection : cart).map(i=>({...i}));
  if (!items.length) return;
  for (const i of items) {
    const p = findProduct(i.id);
    if (!p || !Number.isSafeInteger(i.qty) || i.qty < 1 || i.qty > p.stock) {
      toast(p ? `Chỉ còn ${p.stock} sản phẩm trong kho` : 'Sản phẩm không còn tồn tại'); return;
    }
  }
  closeAll();
  checkoutItems = items;
  directCheckout = direct;
  shippingData = {};
  voucherActive = false;
  $('#voucherInput').value = '';
  $('#voucherMessage').textContent = '';
  $('#voucherMessage').className = '';
  $('#voucherChoices').replaceChildren(...DON8.vouchers().filter(v=>v.enabled).map(v=>{const b=document.createElement('button');b.type='button';b.textContent=v.code+' · '+v.percent+'%';b.onclick=()=>{$('#voucherInput').value=v.code;applyVoucher()};return b}));
  checkoutStep = 1;
  updateCheckoutStep();
  renderCheckoutReview();
  $('#checkoutModal').hidden = false;
}

function updateCheckoutStep() {
  $$('.step-dot').forEach(d => {
    const n = +d.dataset.step;
    d.classList.toggle('active', n === checkoutStep);
    d.classList.toggle('done',   n < checkoutStep);
  });
  $$('.checkout-step').forEach(s => s.hidden = true);
  $('#orderSuccess').hidden = true;
  const el = $(`#step${checkoutStep}`);
  if (el) el.hidden = false;
}

let voucherActive = false;
const discountFor = sub => voucherActive ? DON8.discount(voucherActive,sub) : 0;
function applyVoucher(){
  const code=$('#voucherInput').value.trim().toUpperCase();
  const v=DON8.vouchers().find(v=>v.enabled&&String(v.code).trim().toUpperCase()===code);
  voucherActive=v?String(v.code).trim().toUpperCase():false;
  $('#voucherInput').value=code;
  const msg=$('#voucherMessage');msg.className=v?'voucher-ok':'voucher-error';
  msg.textContent=v?'Đã áp dụng '+code+' · Giảm '+money(discountFor(checkoutSubtotal())):code?'Mã không hợp lệ hoặc đã tắt.':'Hãy nhập hoặc chọn một mã ưu đãi.';
  renderCheckoutReview();renderPaymentSummary();
}
function renderCheckoutReview() {
  const sub  = checkoutSubtotal();
  const ship = shippingFee(sub);
  $('#reviewSubtotal').textContent = money(sub);
  $('#reviewShip').textContent = ship ? money(ship) : 'Miễn phí';
  $('#reviewDiscount').textContent = discountFor(sub) ? '−'+money(discountFor(sub)) : money(0);
  $('#checkoutTotal').textContent = money(sub + ship - discountFor(sub));
  $('#checkoutCartReview').innerHTML = checkoutItems.map(i => {
    const p = findProduct(i.id);
    if (!p) return '';
    return `<div class="checkout-item">
      <img src="${art(p)}" alt="" width="50" height="50">
      <div class="checkout-item-info">
        <div><strong>${esc(p.name)}</strong></div>
        <div style="color:var(--gray);font-size:13px">× ${i.qty}</div>
      </div>
      <strong>${money(p.price * i.qty)}</strong>
    </div>`;
  }).join('');
}

function goToStep(n) {
  checkoutStep = n;
  updateCheckoutStep();
  if (n === 3) renderPaymentSummary();
}

function renderPaymentSummary() {
  const sub  = checkoutSubtotal();
  const ship = shippingFee(sub);
  $('#pay-discount').textContent = money(discountFor(sub));
  $('#pay-subtotal').textContent = money(sub);
  $('#pay-ship').textContent     = ship ? money(ship) : 'Miễn phí';
  $('#pay-total').textContent    = money(sub + ship - discountFor(sub));
}

function validateShipping() {
  const name    = $('#shName').value.trim();
  const phone   = $('#shPhone').value.trim().replace(/\s/g, '');
  const address = $('#shAddress').value.trim();
  const city = $('#shCity').value;
  const ward = $('#shWard').value.trim();
  if (name.length < 2)             return 'Vui lòng nhập họ tên (ít nhất 2 ký tự).';
  if (!/^0[0-9]{9}$/.test(phone)) return 'Số điện thoại không hợp lệ (10 chữ số, bắt đầu bằng 0).';
  if (address.length < 5)          return 'Vui lòng nhập địa chỉ cụ thể.';
  if ($('#shEmail').value && !$('#shEmail').validity.valid) return 'Email không hợp lệ.';
  if (!city) return 'Vui lòng chọn tỉnh/thành phố.';
  if (ward.length < 2) return 'Vui lòng nhập phường/xã/đặc khu.';
  return '';
}

// Lưu thay đổi (vd. tồn kho) cho sản phẩm, dù là sản phẩm mặc định hay do admin thêm
function persistProductPatch(id, patch) {
  const adds = store.get('hw_admin_add', []);
  const idx  = adds.findIndex(p => p.id === id);
  if (idx >= 0) {
    adds[idx] = { ...adds[idx], ...patch };
    store.set('hw_admin_add', adds);
  } else {
    const edits = store.get('hw_admin_edit', {});
    edits[String(id)] = { ...(edits[String(id)] || {}), ...patch };
    store.set('hw_admin_edit', edits);
  }
}

function placeOrder() {
  loadAdminData();
  if (!checkoutItems.length || checkoutStep !== 3 || $('#orderSuccess').hidden === false) return;
  // Kiểm tra lại tồn kho trước khi chốt đơn
  for (const i of checkoutItems) {
    const p = findProduct(i.id);
    if (!p || i.qty > p.stock) {
      toast(`"${p ? p.name : 'Sản phẩm'}" không đủ hàng, vui lòng kiểm tra lại giỏ hàng`);
      return;
    }
  }

  const shippingError=validateShipping();
  if(shippingError){goToStep(2);$('#shError').textContent=shippingError;return;}
  const payment  = $('input[name="payment"]:checked')?.value || 'cod';
  const orderNum = 'DON-' + Date.now().toString(36).toUpperCase();
  const payLabel = payment === 'cod' ? '💵 COD' : payment === 'bank' ? '🏦 Chuyển khoản' : '💜 MoMo';
  const sub  = checkoutSubtotal();
  const ship = shippingFee(sub);

  // Lưu đơn hàng
  const orders = store.get('hw_orders', []);
  orders.push({
    id: orderNum,
    date: new Date().toISOString(),
    items: checkoutItems.map(i => { const p = findProduct(i.id); return { id: i.id, code: p.code, name: p.name, qty: i.qty, price: p.price, cost: p.cost ?? null }; }),
    shipping: { ...shippingData }, customerEmail: user?.email || shippingData.email || "", accountEmail: user?.email || "",
    payment, subtotal: sub, shipFee: ship, discount: discountFor(sub), total: sub + ship - discountFor(sub),
    status: 'new'
  });
  // Lưu đơn và tồn kho cùng nhau, rollback nếu trình duyệt từ chối lưu.
  const purchased = new Map(checkoutItems.map(i=>[i.id,i.qty]));
  const remainingCart = directCheckout ? cart : cart.map(i=>({...i,qty:i.qty-(purchased.get(i.id)||0)})).filter(i=>i.qty>0);
  const keys=['hw_orders','hw_admin_edit','hw_admin_add','hw_cart'];
  const previous=Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]));
  try {
    DON8.set('hw_orders',orders);
    const adds=store.get('hw_admin_add',[]), edits=store.get('hw_admin_edit',{});
    for(const i of checkoutItems){const p=findProduct(i.id),a=adds.find(x=>x.id===i.id);if(a)a.stock=p.stock-i.qty;else edits[i.id]={...edits[i.id],stock:p.stock-i.qty};}
    DON8.set('hw_admin_add',adds);DON8.set('hw_admin_edit',edits);DON8.set('hw_cart',remainingCart);
  } catch(err) {
    for(const k of keys){try{previous[k]===null?localStorage.removeItem(k):localStorage.setItem(k,previous[k])}catch{}}
    toast('Không thể lưu đơn hàng. Hãy kiểm tra bộ nhớ trình duyệt.');return;
  }


  // Hiển thị màn hình thành công (khối riêng, không đụng vào step3)
  $('#orderSuccess').innerHTML = `
    <div class="order-success">
      <div class="success-icon">🎉</div>
      <h3>Đã lưu đơn hàng!</h3>
      <p>Mã đơn hàng: <strong>#${esc(orderNum)}</strong></p>
      <p>Phương thức: ${payLabel}</p>
      <p>Tổng thanh toán: <strong>${money(sub + ship - discountFor(sub))}</strong></p>
      <p>Địa chỉ: ${esc([shippingData.address,shippingData.ward,shippingData.district,shippingData.city].filter(Boolean).join(', '))}</p>
      <p class="note">Đơn được lưu trên thiết bị này, chưa gửi đến cửa hàng.</p>
      <button class="btn-red full" data-close style="margin-top:20px">Đóng &amp; Tiếp tục mua sắm</button>
    </div>`;
  $$('.checkout-step').forEach(el => el.hidden = true);
  $('#orderSuccess').hidden = false;
  $$('.step-dot').forEach(d => { d.classList.remove('active'); d.classList.add('done'); });

  cart = remainingCart;
  checkoutItems = [];
  directCheckout = false;
  loadAdminData();
  renderCart();
  renderProducts(false);
  $('#shippingForm').reset();
  if (!$('#productPage').hidden) {
    const id = Number(location.hash.split('/')[1]);
    const p = findProduct(id);
    if(p){ const stock=$('#productDetail .product-meta .stock'); if(stock){stock.className='stock '+(p.stock?'in':'out');stock.textContent=p.stock?`Còn hàng (${p.stock} cái)`:'Hết hàng';} for(const btn of [$('#detailAdd'),$('#detailBuy')]) if(btn)btn.disabled=!p.stock; }
  }
}

// ===== ORDER HISTORY =====
const PAY_LABEL    = { cod: '💵 COD', bank: '🏦 Chuyển khoản', momo: '💜 MoMo' };
const ORDER_STATUS = { new: 'Đang xử lý', confirmed: 'Đã xác nhận', shipping: 'Đang giao', completed: 'Hoàn thành', cancelled: 'Đã hủy' };

// Reviews are stored with their originating order; the existing backup includes them.
function ownsOrder(o) {
  const email = String(o.accountEmail || o.customerEmail || o.shipping?.email || '').toLowerCase();
  return user ? email === String(user.email || '').toLowerCase() && !!email : !o.accountEmail;
}
function validOrderReview(r) {
  return r && Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5 && typeof r.text === 'string';
}
function orderReviewFor(o, id) {
  return (Array.isArray(o.reviews) ? o.reviews : []).find(r => Number(r.productId) === Number(id) && validOrderReview(r));
}
function mergeOrderReviews(products, orders) {
  const byProduct = new Map();
  for (const o of orders) {
    if (o.status !== 'completed' || !Array.isArray(o.items)) continue;
    for (const id of new Set(o.items.map(i => Number(i.id)))) {
      const r = orderReviewFor(o, id);
      if (r) {
        const list = byProduct.get(id) || [];
        list.push({...r, verified:true}); byProduct.set(id,list);
      }
    }
  }
  return products.map(p => {
    const extra = byProduct.get(Number(p.id)) || [];
    if (!extra.length) return p;
    const base = Array.isArray(p.reviews) ? p.reviews.filter(validOrderReview) : [];
    const count = Math.max(0, Number(p.ratingCount)||0, base.length);
    const avg = Math.min(5,Math.max(0,Number(p.rating)||0));
    const total = count + extra.length;
    return {...p, reviews:[...extra.slice().reverse(), ...base], rating:Math.round((avg*count+extra.reduce((sum,r)=>sum+r.rating,0))/total*10)/10, ratingCount:total};
  });
}
function reviewControls(o, i) {
  if (o.status !== 'completed') return '';
  const r = orderReviewFor(o, i.id);
  if (r) return `<div class="order-review-done"><span>Đã đánh giá · <span class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></span>${findProduct(i.id)?`<button type="button" class="btn-view" data-view="${Number(i.id)}">Xem sản phẩm</button>`:''}</div>`;
  if (!findProduct(i.id)) return '<small>Sản phẩm không còn trong danh mục.</small>';
  return `<div class="order-review-controls">
    <button type="button" class="review-toggle btn-view" aria-expanded="false">★ Đánh giá sản phẩm</button>
    <form class="order-review-form" data-review-order="${esc(o.id)}" data-review-product="${Number(i.id)}" hidden>
      <fieldset><legend>Mức độ hài lòng</legend><div class="review-rating-options">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="rating" value="${n}" required ${n===5?'checked':''}><span>${n} ★</span></label>`).join('')}</div></fieldset>
      <label class="review-comment-label">Nhận xét<textarea name="comment" rows="3" maxlength="500" placeholder="Chia sẻ trải nghiệm về mô hình (không bắt buộc)"></textarea></label>
      <p class="review-error" role="alert"></p>
      <div class="review-actions"><button type="submit" class="btn-red">Gửi đánh giá</button><button type="button" class="btn-view review-cancel">Hủy</button></div>
    </form></div>`;
}
function submitOrderReview(orderId, productId, rating, text) {
  const orders = store.get('hw_orders', []);
  const o = orders.find(x => x.id === orderId);
  if (!o || !ownsOrder(o) || o.status !== 'completed' || !o.items.some(i=>Number(i.id)===productId)) throw Error('Chỉ có thể đánh giá sản phẩm thuộc đơn hàng đã hoàn thành của bạn.');
  if (!findProduct(productId)) throw Error('Sản phẩm không còn trong danh mục.');
  if (orderReviewFor(o, productId)) throw Error('Bạn đã đánh giá sản phẩm này trong đơn hàng.');
  if (!Number.isInteger(rating)||rating<1||rating>5||typeof text!=='string'||text.length>500) throw Error('Chọn từ 1 đến 5 sao và nhập tối đa 500 ký tự.');
  const reviews = Array.isArray(o.reviews) ? o.reviews : [];
  o.reviews = [...reviews, {productId, rating, text:text.trim(), name:String(user?.name||'Khách đã mua hàng').slice(0,80), date:new Date().toLocaleDateString('vi-VN')}];
  // Do not use store.set here: it suppresses quota/storage errors.
  localStorage.setItem('hw_orders', JSON.stringify(orders));
}
function bindOrderReviews() {
  const root = $('#orderItems');
  root.addEventListener('click',e=>{
    const toggle=e.target.closest('.review-toggle');
    const cancel=e.target.closest('.review-cancel');
    if (!toggle&&!cancel) return;
    const controls=e.target.closest('.order-review-controls');
    const form=controls.querySelector('form');
    form.hidden=cancel?true:!form.hidden;
    controls.querySelector('.review-toggle').setAttribute('aria-expanded',String(!form.hidden));
    if(!form.hidden) form.querySelector('input:checked')?.focus();
  });
  root.addEventListener('submit',e=>{
    const form=e.target.closest('.order-review-form');if(!form)return;
    e.preventDefault();
    const data=new FormData(form);
    try { submitOrderReview(form.dataset.reviewOrder,Number(form.dataset.reviewProduct),Number(data.get('rating')),String(data.get('comment')||'')); }
    catch(err){form.querySelector('.review-error').textContent=err.name==='QuotaExceededError'?'Bộ nhớ trình duyệt đã đầy. Chưa lưu đánh giá.':err.message;return;}
    loadAdminData(); renderProducts(false); renderOrdersDrawer();
    // Refresh a product detail already open behind the drawer.
    if(!$('#productPage').hidden){const id=Number(location.hash.split('/')[1]);if(findProduct(id)){renderProductPage(id);$('#ordersOverlay').hidden=false;}}
    toast('Cảm ơn bạn! Đã lưu đánh giá.');
  });
}

function renderOrdersDrawer() {
  const orders = store.get('hw_orders', []).filter(ownsOrder).slice().reverse();
  if (!orders.length) {
    $('#orderItems').innerHTML = '<div class="cart-empty">Bạn chưa có đơn hàng nào.<br>Hãy chọn một mô hình bạn thích! 🎁</div>';
    return;
  }
  $('#orderItems').innerHTML = orders.map(o => {
    const d = new Date(o.date);
    const when = isNaN(d) ? '' : d.toLocaleString('vi-VN');
    const sh = o.shipping || {};
    const addr = [sh.address, sh.ward, sh.district, sh.city].filter(Boolean).join(', ');
    return `<div class="order-card">
      <div class="order-head"><strong>#${esc(o.id)}</strong><span class="order-status">${esc(ORDER_STATUS[o.status] || o.status)}</span></div>
      <div class="order-meta">${esc(when)} · ${PAY_LABEL[o.payment] || ''}</div>
      <ul class="order-items">${o.items.map(i => `<li><span>${esc(i.name)} × ${i.qty}</span><b>${money(i.price * i.qty)}</b></li>`).join('')}</ul>
      <div class="order-foot"><span>${o.shipFee ? 'Phí ship ' + money(o.shipFee) : 'Miễn phí ship'}</span><strong>${money(o.total)}</strong></div>
      ${addr ? `<div class="order-meta">📍 ${esc(addr)}</div>` : ''}
      <div class="order-review-list">${o.status==='completed'?o.items.filter((i,j,a)=>a.findIndex(x=>x.id===i.id)===j).map(i=>`<div class="order-review-product">${o.items.length>1?`<strong>${esc(i.name)}</strong>`:''}${reviewControls(o,i)}</div>`).join(''):''}</div>
      <button class="btn-add order-again" data-reorder="${esc(o.id)}">Mua lại</button>
    </div>`;
  }).join('');
}

function reorder(orderId) {
  const o = store.get('hw_orders', []).find(x => x.id === orderId);
  if (!o) return;
  o.items.forEach(i => { if (findProduct(i.id)) addToCart(i.id, i.qty); });
  closeAll();
  renderCart();
  $('#cartOverlay').hidden = false;
}

// ===== PRODUCT DETAIL PAGE — hash route, compatible with GitHub Pages =====
const catalogueTitle = document.title;
function showCatalogPage(){
  $('#home').hidden=false; $('#productPage').hidden=true;
  document.title=catalogueTitle;
}
function openProduct(id){
  if(!findProduct(id)) return;
  const hash='#product/'+id;
  if(location.hash===hash) renderProductPage(id); else location.hash=hash;
}
function handleProductRoute(){
  const m=location.hash.match(/^#product\/(\d+)$/);
  if(m && findProduct(Number(m[1]))) { renderProductPage(Number(m[1])); return; }
  if(m){history.replaceState(null,'','#products');toast('Không tìm thấy sản phẩm.');}
  const wasDetail=!$('#productPage').hidden;
  showCatalogPage();
  if(wasDetail){const target=location.hash==='#contact'?$('#contact'):location.hash==='#home'?$('#home'):$('#products');requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}
}
function renderProductPage(id) {
  const p = findProduct(id); if (!p) return;
  closeAll();
  $('#home').hidden=true; $('#productPage').hidden=false;
  document.title=p.name+' | D.O.N HOBBY STORE';
  store.set('don_recent', [id, ...store.get('don_recent', []).filter(x=>x!==id)].slice(0,6));
  renderRecent();
  let qty = 1;
  let activeTab = 'desc';

  const tabContent = () => {
    if (activeTab === 'desc') {
      return `<p>${esc(p.desc || 'Chưa có mô tả.')}</p>`;
    } else if (activeTab === 'specs') {
      const entries = Object.entries(p.specs || {});
      if (!entries.length) return '<p style="color:var(--gray)">Chưa có thông số kỹ thuật.</p>';
      return `<dl class="specs-dl">${entries.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
    } else {
      const revs = p.reviews || [];
      if (!revs.length) return '<p>Chưa có đánh giá nào. Bạn có thể đánh giá từ mục Đơn hàng sau khi đơn hoàn thành.</p>';
      return revs.map(r => `
        <div class="review-item">
          <div class="review-head">
            <strong>${esc(r.name)}</strong>${r.verified?'<span class="review-verified">Đã mua hàng</span>':''}
            <span class="star-icons" style="color:var(--yellow)">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
            <span style="color:var(--gray);font-size:12px">${esc(r.date)}</span>
          </div>
          <p style="font-size:14px">${esc(r.text)}</p>
        </div>`).join('');
    }
  };

  const related = _prods.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const relatedHTML = related.length ? `
    <div class="related-section">
      <h4>Sản phẩm cùng danh mục</h4>
      <div class="related-grid">
        ${related.map(r => `
          <button type="button" class="related-card" data-view="${r.id}">
            <img src="${art(r)}" alt="${esc(r.name)}" width="52" height="52">
            <div>
              <div style="font-size:13px;font-weight:500;line-height:1.3">${esc(r.name)}</div>
              <div class="price" style="font-size:15px;margin-top:2px">${money(r.price)}</div>
            </div>
          </button>`).join('')}
      </div>
    </div>` : '';

  const imgs = galleryOf(p);
  const galleryHTML = `<div class="detail-gallery">
      <div class="detail-main" id="detailMain"><img class="detail-img" id="detailMainImg" src="${imgs[0]}" alt="${esc(p.name)}"></div>
      ${imgs.length > 1 ? `<div class="detail-thumbs">${imgs.map((src, i) =>
        `<button type="button" class="detail-thumb${i === 0 ? ' active' : ''}" data-thumb="${i}" aria-label="Ảnh ${i + 1}"><img src="${src}" alt=""></button>`).join('')}</div>` : ''}
    </div>`;

  $('#productDetail').innerHTML = `
    <nav class="product-crumb" aria-label="Đường dẫn sản phẩm"><a href="#home">Trang chủ</a><span aria-hidden="true">›</span><a href="#products" data-go="${esc(p.cat)}">${esc(catName(p.cat))}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(p.name)}</span></nav>
    <div class="product-page-grid">
      ${galleryHTML}
      <div class="detail-body">
        <h1>${esc(p.name)}</h1>
        <p class="code">Mã: ${esc(p.code)} · ${esc(catName(p.cat))}</p>
        <p class="product-meta">Thương hiệu: ${esc(p.brand || 'Đang cập nhật')} <span class="stock ${p.stock ? 'in' : 'out'}">${p.stock ? `Còn hàng (${p.stock} cái)` : 'Hết hàng'}</span></p>
        <div class="product-price-line price">${money(p.price)}${p.old > p.price ? `<s>${money(p.old)}</s>` : ''}</div>
        ${p.rating ? `<div class="stars-row">${starsHTML(p.rating, p.ratingCount)}</div>` : ''}
        <div class="detail-tabs">
          <button class="detail-tab active" data-dtab="desc">Mô tả</button>
          <button class="detail-tab" data-dtab="specs">Thông số</button>
          <button class="detail-tab" data-dtab="reviews">Đánh giá (${(p.reviews || []).length})</button>
        </div>
        <div class="detail-tab-content" id="dtabContent">${tabContent()}</div>
        <div class="product-quantity"><span>Số lượng</span><div class="qty"><button id="qMinus" aria-label="Giảm">−</button><span id="qVal">1</span><button id="qPlus" aria-label="Tăng">+</button></div></div>
        <div class="product-buy-actions">
          <button type="button" class="btn-red" id="detailBuy" ${p.stock ? '' : 'disabled'}>${p.stock ? 'Đặt hàng ngay' : 'Hết hàng'}</button>
          <button type="button" class="btn-view product-add" id="detailAdd" ${p.stock ? '' : 'disabled'}>Thêm vào giỏ hàng</button>
          <button type="button" class="btn-view product-wish${wish.includes(p.id)?' active':''}" data-wish="${p.id}" aria-label="Thêm hoặc bỏ yêu thích">♡ Yêu thích</button>
        </div>
        ${p.preorderEnabled?`<div class="product-preorder"><button class="btn-red" data-preorder="${p.id}">Đặt trước · cọc ${money(p.deposit||0)}</button><p>Dự kiến: ${esc(p.releaseDate||"Chưa xác định")}</p></div>`:""}
        <p class="product-support">Cần tư vấn? <a href="https://www.facebook.com/aloalo22618" target="_blank" rel="noopener">Liên hệ cửa hàng</a></p>
      </div>
    </div>
    ${relatedHTML}`;

  // Tab switching
  $$('.detail-tab', $('#productDetail')).forEach(btn =>
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.dtab;
      $$('.detail-tab', $('#productDetail')).forEach(b => b.classList.toggle('active', b === btn));
      $('#dtabContent').innerHTML = tabContent();
    })
  );

  // Gallery: chọn ảnh thu nhỏ, không bật zoom/toàn màn hình
  const mainImg = $('#detailMainImg');
  $$('.detail-thumb', $('#productDetail')).forEach(btn =>
    btn.addEventListener('click', () => {
      mainImg.src = btn.querySelector('img').getAttribute('src');
      mainImg.dataset.failed = '';
      $$('.detail-thumb', $('#productDetail')).forEach(b => b.classList.toggle('active', b === btn));
    })
  );
  const show = () => $('#qVal').textContent = qty;
  $('#qMinus').onclick = () => { qty = Math.max(1, qty - 1); show(); };
  $('#qPlus').onclick  = () => { qty = Math.min(findProduct(p.id)?.stock || 1, qty + 1); show(); };
  $('#detailAdd').onclick = () => { addToCart(p.id, qty); };
  $('#detailBuy').onclick = () => { openCheckout([{id:p.id,qty}]); };
  window.scrollTo({top:0,behavior:'instant'});
}

// ===== AUTH =====
function renderUser() {
  $('#userBtn').textContent = user ? `${user.name} (Thoát)` : 'Đăng nhập';
  const adminBtn = $('#adminBtn');
  if (adminBtn) adminBtn.hidden = true;
  if(document.querySelector('#memberInfo')) document.querySelector('#memberInfo').textContent=user?`${DON8.member(user.email).tier} · ${DON8.member(user.email).points} điểm`:'';
}

function setAuthMode(mode) {
  authMode = mode;
  $('#authForm').className = mode;
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === mode));
  $('#authSubmit').textContent = mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản';
  $('#authError').textContent  = '';
}

function submitAuth(e) {
  e.preventDefault();
  const name  = $('#fName').value.trim();
  const email = $('#fEmail').value.trim();
  const pass  = $('#fPass').value;
  const pass2 = $('#fPass2').value;
  let err = '';
  if (authMode === 'register' && name.length < 2) err = 'Vui lòng nhập họ tên (ít nhất 2 ký tự).';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err = 'Email không hợp lệ.';
  else if (pass.length < 6)                        err = 'Mật khẩu cần ít nhất 6 ký tự.';
  else if (authMode === 'register' && pass !== pass2) err = 'Mật khẩu xác nhận không khớp.';
  $('#authError').textContent = err;
  if (err) return;
  user = { name: authMode === 'register' ? name : email.split('@')[0], email };
  store.set('hw_user', user);
  const customers=DON8.get('don8_customers',[]); if(!customers.some(c=>c.email.toLowerCase()===email.toLowerCase())){customers.push({...user,joined:new Date().toISOString()});DON8.set('don8_customers',customers);}
  renderUser(); closeAll(); $('#authForm').reset();
  toast(authMode === 'register' ? 'Đăng ký thành công! 🎉' : `Chào mừng, ${user.name}! 👋`);
}

// ===== ADMIN =====
let adminEditId = null;

function openAdmin() {
  const orders = store.get('hw_orders', []);
  $('#adminStats').innerHTML = [['Sản phẩm',_prods.length],['Đơn hàng',orders.length],['Giá trị đơn hàng',money(orders.reduce((a,o)=>a+o.total,0))],['Sắp hết hàng',_prods.filter(p=>p.stock<=3).length]].map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('');
  renderAdminList();
  showAdminTab('list');
  $('#adminModal').hidden = false;
}

function showAdminTab(tab) {
  $$('[data-atab]').forEach(b => b.classList.toggle('active', b.dataset.atab === tab));
  $('#adminList').hidden = tab !== 'list';
  $('#adminAdd').hidden  = tab !== 'add';
  if (tab === 'add' && !adminEditId) resetAdminForm();
}

function resetAdminForm() {
  adminEditId = null;
  $('#adminForm').reset();
  $('#af-submit').textContent  = 'Thêm sản phẩm';
  $('#af-error').textContent   = '';
}

function renderAdminList() {
  if (!_prods.length) {
    $('#adminList').innerHTML = '<p style="padding:16px;color:var(--gray)">Không có sản phẩm.</p>';
    return;
  }
  $('#adminList').innerHTML = `
    <div style="overflow-x:auto">
    <table class="admin-table">
      <thead>
        <tr><th>Mã</th><th>Tên sản phẩm</th><th>Giá</th><th>Danh mục</th><th>Kho</th><th>Thao tác</th></tr>
      </thead>
      <tbody>
        ${_prods.map(p => `
          <tr>
            <td><code>${esc(p.code)}</code></td>
            <td>${esc(p.name)}</td>
            <td>${money(p.price)}</td>
            <td>${esc(catName(p.cat))}</td>
            <td>${p.stock ? `<span style="color:var(--green);font-weight:600">${p.stock}</span>` : `<span style="color:var(--gray)">Hết</span>`}</td>
            <td style="white-space:nowrap">
              <button class="btn-ghost" style="font-size:12px;padding:4px 10px;color:var(--ink);border-color:var(--line)" data-adminedit="${p.id}">✏️ Sửa</button>
              <button class="btn-ghost" style="font-size:12px;padding:4px 10px;color:var(--red);border-color:var(--red)"  data-admindel="${p.id}">🗑️ Xóa</button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>
    </div>`;
}

function editProduct(id) {
  const p = findProduct(id); if (!p) return;
  adminEditId = id;
  $('#af-name').value  = p.name;
  $('#af-code').value  = p.code;
  $('#af-cat').value   = p.cat;
  $('#af-brand').value = p.brand;
  $('#af-price').value = p.price;
  $('#af-old').value   = p.old || '';
  $('#af-stock').value = p.stock;
  $('#af-hue').value   = p.hue || 0;
  $('#af-desc').value  = p.desc || '';
  $('#af-new').checked = !!p.isNew;
  $('#af-images').value = (p.images || []).join('\n');
  $('#af-submit').textContent = 'Cập nhật sản phẩm';
  $('#af-error').textContent  = '';
  showAdminTab('add');
}

function deleteProduct(id) {
  if (!confirm('Xóa sản phẩm này? Không thể hoàn tác!')) return;
  const isDefault = !!PRODUCTS.find(p => p.id === id);
  if (isDefault) {
    const dels = store.get('hw_admin_del', []);
    if (!dels.includes(id)) store.set('hw_admin_del', [...dels, id]);
  } else {
    store.set('hw_admin_add', store.get('hw_admin_add', []).filter(p => p.id !== id));
  }
  // Also remove any edits for this product
  const edits = store.get('hw_admin_edit', {});
  delete edits[String(id)];
  store.set('hw_admin_edit', edits);

  loadAdminData();
  renderAdminList();
  renderCategories();
  renderRecent();
  $('#demoAdmin').onclick = () => { location.href = 'admin.html'; };
  $('#brandSelect').onchange = e => { filter.brand=e.target.value; renderProducts(); };
  $$('[data-quick]').forEach(b=>b.onclick=()=>{resetFilters(); filter.sort=b.dataset.quick; $('#sortSelect').value=filter.sort; renderProducts(); $('#products').scrollIntoView({behavior:'smooth'});});
  $('#voucherApply').onclick = applyVoucher;
  renderProducts();
  toast('Đã xóa sản phẩm');
}

function submitAdminForm(e) {
  e.preventDefault();
  const name  = $('#af-name').value.trim();
  const code  = $('#af-code').value.trim();
  const price = parseInt($('#af-price').value);
  const stock = parseInt($('#af-stock').value);
  if (!name)            { $('#af-error').textContent = 'Vui lòng nhập tên sản phẩm'; return; }
  if (!code)            { $('#af-error').textContent = 'Vui lòng nhập mã sản phẩm';  return; }
  if (!price || price < 0) { $('#af-error').textContent = 'Giá không hợp lệ';        return; }
  const images = $('#af-images').value.split('\n').map(x => x.trim()).filter(Boolean);
  if (images.some(u => !/^(https?:\/\/|assets\/|\.{1,2}\/|\/)/i.test(u))) {
    $('#af-error').textContent = 'Đường dẫn ảnh phải bắt đầu bằng assets/, http:// hoặc https://'; return;
  }

  const data = {
    name, code, price,
    cat   : $('#af-cat').value,
    brand : $('#af-brand').value.trim() || 'Unknown',
    old   : parseInt($('#af-old').value) || null,
    stock : isNaN(stock) ? 0 : stock,
    hue   : parseInt($('#af-hue').value) || 0,
    desc  : $('#af-desc').value.trim(),
    isNew : $('#af-new').checked,
    images
  };

  if (adminEditId) {
    const isDefault = !!PRODUCTS.find(p => p.id === adminEditId);
    if (isDefault) {
      const edits = store.get('hw_admin_edit', {});
      edits[String(adminEditId)] = { ...(edits[String(adminEditId)] || {}), ...data };  // giữ specs/rating/reviews gốc
      store.set('hw_admin_edit', edits);
    } else {
      const adds = store.get('hw_admin_add', []);
      const idx  = adds.findIndex(p => p.id === adminEditId);
      if (idx >= 0) { adds[idx] = { ...adds[idx], ...data }; store.set('hw_admin_add', adds); }
    }
    toast('Cập nhật sản phẩm thành công! ✅');
  } else {
    // ID mới luôn lớn hơn mọi ID đã từng tồn tại (kể cả sản phẩm đã xóa)
    const newId  = Math.max(0, ...PRODUCTS.map(p => p.id), ...store.get('hw_admin_add', []).map(p => p.id)) + 1;
    const newProd = { ...data, id: newId, specs: {}, rating: 0, ratingCount: 0, reviews: [] };
    store.set('hw_admin_add', [...store.get('hw_admin_add', []), newProd]);
    toast('Thêm sản phẩm thành công! 🎉');
  }

  loadAdminData();
  renderAdminList();
  renderCategories();
  renderProducts();
  adminEditId = null;
  showAdminTab('list');
}

// ===== OVERLAY =====
function closeAll() { $$('.overlay').forEach(o => o.hidden = true); checkoutItems = []; directCheckout = false; }

// ===== SWIPE TO CLOSE DRAWERS =====
let _touchX = 0;
document.addEventListener('touchstart', e => { _touchX = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - _touchX;
  if (dx > 70) {
    if (!$('#cartOverlay').hidden || !$('#wishOverlay').hidden) closeAll();
  }
}, { passive: true });

// ===== INIT =====
function renderRecent() {
  const items = store.get('don_recent', []).map(findProduct).filter(Boolean);
  $('#recentSection').hidden = !items.length;
  $('#recentGrid').innerHTML = items.map(p=>`<button class="recent-item" data-view="${p.id}"><img src="${art(p)}" alt=""><span>${esc(p.name)}<strong>${money(p.price)}</strong></span></button>`).join('');
}
async function init() {
  try { await DON8.migrate(); } catch(e) { console.warn(e); toast("Không thể mở kho ảnh cục bộ."); }
  loadAdminData();
  $('#demoAdmin').onclick = () => { location.href = 'admin.html'; };
  applyTheme();
  renderCategories();
  renderSkeleton();
  setTimeout(() => renderProducts(), 450);
  renderCart();
  renderWishCount();
  renderCompareBar();
  renderUser();
  setAuthMode('login');
  initV8Store();
  window.addEventListener('hashchange',handleProductRoute);
  window.addEventListener('popstate',()=>{if(!location.hash.startsWith('#product/')&&!$('#productPage').hidden)handleProductRoute()});
  handleProductRoute();

  // — Theme toggle —
  $('#themeBtn').addEventListener('click', toggleTheme);

  // — Search —
  const searchInput = $('#searchInput');
  const searchForm = $('#headerSearch');
  const productsSection = $('#products');
  let searchTimer;
  // While editing in the sticky header, do not let a shorter result list
  // shrink the page beneath the current viewport and force an upward jump.
  function renderSearchResults() {
    if (document.activeElement === searchInput && !$('#home').hidden &&
        productsSection.getBoundingClientRect().top < innerHeight) {
      productsSection.style.minHeight = `${productsSection.offsetHeight}px`;
    }
    renderProducts();
  }
  function releaseSearchLayout() {
    productsSection.style.removeProperty('min-height');
  }
  searchInput.addEventListener('input', e => {
    filter.q = e.target.value;
    clearTimeout(searchTimer);
    if (!e.isComposing) searchTimer = setTimeout(renderSearchResults, 200);
  });
  searchInput.addEventListener('compositionend', () => {
    filter.q = searchInput.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderSearchResults, 200);
  });
  searchForm.addEventListener('focusout', e => {
    if (!searchForm.contains(e.relatedTarget)) releaseSearchLayout();
  });
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    clearTimeout(searchTimer);
    filter.q = searchInput.value;
    releaseSearchLayout();
    if (!$('#productPage').hidden) {
      history.pushState(null, '', '#products');
      showCatalogPage();
    }
    renderProducts();
    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // — Filters —
  $('#catSelect').addEventListener('change',   e => setCategory(e.target.value, false));
  $('#priceSelect').addEventListener('change', e => { filter.price = e.target.value; renderProducts(); });
  $('#sortSelect').addEventListener('change',  e => { filter.sort  = e.target.value; renderProducts(); });
  $('#stockSelect').addEventListener('change', e => { filter.stock = e.target.value; renderProducts(); });
  $('#resetBtn').addEventListener('click', resetFilters);
  $('#emptyReset').addEventListener('click', resetFilters);

  // — Navigation —
  $('#nav').addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    if (a.dataset.cat) { e.preventDefault(); setCategory(a.dataset.cat); }
    $('#nav').classList.remove('open');
  });
  $('.hero .btn-red')?.addEventListener('click', e => { e.preventDefault(); setCategory('all'); });
  $('#burger').addEventListener('click', () => $('#nav').classList.toggle('open'));

  // — Cart —
  $('#cartBtn').addEventListener('click', () => { renderCart(); $('#cartOverlay').hidden = false; });
  $('#checkoutBtn').addEventListener('click', () => openCheckout());
  $('#voucherInput').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();applyVoucher()}});
  $('#voucherInput').addEventListener('input',()=>{if(voucherActive&&$('#voucherInput').value.trim().toUpperCase()!==voucherActive){voucherActive=false;$('#voucherMessage').textContent='';renderCheckoutReview();renderPaymentSummary()}});

  // — Orders —
  bindOrderReviews();
  $('#ordersBtn').addEventListener('click', () => { renderOrdersDrawer(); $('#ordersOverlay').hidden = false; });

  // — Ảnh lỗi/không tồn tại -> quay về ảnh minh họa —
  // Xử lý ảnh lỗi tập trung ở photo-fallback.js.

  // — Wishlist —
  $('#wishBtn').addEventListener('click', () => { renderWishDrawer(); $('#wishOverlay').hidden = false; });

  // — Compare —
  $('#doCompareBtn').addEventListener('click', openCompareModal);
  $('#clearCompareBtn').addEventListener('click', () => { compare = []; saveCompare(); });

  // — Checkout steps —
  $('#toStep2').addEventListener('click', () => goToStep(2));
  $('#backToStep1').addEventListener('click', () => goToStep(1));
  $('#shippingForm').addEventListener('submit', e => {
    e.preventDefault();
    const err = validateShipping();
    $('#shError').textContent = err;
    if (!err) {
      shippingData = {
        name:     $('#shName').value.trim(),
        phone:    $('#shPhone').value.trim(),
        address:  $('#shAddress').value.trim(),
        district: $('#shDistrict').value.trim(),
        city: $('#shCity').value,
        email: $('#shEmail').value.trim(),
        ward: $('#shWard').value.trim(),
        note:     $('#shNote').value.trim()
      };
      goToStep(3);
    }
  });
  $('#backToStep2').addEventListener('click', () => goToStep(2));
  $('#placeOrderBtn').addEventListener('click', placeOrder);

  // — Auth —
  $('#userBtn').addEventListener('click', () => {
    if (user) {
      user = null;
      store.set('hw_user', null);
      renderUser();
      toast('Đã đăng xuất');
    } else {
      $('#authModal').hidden = false;
    }
  });
  $$('.tab').forEach(t => t.addEventListener('click', () => t.dataset.tab && setAuthMode(t.dataset.tab)));
  $('#authForm').addEventListener('submit', submitAuth);

  // — Admin —
  $('#adminBtn')?.addEventListener('click', () => { location.href='admin.html'; });
  $$('[data-atab]').forEach(b => b.addEventListener('click', () => showAdminTab(b.dataset.atab)));
  $('#adminForm').addEventListener('submit', e=>{e.preventDefault();location.href='admin.html';});
  $('#adminCancel').addEventListener('click', () => { resetAdminForm(); showAdminTab('list'); });

  // — Compare checkbox (change event) —
  document.addEventListener('change', e => {
    if (e.target.dataset.comp) toggleCompare(+e.target.dataset.comp);
  });

  // — Global click delegation —
  document.addEventListener('click', e => {
    const t   = e.target;
    const get = attr => { const el = t.closest(`[${attr}]`); return el ? el.getAttribute(attr) : null; };

    if      (get('data-go'))        {e.preventDefault();setCategory(get('data-go'));}
    else if (get('data-page') !== null && !e.target.disabled && !e.target.closest('.compare-modal')) {
      const p = +get('data-page');
      const totalPages = Math.ceil(getFiltered().length / PAGE_SIZE);
      if (p >= 1 && p <= totalPages) {
        page = p;
        renderProducts(false);
        $('#products').scrollIntoView({ behavior: 'smooth' });
      }
    }
    else if (get('data-reorder'))   reorder(get('data-reorder'));
    else if (get('data-add'))       addToCart(+get('data-add'));
    else if (get('data-view'))      openProduct(+get('data-view'));
    else if (get('data-inc'))       changeQty(+get('data-inc'),  1);
    else if (get('data-dec'))       changeQty(+get('data-dec'), -1);
    else if (get('data-rm'))        removeFromCart(+get('data-rm'));
    else if (get('data-wish'))      toggleWish(+get('data-wish'));
    else if (get('data-unwish'))  { wish = wish.filter(x => x !== +get('data-unwish')); saveWish(); renderWishDrawer(); }
    else if (get('data-uncomp'))  { compare = compare.filter(x => x !== +get('data-uncomp')); saveCompare(); }
    else if (get('data-policy'))  { e.preventDefault(); toast(get('data-policy')); }
    else if (get('data-adminedit'))  location.href='admin.html';
    else if (get('data-admindel'))   location.href='admin.html';
    else if (t.closest('[data-close]') || t.classList.contains('overlay')) closeAll();
  });

  // — ESC to close —
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
}

document.addEventListener('DOMContentLoaded', init);
