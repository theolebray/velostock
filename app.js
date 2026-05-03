// VéloStock – App Logic

let products = [...PRODUCTS_DATA];
let nextId = Math.max(...products.map(p => p.id), 0) + 1;

// ── Filters state ──────────────────────────────────────────────────────────
function getFilters() {
  return {
    cat: document.getElementById('filterCat').value,
    sub: document.getElementById('filterSub').value,
    size: document.getElementById('filterSize').value,
    search: document.getElementById('searchInput').value.trim().toLowerCase()
  };
}

function applyFilters() {
  const { cat, sub, size, search } = getFilters();
  const clearBtn = document.getElementById('clearSearch');
  clearBtn.style.display = search ? 'flex' : 'none';

  let filtered = products.filter(p => {
    if (cat && p.categorie !== cat) return false;
    if (sub && p.sous_categorie !== sub) return false;
    if (size && p.taille !== size) return false;
    if (search) {
      const hay = `${p.nom} ${p.marque} ${p.magasin} ${p.sous_categorie} ${p.categorie}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  renderProducts(filtered);

  const info = document.getElementById('resultsInfo');
  if (cat || sub || size || search) {
    info.textContent = `${filtered.length} produit${filtered.length !== 1 ? 's' : ''} trouvé${filtered.length !== 1 ? 's' : ''}`;
    info.style.display = 'block';
  } else {
    info.style.display = 'none';
  }
}

function onCatChange() {
  populateSubFilter();
  populateSizeFilter();
  applyFilters();
}

function resetFilters() {
  document.getElementById('filterCat').value = '';
  document.getElementById('filterSub').value = '';
  document.getElementById('filterSize').value = '';
  document.getElementById('searchInput').value = '';
  populateSubFilter();
  populateSizeFilter();
  applyFilters();
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  applyFilters();
}

function resetApp() {
  resetFilters();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Populate selects ───────────────────────────────────────────────────────
function populateCatFilter() {
  const cats = [...new Set(products.map(p => p.categorie))].sort();
  const sel = document.getElementById('filterCat');
  sel.innerHTML = '<option value="">Toutes les catégories</option>';
  cats.forEach(c => sel.innerHTML += `<option value="${c}">${c}</option>`);
}

function populateSubFilter() {
  const cat = document.getElementById('filterCat').value;
  const subs = [...new Set(
    products
      .filter(p => !cat || p.categorie === cat)
      .map(p => p.sous_categorie)
  )].sort();
  const sel = document.getElementById('filterSub');
  sel.innerHTML = '<option value="">Toutes</option>';
  subs.forEach(s => sel.innerHTML += `<option value="${s}">${s}</option>`);
}

function populateSizeFilter() {
  const cat = document.getElementById('filterCat').value;
  const sizes = [...new Set(
    products
      .filter(p => (!cat || p.categorie === cat) && p.taille)
      .map(p => p.taille)
  )].sort((a, b) => parseFloat(a) - parseFloat(b));
  const sel = document.getElementById('filterSize');
  sel.innerHTML = '<option value="">Toutes</option>';
  sizes.forEach(s => sel.innerHTML += `<option value="${s}">${s}"</option>`);
}

function populateDataLists() {
  const cats = [...new Set(products.map(p => p.categorie))];
  const subs = [...new Set(products.map(p => p.sous_categorie))];
  const mags = [...new Set(products.map(p => p.magasin))];
  document.getElementById('list_cat').innerHTML = cats.map(c => `<option value="${c}">`).join('');
  document.getElementById('list_sub').innerHTML = subs.map(s => `<option value="${s}">`).join('');
  document.getElementById('list_mag').innerHTML = mags.map(m => `<option value="${m}">`).join('');
}

// ── Render ─────────────────────────────────────────────────────────────────
const STORE_COLORS = {
  'Decathlon':    '#0082c3',
  'Alltricks':    '#e03a0e',
  'Probikeshop':  '#1a9c4e',
  'Culture Vélo': '#7a3ff5',
  'Intersport':   '#f5a623',
  'Bike24':       '#0ea5e9',
};

function storeColor(mag) {
  return STORE_COLORS[mag] || '#555e6e';
}

function initials(name) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  const empty = document.getElementById('emptyState');

  if (list.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  grid.innerHTML = list.map((p, i) => `
    <article class="card" style="animation-delay:${Math.min(i * 40, 400)}ms" onclick="openProduct(${p.id})">
      <div class="card-image">
        ${p.image
          ? `<img src="${p.image}" alt="${p.nom}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><div class="card-placeholder" style="display:none">${initials(p.marque || p.nom)}</div>`
          : `<div class="card-placeholder">${initials(p.marque || p.nom)}</div>`
        }
        <div class="card-cat-badge">${p.sous_categorie}</div>
      </div>
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-name">${p.nom}</h3>
          ${p.taille ? `<span class="card-size">${p.taille}"</span>` : ''}
        </div>
        <div class="card-meta">
          <span class="card-brand">${p.marque || '—'}</span>
          <span class="card-store" style="background:${storeColor(p.magasin)}22;color:${storeColor(p.magasin)};border-color:${storeColor(p.magasin)}44">${p.magasin}</span>
        </div>
        <div class="card-footer">
          ${p.prix ? `<span class="card-price">${Number(p.prix).toFixed(2)} €</span>` : '<span class="card-price-none">Prix N/A</span>'}
          <a href="${p.lien}" target="_blank" rel="noopener" class="btn-order" onclick="event.stopPropagation()">
            Commander
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
          </a>
        </div>
      </div>
    </article>
  `).join('');
}

function openProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  window.open(p.lien, '_blank', 'noopener');
}

// ── Add product modal ──────────────────────────────────────────────────────
function openAddModal() {
  populateDataLists();
  document.getElementById('addModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAddModal() {
  document.getElementById('addModal').classList.remove('open');
  document.body.style.overflow = '';
  clearForm();
}

function closeModalOutside(e) {
  if (e.target.id === 'addModal') closeAddModal();
}

function clearForm() {
  ['f_nom','f_cat','f_sub','f_marque','f_taille','f_magasin','f_prix','f_lien','f_image']
    .forEach(id => document.getElementById(id).value = '');
}

function saveProduct() {
  const nom     = document.getElementById('f_nom').value.trim();
  const cat     = document.getElementById('f_cat').value.trim();
  const sub     = document.getElementById('f_sub').value.trim();
  const marque  = document.getElementById('f_marque').value.trim();
  const taille  = document.getElementById('f_taille').value.trim();
  const magasin = document.getElementById('f_magasin').value.trim();
  const prix    = parseFloat(document.getElementById('f_prix').value) || null;
  const lien    = document.getElementById('f_lien').value.trim();
  const image   = document.getElementById('f_image').value.trim();

  if (!nom || !cat || !sub || !magasin || !lien) {
    showToast('⚠️ Veuillez remplir les champs obligatoires.');
    return;
  }

  const newP = { id: nextId++, nom, categorie: cat, sous_categorie: sub, taille, marque, magasin, prix, lien, image };
  products.push(newP);
  saveToStorage();

  populateCatFilter();
  populateSubFilter();
  populateSizeFilter();
  applyFilters();
  closeAddModal();
  showToast('✅ Produit ajouté avec succès !');
}

// ── Local storage ──────────────────────────────────────────────────────────
const STORAGE_KEY = 'velostock_products';

function saveToStorage() {
  const added = products.filter(p => p.id >= 1000);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(added)); } catch(e) {}
}

function loadFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (saved.length) {
      products = [...PRODUCTS_DATA, ...saved];
      nextId = Math.max(...products.map(p => p.id), 999) + 1;
    }
  } catch(e) {}
}

// ── Toast ──────────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ── Service Worker ─────────────────────────────────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

// ── Init ───────────────────────────────────────────────────────────────────
loadFromStorage();
populateCatFilter();
populateSubFilter();
populateSizeFilter();
renderProducts(products);
