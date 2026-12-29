// MAMI recipe data and page interactions. Add menu objects to the recipes array.

// Tools map onto the matching illustrations in dapur.png. Art geometry is scene-relative.
const tools = [
  { id: 'wajan', name: 'Wajan', file: './aset/wajan.png', spot: [1, 9, 11, 26] },
  { id: 'teflon', name: 'Teflon', file: './aset/teflon.png', spot: [15, 10, 9, 28] },
  { id: 'microwave', name: 'Microwave', file: './aset/microwave.png', spot: [2, 39, 18, 18] },
  { id: 'panci', name: 'Panci', file: './aset/panci.png', spot: [27, 46, 15, 12] },
  { id: 'blender', name: 'Blender', file: './aset/blender.png', spot: [47, 33, 13, 25] },
  { id: 'airfryer', name: 'Air fryer', file: './aset/airfryer.png', spot: [60, 35, 15, 23] },
  { id: 'oven', name: 'Oven', file: './aset/oven.png', spot: [29, 60, 28, 40] },
  { id: 'kulkas', name: 'Kulkas', file: './aset/kulkas.png', spot: [75, 26, 25, 74] }
];

// Pantry ingredients used by the filter and shown on the ingredient selection page.
const pantry = [
  { id: 'telur', name: 'Telur', group: 'Protein' },
  { id: 'ayam', name: 'Ayam', group: 'Protein' },
  { id: 'daging', name: 'Daging sapi', group: 'Protein' },
  { id: 'ikan', name: 'Ikan', group: 'Protein' },
  { id: 'tempe', name: 'Tempe', group: 'Protein' },
  { id: 'tahu', name: 'Tahu', group: 'Protein' },
  { id: 'bawang-merah', name: 'Bawang merah', group: 'Sayur dan bumbu' },
  { id: 'bawang-putih', name: 'Bawang putih', group: 'Sayur dan bumbu' },
  { id: 'cabai', name: 'Cabai', group: 'Sayur dan bumbu' },
  { id: 'tomat', name: 'Tomat', group: 'Sayur dan bumbu' },
  { id: 'bayam', name: 'Bayam', group: 'Sayur dan bumbu' },
  { id: 'jagung', name: 'Jagung manis', group: 'Sayur dan bumbu' },
  { id: 'daun-bawang', name: 'Daun bawang', group: 'Sayur dan bumbu' },
  { id: 'kentang', name: 'Kentang', group: 'Sayur dan bumbu' },
  { id: 'wortel', name: 'Wortel', group: 'Sayur dan bumbu' },
  { id: 'nasi', name: 'Nasi putih', group: 'Bahan lainnya' },
  { id: 'roti', name: 'Roti tawar', group: 'Bahan lainnya' },
  { id: 'pisang', name: 'Pisang', group: 'Bahan lainnya' },
  { id: 'pasta', name: 'Pasta', group: 'Bahan lainnya' },
  { id: 'tepung', name: 'Tepung terigu', group: 'Bahan lainnya' },
  { id: 'susu', name: 'Susu', group: 'Bahan lainnya' },
  { id: 'keju', name: 'Keju', group: 'Bahan lainnya' },
  { id: 'kecap', name: 'Kecap manis', group: 'Bahan lainnya' },
  { id: 'minyak', name: 'Minyak', group: 'Bahan lainnya' },
  { id: 'mentega', name: 'Mentega', group: 'Bahan lainnya' },
  { id: 'gula', name: 'Gula', group: 'Bahan lainnya' },
  { id: 'agar', name: 'Agar-agar bubuk', group: 'Bahan lainnya' },
  { id: 'es', name: 'Es batu', group: 'Bahan lainnya' }
];

// Recipe entry guide: add an object with a unique id, title, origin, type, meals,
// minutes, tools, ingredients, and steps. Use IDs from tools and pantry above.
const recipes = [
  { id: 'nasi-goreng', title: 'Nasi Goreng Rumahan', origin: 'Nusantara', type: 'berat', meals: ['sarapan', 'siang', 'malam'], minutes: 20, tools: ['wajan'], ingredients: ['nasi', 'telur', 'bawang-putih', 'kecap', 'minyak'], steps: ['Cincang bawang putih, lalu tumis dengan sedikit minyak sampai harum.', 'Masukkan telur dan orak-arik hingga matang.', 'Tambahkan nasi dan kecap manis. Aduk rata di api sedang.', 'Bumbui garam dan merica, lalu sajikan hangat.'] },
  { id: 'telur-kecap', title: 'Telur Ceplok Kecap', origin: 'Nusantara', type: 'berat', meals: ['sarapan', 'siang', 'malam'], minutes: 15, tools: ['wajan'], ingredients: ['telur', 'bawang-merah', 'kecap', 'minyak'], steps: ['Iris bawang merah tipis-tipis.', 'Goreng telur sesuai tingkat kematangan yang disukai.', 'Tumis bawang merah, beri kecap dan sedikit air.', 'Bumbui garam dan merica, lalu sajikan.'] },
  { id: 'sayur-bening', title: 'Sayur Bening Bayam', origin: 'Nusantara', type: 'berat', meals: ['siang', 'malam'], minutes: 20, tools: ['panci'], ingredients: ['bayam', 'jagung', 'bawang-merah'], steps: ['Didihkan air di panci.', 'Masukkan jagung dan bawang merah, masak hingga jagung empuk.', 'Tambahkan bayam dan garam. Masak sampai bayam layu.', 'Koreksi rasa dengan merica, lalu hidangkan.'] },
  { id: 'tumis-ayam', title: 'Tumis Ayam Cabai', origin: 'Nusantara', type: 'berat', meals: ['siang', 'malam'], minutes: 30, tools: ['wajan'], ingredients: ['ayam', 'cabai', 'bawang-merah', 'bawang-putih', 'minyak'], steps: ['Potong ayam kecil-kecil dan iris bumbu.', 'Tumis bawang merah dan bawang putih sampai harum.', 'Masukkan ayam dan masak sampai matang.', 'Tambahkan cabai, garam, dan merica. Aduk rata.'] },
  { id: 'tempe-goreng', title: 'Tempe Goreng Bawang', origin: 'Nusantara', type: 'berat', meals: ['sarapan', 'siang', 'malam'], minutes: 20, tools: ['wajan'], ingredients: ['tempe', 'bawang-putih', 'minyak'], steps: ['Iris tempe sesuai selera.', 'Haluskan bawang putih bersama garam dan sedikit air.', 'Balurkan bumbu pada tempe.', 'Goreng hingga kedua sisi keemasan.'] },
  { id: 'pasta', title: 'Pasta Bawang dan Cabai', origin: 'Mancanegara', type: 'berat', meals: ['siang', 'malam'], minutes: 25, tools: ['panci', 'wajan'], ingredients: ['pasta', 'bawang-putih', 'cabai', 'minyak'], steps: ['Rebus pasta sampai matang dan sisihkan sedikit air rebusan.', 'Tumis bawang putih dan cabai dengan minyak.', 'Masukkan pasta dan sedikit air rebusan. Aduk rata.', 'Bumbui garam dan merica, lalu sajikan.'] },
  { id: 'sandwich', title: 'Roti Telur Keju', origin: 'Mancanegara', type: 'berat', meals: ['sarapan'], minutes: 15, tools: ['teflon'], ingredients: ['roti', 'telur', 'keju', 'mentega'], steps: ['Goreng telur di teflon dan bumbui sedikit garam.', 'Olesi roti dengan mentega.', 'Isi roti dengan telur dan keju.', 'Panggang di teflon sampai keemasan.'] },
  { id: 'pisang-oven', title: 'Pisang Panggang Keju', origin: 'Nusantara', type: 'camilan', meals: [], minutes: 20, tools: ['oven'], ingredients: ['pisang', 'keju', 'mentega'], steps: ['Panaskan oven ke suhu 180 C.', 'Belah pisang memanjang dan oles tipis dengan mentega.', 'Panggang 10 sampai 12 menit sampai lembut.', 'Taburi keju parut dan panggang 2 menit lagi.'] },
  { id: 'roti-panggang', title: 'Roti Panggang Mentega', origin: 'Mancanegara', type: 'camilan', meals: [], minutes: 10, tools: ['teflon'], ingredients: ['roti', 'mentega'], steps: ['Olesi kedua sisi roti dengan mentega.', 'Panggang di teflon dengan api kecil sampai keemasan.', 'Sajikan hangat.'] },
  { id: 'kentang-airfryer', title: 'Kentang Air Fryer', origin: 'Mancanegara', type: 'camilan', meals: [], minutes: 25, tools: ['airfryer'], ingredients: ['kentang', 'minyak'], steps: ['Potong kentang berbentuk stik atau wedges.', 'Aduk kentang dengan sedikit minyak, garam, dan merica.', 'Masak di air fryer 180 C selama 18 sampai 22 menit.', 'Goyangkan keranjang di tengah waktu memasak.'] },
  { id: 'pancake', title: 'Pancake Pisang', origin: 'Mancanegara', type: 'camilan', meals: [], minutes: 20, tools: ['blender', 'teflon'], ingredients: ['pisang', 'telur', 'tepung', 'susu', 'mentega'], steps: ['Blender pisang, telur, tepung, dan susu sampai halus.', 'Panaskan teflon dengan sedikit mentega.', 'Tuang adonan kecil-kecil dan masak sampai matang.', 'Sajikan hangat.'] },
  { id: 'jagung-rebus', title: 'Jagung Rebus', origin: 'Nusantara', type: 'camilan', meals: [], minutes: 25, tools: ['panci'], ingredients: ['jagung'], steps: ['Bersihkan jagung dan potong sesuai selera.', 'Didihkan air di panci.', 'Rebus jagung sampai empuk.', 'Tiriskan dan sajikan hangat.'] },
  { id: 'smoothie', title: 'Smoothie Pisang Susu', origin: 'Mancanegara', type: 'camilan', meals: [], minutes: 5, tools: ['blender'], ingredients: ['pisang', 'susu', 'es'], steps: ['Kupas dan potong pisang.', 'Masukkan pisang, susu, dan es batu ke blender.', 'Blender sampai lembut.', 'Tuang ke gelas dan nikmati segera.'] },
  { id: 'telur-microwave', title: 'Telur Orak-arik Microwave', origin: 'Mancanegara', type: 'camilan', meals: [], minutes: 5, tools: ['microwave'], ingredients: ['telur', 'susu'], steps: ['Kocok telur bersama sedikit susu, garam, dan merica di wadah tahan microwave.', 'Panaskan 30 detik, aduk, lalu panaskan kembali sampai matang.', 'Pastikan telur matang dan tidak cair.', 'Sajikan hangat.'] },
  { id: 'puding', title: 'Puding Susu Dingin', origin: 'Mancanegara', type: 'camilan', meals: [], minutes: 15, tools: ['panci', 'kulkas'], ingredients: ['susu', 'agar', 'gula'], steps: ['Campur susu, agar-agar, dan gula di panci.', 'Masak sambil diaduk sampai mendidih.', 'Tuang ke cetakan dan dinginkan sebentar.', 'Simpan di kulkas sampai set.'] }
];

const storageKeys = { tools: 'mamiTools', ingredients: 'mamiIngredients', saved: 'mamiSaved' };
const state = {
  tools: new Set(readStorage(storageKeys.tools)),
  ingredients: new Set(readStorage(storageKeys.ingredients)),
  saved: readStorage(storageKeys.saved),
  kind: '',
  meal: 'sarapan'
};

// Read a saved list and recover safely if browser storage is unavailable or invalid.
function readStorage(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

// Persist equipment, ingredients, and saved recipe IDs on this device.
function saveStorage() {
  localStorage.setItem(storageKeys.tools, JSON.stringify([...state.tools]));
  localStorage.setItem(storageKeys.ingredients, JSON.stringify([...state.ingredients]));
  localStorage.setItem(storageKeys.saved, JSON.stringify(state.saved));
  document.querySelectorAll('[data-saved-count]').forEach(node => node.textContent = state.saved.length);
}

// Build the clickable appliance hotspots and the transparent matching image overlays.
function renderTools() {
  const art = document.querySelector('#scene-art');
  const spots = document.querySelector('#scene-hotspots');
  if (!art || !spots) return;
  art.innerHTML = tools.map(tool => {
    const [left, top, width, height] = tool.spot;
    return `<img class="scene-tool-art ${state.tools.has(tool.id) ? 'active' : ''}" src="${tool.file}" alt="" data-art="${tool.id}" style="left:${left}%;top:${top}%;width:${width}%;height:${height}%">`;
  }).join('');
  spots.innerHTML = tools.map(tool => {
    const [left, top, width, height] = tool.spot;
    const chosen = state.tools.has(tool.id);
    return `<button class="tool-hotspot ${chosen ? 'selected' : ''} hotspot-${tool.id}" data-tool="${tool.id}" aria-pressed="${chosen}" style="left:${left}%;top:${top}%;width:${width}%;height:${height}%"><span class="tool-label">${tool.name}</span></button>`;
  }).join('');
  spots.querySelectorAll('[data-tool]').forEach(button => button.addEventListener('click', () => toggleTool(button.dataset.tool)));
  document.querySelector('#tool-count').textContent = `${state.tools.size} dipilih`;
  document.querySelector('#continue-to-ingredients').disabled = state.tools.size === 0;
}

// Toggle one appliance and refresh its selected overlay and count.
function toggleTool(id) {
  state.tools.has(id) ? state.tools.delete(id) : state.tools.add(id);
  saveStorage();
  renderTools();
}

// Render ingredient choices grouped by pantry category.
function renderIngredients() {
  const groups = [...new Set(pantry.map(item => item.group))];
  document.querySelector('#ingredient-groups').innerHTML = groups.map(group => {
    const items = pantry.filter(item => item.group === group);
    return `<section class="ingredient-group"><h3>${group}</h3><div class="ingredient-list">${items.map(item => `<button class="ingredient-button ${state.ingredients.has(item.id) ? 'selected' : ''}" data-ingredient="${item.id}" aria-pressed="${state.ingredients.has(item.id)}">${item.name}</button>`).join('')}</div></section>`;
  }).join('');
  document.querySelectorAll('[data-ingredient]').forEach(button => button.addEventListener('click', () => toggleIngredient(button.dataset.ingredient)));
  document.querySelector('#ingredient-count').textContent = `${state.ingredients.size} dipilih`;
  document.querySelector('#show-menu').disabled = state.ingredients.size === 0;
}

// Toggle one available ingredient and update the selection state.
function toggleIngredient(id) {
  state.ingredients.has(id) ? state.ingredients.delete(id) : state.ingredients.add(id);
  saveStorage();
  renderIngredients();
}

// Show one step panel and keep the progress indicator in sync.
function showPanel(panelId, stepNumber) {
  document.querySelectorAll('#picker-page > .panel').forEach(panel => panel.classList.add('hidden'));
  document.querySelector(`#${panelId}`).classList.remove('hidden');
  document.querySelectorAll('.steps span').forEach((step, index) => step.classList.toggle('current', index === stepNumber - 1));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Return recipes requiring only selected equipment and every listed ingredient.
function findRecipes() {
  return recipes.filter(recipe => recipe.tools.every(id => state.tools.has(id)) && recipe.ingredients.every(id => state.ingredients.has(id)));
}

// Create one recipe tile with detail and save actions.
function recipeCard(recipe) {
  const saved = state.saved.includes(recipe.id);
  const names = recipe.ingredients.map(id => pantry.find(item => item.id === id)?.name || id);
  const equipment = recipe.tools.map(id => tools.find(item => item.id === id)?.name || id);
  return `<article class="recipe-card"><span class="recipe-category">${recipe.origin}</span><h3>${recipe.title}</h3><div class="recipe-meta"><span>${recipe.minutes} menit</span><span>${equipment.join(' + ')}</span></div><p class="recipe-ingredients">Bahan: ${names.join(', ')}</p><div class="recipe-actions"><button class="recipe-open" data-open-recipe="${recipe.id}">Lihat resep</button><button class="recipe-save ${saved ? 'saved' : ''}" data-save-recipe="${recipe.id}">${saved ? 'Tersimpan' : 'Simpan'}</button></div></article>`;
}

// Show heavy-meal or snack results and apply the chosen meal-time filter.
function renderResults() {
  const eligible = findRecipes().filter(recipe => recipe.type === state.kind && (state.kind === 'camilan' || recipe.meals.includes(state.meal)));
  const results = document.querySelector('#recipe-results');
  document.querySelector('#meal-filter').classList.toggle('hidden', state.kind !== 'berat');
  document.querySelectorAll('[data-kind]').forEach(button => button.classList.toggle('active', button.dataset.kind === state.kind));
  document.querySelectorAll('[data-meal]').forEach(button => button.classList.toggle('active', button.dataset.meal === state.meal));
  const mealName = { sarapan: 'Sarapan', siang: 'Makan siang', malam: 'Makan malam' }[state.meal];
  document.querySelector('#results-title').textContent = state.kind === 'camilan' ? 'Camilan yang cocok' : `${mealName} yang cocok`;
  document.querySelector('#results-description').textContent = `${eligible.length} menu cocok dengan pilihan alat dan bahanmu.`;
  results.innerHTML = eligible.length ? eligible.map(recipeCard).join('') : '<div class="empty-state">Belum ada resep yang cocok. Tambahkan bahan atau alat, lalu coba lagi.</div>';
  bindRecipeButtons(results);
}

// Bind save and detail controls on recipe cards.
function bindRecipeButtons(container) {
  container.querySelectorAll('[data-open-recipe]').forEach(button => button.addEventListener('click', () => openRecipe(button.dataset.openRecipe)));
  container.querySelectorAll('[data-save-recipe]').forEach(button => button.addEventListener('click', () => toggleSaved(button.dataset.saveRecipe)));
}

// Add or remove a recipe from the saved list and refresh the current page.
function toggleSaved(id) {
  state.saved = state.saved.includes(id) ? state.saved.filter(savedId => savedId !== id) : [...state.saved, id];
  saveStorage();
  const dashboard = document.querySelector('#saved-recipes');
  if (dashboard) renderDashboard();
  else if (document.querySelector('#home-recipes')) {
    renderHomeResults(document.querySelector('#recipe-search').value);
  } else renderResults();
  showToast(state.saved.includes(id) ? 'Resep disimpan.' : 'Resep dihapus dari simpanan.');
}

// Open the complete ingredients and numbered steps for a recipe.
function openRecipe(id) {
  const recipe = recipes.find(item => item.id === id);
  if (!recipe) return;
  const names = recipe.ingredients.map(itemId => pantry.find(item => item.id === itemId)?.name || itemId);
  const equipment = recipe.tools.map(itemId => tools.find(item => item.id === itemId)?.name || itemId);
  document.querySelector('#dialog-content').innerHTML = `<p class="eyebrow">${recipe.origin} | ${recipe.minutes} menit</p><h2 id="dialog-title">${recipe.title}</h2><p>Alat: ${equipment.join(', ')}</p><h3>Bahan-bahan</h3><ul>${names.map(name => `<li>${name}</li>`).join('')}<li>Garam dan merica secukupnya</li></ul><h3>Cara membuat</h3><ol>${recipe.steps.map(step => `<li>${step}</li>`).join('')}</ol><button class="button ${state.saved.includes(id) ? 'button-light' : 'button-red'}" id="dialog-save">${state.saved.includes(id) ? 'Hapus dari simpanan' : 'Simpan resep'}</button>`;
  const dialog = document.querySelector('#recipe-dialog');
  dialog.classList.remove('hidden');
  document.querySelector('#dialog-save').addEventListener('click', () => {
    toggleSaved(id);
    openRecipe(id);
  });
}

// Close the recipe dialog when its close button or backdrop is clicked.
function closeRecipe() {
  document.querySelector('#recipe-dialog')?.classList.add('hidden');
}

// Render saved recipes on the separate dashboard page.
function renderDashboard() {
  const container = document.querySelector('#saved-recipes');
  if (!container) return;
  const savedRecipes = state.saved.map(id => recipes.find(recipe => recipe.id === id)).filter(Boolean);
  container.innerHTML = savedRecipes.length ? savedRecipes.map(recipeCard).join('') : '<div class="empty-state">Belum ada resep tersimpan. Pilih menu di halaman Cari masakan lalu tekan Simpan.</div>';
  bindRecipeButtons(container);
}

// Search menu names, ingredients, cooking steps, and cuisine on the landing page.
function renderHomeResults(query = '') {
  const input = document.querySelector('#recipe-search');
  const container = document.querySelector('#home-recipes');
  if (!input || !container) return;

  const term = query.trim().toLocaleLowerCase('id');
  const matchingRecipes = recipes.filter(recipe => {
    const ingredients = recipe.ingredients.map(id => pantry.find(item => item.id === id)?.name || id);
    const searchableText = [recipe.title, recipe.origin, ...ingredients, ...recipe.steps]
      .join(' ')
      .toLocaleLowerCase('id');
    return searchableText.includes(term);
  });
  const visibleRecipes = term ? matchingRecipes : matchingRecipes.slice(0, 6);

  document.querySelector('#home-results-title').textContent = term ? 'Hasil pencarian' : 'Ide untuk dicoba';
  document.querySelector('#home-results-count').textContent = term
    ? `${matchingRecipes.length} resep ditemukan`
    : `${visibleRecipes.length} pilihan dari ${recipes.length} resep`;
  container.innerHTML = visibleRecipes.length
    ? visibleRecipes.map(recipeCard).join('')
    : '<div class="empty-state">Menu belum ditemukan. Coba nama bahan lain.</div>';
  bindRecipeButtons(container);
}

// Connect live search on the home page.
function bindHomeSearch() {
  const input = document.querySelector('#recipe-search');
  input?.addEventListener('input', () => renderHomeResults(input.value));
}

// Display a short confirmation message after saving a recipe.
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  window.setTimeout(() => toast.classList.add('hidden'), 1800);
}

// Connect the ingredient, menu, meal-time, save, and dialog controls.
function bindPageControls() {
  document.querySelector('#continue-to-ingredients')?.addEventListener('click', () => {
    renderIngredients();
    showPanel('ingredients-panel', 2);
  });
  document.querySelector('#back-to-tools')?.addEventListener('click', () => showPanel('tool-panel', 1));
  document.querySelector('#show-menu')?.addEventListener('click', () => {
    showPanel('menu-panel', 3);
    state.kind = '';
    renderResults();
  });
  document.querySelector('#edit-ingredients')?.addEventListener('click', () => showPanel('ingredients-panel', 2));
  document.querySelectorAll('[data-kind]').forEach(button => button.addEventListener('click', () => {
    state.kind = button.dataset.kind;
    renderResults();
  }));
  document.querySelectorAll('[data-meal]').forEach(button => button.addEventListener('click', () => {
    state.meal = button.dataset.meal;
    renderResults();
  }));
}

// Connect the shared recipe dialog on the landing, picker, and saved-recipe pages.
function bindDialogControls() {
  document.querySelector('#close-dialog')?.addEventListener('click', closeRecipe);
  document.querySelector('#recipe-dialog')?.addEventListener('click', event => {
    if (event.target.id === 'recipe-dialog') closeRecipe();
  });
}

// Start the tool picker or saved-recipe dashboard based on the current HTML page.
function startApp() {
  saveStorage();
  bindDialogControls();
  const dashboard = document.querySelector('#saved-recipes');
  if (dashboard) renderDashboard();
  else if (document.querySelector('#home-recipes')) {
    bindHomeSearch();
    renderHomeResults();
  } else {
    bindPageControls();
    renderTools();
  }
}

startApp();
