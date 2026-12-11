(() => {
  'use strict';

  const { venues, reviewed } = catalogoGlutenMap;
  const el = id => document.getElementById(id);
  const center = { lat: -33.4372, lng: -70.6506 };
  const chileBounds = [[-56.6, -76.3], [-17.4, -66.4]];
  const overviewZoom = 8;
  const markerSpacing = 44;
  const budgetStep = 100;
  const budgetLimit = Math.max(30000, Math.ceil(Math.max(0, ...venues.map(v => v.budget?.max ?? 0)) / 5000) * 5000);
  const defaults = { category: 'all', food: 'all', distance: 'all', budgetMin: 0, budgetMax: budgetLimit, partial: false, rating: 'all', dedicated: false };
  const sortModes = ['initial', 'nearest', 'rating', 'name', 'price-asc', 'price-desc'];
  const sortLabels = { initial: 'orden inicial', nearest: 'distancia', rating: 'valoración', name: 'nombre A–Z', 'price-asc': 'Precio de referencia: menor a mayor', 'price-desc': 'Precio de referencia: mayor a menor' };
  const categoryLabels = { all: 'Todos los tipos', restaurant: 'Restaurantes', cafe: 'Cafeterías', bakery: 'Panaderías y pastelerías' };
  const ratingCoverage = `${venues.filter(v => v.rating).length} de ${venues.length} locales tienen valoración registrada.`;
  const offerLabels = {
    kitchen: 'Declara cocina 100% sin gluten',
    menu: 'Declara carta 100% sin gluten',
    options: 'El local declara ofrecer opciones sin gluten',
    reported: 'Opciones sin gluten informadas por terceros'
  };
  const offerSymbols = { kitchen: 'C', menu: '≡', options: '+', reported: 'i' };
  const foodGroups = {
    arepas: ['Arepas', ['Arepas']],
    brunch: ['Brunch', ['Brunch']],
    cafe: ['Café', ['Café', 'Café de especialidad']],
    empanadas: ['Empanadas', ['Empanadas']],
    hamburguesas: ['Hamburguesas', ['Hamburguesas']],
    panaderia: ['Panadería', ['Panadería', 'Panes', 'Pan artesanal', 'Brioche']],
    postres: ['Dulces y postres', ['Pastelería', 'Repostería', 'Pasteles', 'Postres', 'Tortas', 'Galletas']],
    pizza: ['Pizza', ['Pizza', 'Pizzas']],
    sandwiches: ['Sándwiches', ['Sándwiches']],
    sushi: ['Sushi', ['Sushi']],
    waffles: ['Waffles', ['Waffles']]
  };
  const preparationMessage = 'Hola, quisiera consultar si tienen opciones sin gluten y qué medidas utilizan para evitar la contaminación cruzada durante la preparación. ¿Utilizan utensilios, superficies u hornos separados? Muchas gracias.';
  const foodPhotos = {
    sushi: [0, 'Rolls de sushi'], pasta: [1, 'Pasta'], completo: [2, 'Completo italiano'],
    brunch: [3, 'Tostada de brunch'], coffee: [4, 'Café'], brownie: [5, 'Brownies y galletas'],
    pizza: [6, 'Pizza'], cheesecake: [7, 'Pastel de frutos rojos'], arepa: [8, 'Arepas'],
    salad: [9, 'Plato de vegetales'], waffle: [10, 'Waffles'], empanada: [11, 'Empanadas'],
    bread: [12, 'Panes y brioche'], cake: [13, 'Torta de chocolate'], pastry: [14, 'Piezas de pastelería'],
    main: [15, 'Plato principal']
  };
  const venuePhotos = {
    quimey: ['sushi', 'pasta', 'cake'], baritalia: ['pasta', 'main'], comarca: ['completo', 'pastry'],
    puria: ['brunch', 'coffee', 'salad'], megusta: ['coffee', 'brunch', 'main'], area: ['coffee', 'brunch', 'pastry'],
    mezcla: ['brownie', 'coffee'], gatanegra: ['pizza', 'bread', 'coffee'], crumbless: ['cheesecake', 'bread', 'brownie'],
    picando: ['arepa'], guff: ['sushi'], gustos: ['pizza', 'bread', 'pastry'], sapiens: ['salad', 'brunch'],
    elarbol: ['pizza', 'salad'], estro: ['main'], verdesazon: ['salad'], familia: ['empanada', 'pastry', 'bread'],
    rutawaffle: ['waffle', 'coffee'], vop: ['coffee', 'bread', 'cheesecake'], k2: ['coffee', 'cheesecake'],
    turquesa: ['brunch', 'coffee', 'waffle'], atrio: ['coffee'], panart: ['bread', 'empanada', 'pastry'],
    saboresalegrar: ['empanada', 'pizza', 'bread'], elpueblo: ['bread', 'brownie'], wenger: ['pastry', 'coffee', 'cake'],
    thani: ['bread', 'empanada', 'brownie'], gout: ['pastry', 'empanada', 'cheesecake'],
    laceleste: ['cake', 'cheesecake'], violeta: ['bread', 'cheesecake']
  };
  const fonts = [100, 112, 125, 150, 200];
  const priceFormat = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
  const numberFormat = new Intl.NumberFormat('es-CL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const reviewedLabel = reviewed.split('-').reverse().join('/');
  const venueById = new Map(venues.map(v => [v.id, v]));
  const favoriteKey = 'glutenmap-favorites';
  const fontKey = 'glutenmap-fontsize';
  const saved = readStorage(favoriteKey, []);
  const storedFont = readStorage(fontKey, 100);
  const state = {
    query: '', filters: { ...defaults }, sort: 'initial', view: 'map',
    favorites: new Set(Array.isArray(saved) ? saved.filter(id => venueById.has(id)) : []),
    fontSize: fonts.includes(storedFont) ? storedFont : 100,
    origin: null, locating: false, selected: null
  };
  const markerById = new Map();
  const markerByVenue = new Map();
  const dialogInvokers = new WeakMap();
  let map;
  let originLayer;
  let overviewMarker;
  let overviewButton;
  let results = [];
  let removedFavorite;
  let announcementTimer;
  let resultsTimer;

  function readStorage(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }

  function saveStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }

  function announce(message) {
    clearTimeout(announcementTimer);
    const status = document.querySelector('dialog[open] .dialog-status') || el('live');
    status.textContent = '';
    announcementTimer = setTimeout(() => { status.textContent = message; }, 40);
  }

  function announceResults({ delay = 0, prefix = '' } = {}) {
    clearTimeout(resultsTimer);
    const status = el('results-status');
    const message = prefix + (results.length ? `${el('result-count').textContent}.` : 'Sin resultados. Prueba con otra comuna o cambia los filtros.');
    if (status.textContent !== message) {
      resultsTimer = setTimeout(() => { status.textContent = message; }, delay);
    }
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  }

  function norm(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function hasDeclaration(v) {
    return v.offer === 'kitchen' || v.offer === 'menu';
  }

  function hasBudgetFilter(filters) {
    return filters.budgetMin !== defaults.budgetMin || filters.budgetMax !== defaults.budgetMax;
  }

  function formatBudget(min, max) {
    return min === max ? priceFormat.format(min) : `${priceFormat.format(min)} a ${priceFormat.format(max)}`;
  }

  function markerKey(v) {
    return v.lat === undefined ? 'commune:' + v.commune : v.id;
  }

  function position(v) {
    return v.lat === undefined ? puntosComunalesGlutenMap[v.commune] : [v.lat, v.lng];
  }

  function distance(v) {
    const from = state.origin || center;
    const [lat, lng] = position(v);
    const rad = Math.PI / 180;
    const dLat = (lat - from.lat) * rad;
    const dLng = (lng - from.lng) * rad;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(from.lat * rad) * Math.cos(lat * rad) * Math.sin(dLng / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(Math.min(a, 1)));
  }

  function distanceLabel(v) {
    const text = `${numberFormat.format(distance(v))} km aprox.`;
    return v.lat === undefined ? text + ' a la comuna' : text;
  }

  const searchAliases = [
    ['pizza', 'pizzas'], ['hamburguesa', 'hamburguesas'], ['empanada', 'empanadas'],
    ['arepa', 'arepas'], ['sandwich', 'sandwiches'], ['pan', 'panes', 'pan artesanal'],
    ['waffle', 'waffles'], ['galleta', 'galletas'], ['pastel', 'pasteles'], ['postre', 'postres'],
    ['cocina italiana', 'italiano', 'italiana'], ['cocina peruana', 'peruano', 'peruana']
  ];
  const searchIndex = new Map(venues.map(v => {
    const food = v.food.map(norm);
    const aliases = searchAliases.filter(group => group.some(term => food.includes(term))).flat();
    return [v.id, [norm([v.name, v.commune, v.address, v.categoryLabel].join(' ')), ...food, ...aliases].join(' ')];
  }));

  function searchTerms(query) {
    const text = norm(query).replace(/[^\p{L}\p{N}]+/gu, ' ');
    return text.replace(/\b(?:sin gluten|libre de gluten|gluten free)\b/g, ' ')
      .split(/\s+/).filter(term => term && !/^(?:en|de|del|celiac[oa]s?|celiaquia)$/.test(term))
      .map(term => ({ piza: 'pizza', hamburgesa: 'hamburguesa', resturante: 'restaurante' }[term] ?? term));
  }

  function matchesBase(v, terms, filters) {
    return terms.every(term => searchIndex.get(v.id).includes(term))
      && (filters.category === 'all' || v.category === filters.category)
      && (filters.food === 'all' || v.food.some(item => foodGroups[filters.food][1].includes(item)))
      && (!filters.dedicated || hasDeclaration(v))
      && (filters.distance === 'all' || distance(v) <= Number(filters.distance));
  }

  function comparablePrice(v) {
    return v.budget ?? (v.price && { min: v.price.value, max: v.price.value });
  }

  function budgetMatch(v, filters) {
    const price = comparablePrice(v);
    if (!price) return 'unknown';
    if (price.min >= filters.budgetMin && price.max <= filters.budgetMax) return 'full';
    return price.max >= filters.budgetMin && price.min <= filters.budgetMax ? 'partial' : 'outside';
  }

  function matchesPrice(v, filters) {
    if (!hasBudgetFilter(filters)) return true;
    const match = budgetMatch(v, filters);
    return match === 'full' || (filters.partial && match === 'partial');
  }

  function matchesRating(v, filters) {
    return filters.rating === 'all' || (v.rating && (filters.rating === 'available' || v.rating.value >= Number(filters.rating)));
  }

  function evaluateFilters(filters) {
    const terms = searchTerms(state.query);
    const candidates = venues.filter(v => matchesBase(v, terms, filters));
    return {
      venues: candidates.filter(v => matchesPrice(v, filters) && matchesRating(v, filters)),
      noPrice: hasBudgetFilter(filters) ? candidates.filter(v => !comparablePrice(v) && matchesRating(v, filters)).length : 0,
      noRating: filters.rating !== 'all' ? candidates.filter(v => !v.rating && matchesPrice(v, filters)).length : 0
    };
  }

  function excludedText({ noPrice, noRating }) {
    return [noPrice && `${noPrice} sin precio registrado`, noRating && `${noRating} sin valoración registrada`].filter(Boolean).join(' · ');
  }

  function visibleVenues(evaluation) {
    if (state.view === 'favorites') return venues.filter(v => state.favorites.has(v.id));
    const visible = evaluation.venues;
    if (state.sort === 'name') visible.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    if (state.sort === 'nearest') visible.sort((a, b) => distance(a) - distance(b));
    if (state.sort === 'rating') visible.sort((a, b) => (b.rating?.value ?? -1) - (a.rating?.value ?? -1));
    if (state.sort.startsWith('price-')) {
      const direction = state.sort === 'price-asc' ? 1 : -1;
      visible.sort((a, b) => {
        const first = comparablePrice(a);
        const second = comparablePrice(b);
        if (!first || !second) return Number(!first) - Number(!second);
        return direction * (first.min - second.min);
      });
    }
    return visible;
  }

  function filterLabels() {
    const f = state.filters;
    const labels = [];
    if (f.category !== 'all') labels.push(['category', categoryLabels[f.category]]);
    if (f.food !== 'all') labels.push(['food', foodGroups[f.food][0]]);
    if (f.distance !== 'all') labels.push(['distance', `Hasta ${f.distance} km en línea recta`]);
    if (hasBudgetFilter(f)) labels.push(['budget', `Presupuesto de ${formatBudget(f.budgetMin, f.budgetMax)}${f.partial ? ', incluye parciales' : ''}`]);
    if (f.rating !== 'all') labels.push(['rating', f.rating === 'available' ? 'Con valoración' : `Valoración desde ${numberFormat.format(f.rating)} / 5`]);
    if (f.dedicated) labels.push(['dedicated', 'Declara 100% sin gluten']);
    return labels;
  }

  function priceLabel(v) {
    const price = comparablePrice(v);
    if (!price) return 'Precio no disponible';
    const type = v.budget?.reference.startsWith('Rango por persona publicado') ? 'Gasto por persona publicado'
      : price.min === price.max ? 'Precio de referencia' : 'Rango de precios de referencia';
    return `${type}: ${formatBudget(price.min, price.max)}`;
  }

  function priceSummary(v) {
    const partial = state.view !== 'favorites' && hasBudgetFilter(state.filters) && budgetMatch(v, state.filters) === 'partial';
    const price = comparablePrice(v);
    const warning = partial && [
      price.max > state.filters.budgetMax && 'El rango supera tu máximo.',
      price.min < state.filters.budgetMin && 'El rango baja de tu mínimo.'
    ].filter(Boolean).join(' ');
    return `<span class="small budget-summary">${priceLabel(v)}</span>${warning ? `<span class="small preparation-summary">Coincidencia parcial. ${warning}</span>` : ''}`;
  }

  function offerKind(v) {
    return v.id === 'area' || v.id === 'megusta' ? 'reported' : v.offer;
  }

  function offerLabel(v) {
    if (v.id === 'gout') return 'Oferta sin gluten identificada en una carta a domicilio';
    return offerLabels[offerKind(v)];
  }

  function preparationLabel(v) {
    if (v.id === 'sapiens' || v.id === 'verdesazon') return 'Advertencia: puede contener trazas';
    if (v.id === 'vop') return 'Preparación: cocina compartida informada por una guía';
    return v.preparation ? 'Contaminación cruzada: mencionada por la fuente, sin protocolo detallado' : 'Contaminación cruzada: sin información disponible';
  }

  function preparationSummary(v) {
    const warning = ['sapiens', 'verdesazon', 'vop'].includes(v.id);
    return `<span class="small preparation-summary"><span aria-hidden="true">${warning ? '!' : '?'}</span> ${preparationLabel(v)}</span>`;
  }

  function badge(v) {
    return `<span class="tag ${hasDeclaration(v) ? '' : 'options'}">${offerLabel(v)}</span>`;
  }

  function favoriteLabel(v, saved) {
    return saved ? `Quitar ${v.name} de guardados` : `Guardar ${v.name}`;
  }

  function favoriteButton(v) {
    const saved = state.favorites.has(v.id);
    const label = esc(favoriteLabel(v, saved));
    return `<button class="icon-button" type="button" data-action="favorite" data-id="${v.id}"
      aria-pressed="${saved}" aria-label="${label}" title="${label}">${saved ? '♥' : '♡'}</button>`;
  }

  function foodPhoto(key, decorative = false) {
    const [index, label] = foodPhotos[key];
    const x = (index % 4) * (100 / 3);
    const y = Math.floor(index / 4) * (100 / 3);
    const alt = decorative ? 'aria-hidden="true"' : `role="img" aria-label="Imagen ilustrativa de ${esc(label.toLowerCase())}"`;
    return `<span class="food-photo" style="--photo-x:${x}%;--photo-y:${y}%" ${alt}></span>`;
  }

  function photosFor(v) {
    const defaults = { restaurant: 'main', cafe: 'coffee', bakery: 'bread' };
    return venuePhotos[v.id] ?? [defaults[v.category]];
  }

  function card(v) {
    return `<article class="result-card" data-card="${v.id}">
      <button class="result-info" type="button" data-action="preview" data-id="${v.id}" aria-haspopup="dialog">
        <span class="result-media" aria-hidden="true">${foodPhoto(photosFor(v)[0], true)}<span class="small">Ilustrativa</span></span>
        <span class="result-content">
          <span class="venue-name">${esc(v.name)}</span>
          <span class="small">${esc(v.commune)} · ${esc(v.categoryLabel)}</span>
          ${badge(v)}
          ${preparationSummary(v)}
          <span class="small">${distanceLabel(v)}</span>
          ${priceSummary(v)}
          ${v.rating ? `<span class="small">★ ${numberFormat.format(v.rating.value)} / 5 · ${esc(v.rating.label)} · ${reviewedLabel}</span>` : ''}
        </span>
      </button>
      ${favoriteButton(v)}
    </article>`;
  }

  function render({ fit = false, distancesChanged = false } = {}) {
    const active = document.activeElement;
    const focus = active?.closest('#results, #selection, .map-marker, .country-marker') && focusReference(active);
    const list = el('results');
    const evaluation = evaluateFilters(state.filters);
    const next = visibleVenues(evaluation);
    const count = next.length;
    const sameSet = count === results.length && next.every(v => results.includes(v));
    const sameOrder = sameSet && next.every((v, i) => v === results[i]);
    const viewChanged = list.dataset.view !== state.view;
    results = next;
    const favorites = state.view === 'favorites';
    const budgetKey = favorites ? '' : `${state.filters.budgetMin}/${state.filters.budgetMax}/${state.filters.partial}`;
    el('fav-num').textContent = state.favorites.size;
    const title = favorites ? `${count} guardado${count === 1 ? '' : 's'}` : `${count} establecimiento${count === 1 ? '' : 's'}`;
    if (el('result-count').textContent !== title) el('result-count').textContent = title;
    const from = state.origin ? 'tu ubicación' : 'Santiago Centro';
    el('result-subtitle').textContent = favorites ? 'Guardados en este navegador' : `Distancias aproximadas desde ${from} · ${sortLabels[state.sort]}`;
    el('sort-button').hidden = favorites;
    el('view-button').hidden = state.view === 'map';
    el('results-view-button').hidden = state.view !== 'map' || !count;
    el('map-empty').hidden = favorites || count > 0;
    el('empty-description').textContent = state.query.trim() ? `No encontramos establecimientos para «${state.query.trim()}». Prueba otra búsqueda o ajusta los filtros.` : 'No encontramos establecimientos con los criterios actuales.';
    el('search-status').textContent = !favorites && state.query.trim() ? `Búsqueda activa: ${state.query.trim()}` : '';
    el('search-context').hidden = favorites || !/\b(?:celiac[oa]s?|celiaquia)\b/.test(norm(state.query));
    const exclusions = favorites ? '' : excludedText(evaluation);
    el('excluded-info').textContent = exclusions ? `Fuera por falta de datos: ${exclusions}.` : '';
    el('favorite-undo').hidden = !favorites || !removedFavorite;
    el('favorite-undo-message').textContent = removedFavorite ? `Quitaste ${removedFavorite.name} de Guardados.` : '';
    const cardsChanged = !sameOrder || viewChanged || distancesChanged || list.dataset.budget !== budgetKey;
    if (cardsChanged) {
      list.dataset.view = state.view;
      list.dataset.budget = budgetKey;
      list.innerHTML = count ? results.map(card).join('') : favorites ? `<div class="empty-state">
        <h3>Aún no tienes guardados</h3>
        <p>Usa el corazón en una tarjeta o ficha para guardar un lugar.</p>
        <button class="btn outline" type="button" data-action="show-map">Explorar lugares</button>
      </div>` : '';
    }
    const filters = filterLabels();
    el('filter-count').textContent = filters.length ? ` (${filters.length})` : '';
    const filterList = el('active-filters');
    if (filterList.dataset.labels !== JSON.stringify(filters)) {
      filterList.dataset.labels = JSON.stringify(filters);
      filterList.innerHTML = filters.map(([key, label]) => `<li><button class="btn outline" type="button" data-action="remove-filter" data-filter="${key}" aria-label="Quitar filtro ${esc(label)}">${esc(label)} <span aria-hidden="true">×</span></button></li>`).join('');
    }
    el('active-filter-controls').hidden = !filters.length && !state.query.trim() && state.sort === 'initial';
    el('filter-heading').textContent = filters.length ? `Filtros activos (${filters.length})` : '';
    el('reset-criteria').hidden = !filters.length && !state.query.trim() && state.sort === 'initial';
    const pressed = new Set([state.filters.category !== 'all' && state.filters.category,
      state.filters.dedicated && 'dedicated', !filters.length && 'all']);
    document.querySelectorAll('[data-quick]').forEach(btn => {
      btn.setAttribute('aria-pressed', pressed.has(btn.dataset.quick));
    });
    if (!sameSet || viewChanged) syncMarkers();
    else if (cardsChanged) updateSelection();
    if (fit && (!sameSet || viewChanged || distancesChanged)) fitMap();
    if (focus && !focus.node.getClientRects().length) restoreFocus(focus);
  }

  function external(url, label, className = '') {
    return `<a class="${className}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗<span class="sr-only"> (abre otra pestaña)</span></a>`;
  }

  function mapsSearch(query) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }

  function route(v) {
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(v.address);
  }

  function updateSelection() {
    const group = markerById.get(state.selected);
    const selected = group?.venues ?? [];
    const selection = el('selection');
    selection.hidden = selected.length < 2;
    const panelKey = selection.hidden ? '' : group.signature;
    if (selection.dataset.group !== panelKey) {
      selection.dataset.group = panelKey;
      selection.innerHTML = selection.hidden ? '' : `<div><h3>${esc(group.keys.length === 1 ? selected[0].commune : 'Locales cercanos')}</h3>
      <p class="small">${selected.length} locales. Elige uno para ver su resumen.</p></div>
      <button class="icon-button" type="button" data-action="close-selection" aria-label="Cerrar locales agrupados">×</button>
      <ul class="cluster-results">${selected.map(item => `<li><button type="button" class="btn outline" data-action="preview" data-id="${item.id}" aria-haspopup="dialog">${esc(item.name)}</button></li>`).join('')}</ul>`;
    }
    const selectedIds = new Set(selected.map(item => item.id));
    document.querySelectorAll('[data-card]').forEach(card => card.classList.toggle('selected', selectedIds.has(card.dataset.card)));
    markerById.forEach(({ button, marker }, id) => {
      if (id === state.selected) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
      marker.setZIndexOffset(button === document.activeElement ? 2000 : id === state.selected ? 1000 : 0);
    });
  }

  function focusReference(node) {
    const region = node?.closest('#results, #selection');
    const selector = item => {
      const action = item?.dataset.action;
      const id = item?.dataset.id;
      return action && `[data-action="${CSS.escape(action)}"]${id ? `[data-id="${CSS.escape(id)}"]` : ''}`;
    };
    const card = node?.closest('[data-card]');
    const neighbor = card?.nextElementSibling || card?.previousElementSibling;
    return {
      node,
      region,
      selector: selector(node),
      neighbor: selector(neighbor?.querySelector(`[data-action="${CSS.escape(node?.dataset.action || '')}"]`)),
      marker: node?.dataset.markerKey,
      venue: node?.dataset.id || markerById.get(node?.dataset.markerKey)?.venues[0].id,
      fallback: node?.closest('#map, #selection') ? 'map-title' : 'result-count'
    };
  }

  function restoreFocus(ref) {
    const candidates = [ref.node, ref.region && ref.selector && ref.region.querySelector(ref.selector),
      ref.marker && markerById.get(ref.marker)?.button,
      ref.fallback === 'map-title' && markerByVenue.get(ref.venue)?.button,
      ref.region && ref.neighbor && ref.region.querySelector(ref.neighbor), el(ref.fallback)];
    const target = candidates.find(node => node && node.getClientRects().length);
    if (target && target !== document.activeElement) target.focus();
  }

  function openModal(dialog, html, invoker = document.activeElement) {
    if (!dialog.open) {
      dialogInvokers.set(dialog, { ...focusReference(invoker), previousFocus: document.activeElement });
    }
    dialog.innerHTML = `${html}<div class="sr-only dialog-status" role="status" aria-atomic="true"></div>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('[autofocus]').focus({ preventScroll: true });
  }

  function closeButton() {
    return '<button class="icon-button" type="button" data-action="close-dialog" aria-label="Cerrar" autofocus>×</button>';
  }

  function venueHeader(v, label) {
    return `<header class="dialog-head">
      <div><p class="eyebrow">${label}</p><h2 id="detail-title">${esc(v.name)}</h2>
      <p class="small">${esc(v.commune)} · ${esc(v.categoryLabel)} · ${distanceLabel(v)}</p></div>
      ${closeButton()}
    </header>`;
  }

  function showPreview(v, invoker) {
    const dialog = el('detail');
    dialog.classList.add('venue-preview');
    const [photo] = photosFor(v);
    openModal(dialog, `${venueHeader(v, 'Vista rápida')}
      <div class="preview-body">
        <div class="preview-feature">
          <figure>${foodPhoto(photo)}<figcaption class="small">Imagen de demostración</figcaption></figure>
          <div class="preview-facts">
            ${badge(v)}
            ${preparationSummary(v)}
            <p><b>Qué ofrece</b><br>${esc(v.food.join(' · '))}</p>
            ${priceSummary(v)}
          </div>
        </div>
        <div class="preview-actions">
          <button type="button" class="btn primary" data-action="detail" data-id="${v.id}">Ver ficha completa</button>
          ${favoriteButton(v)}
        </div>
      </div>`, invoker);
  }

  function consulted(source) {
    return `<p class="small">Fuente consultada · ${external(source.url, source.label)} · <time datetime="${reviewed}">${reviewedLabel}</time></p>`;
  }

  function preparationSection(v) {
    const sharedKitchen = v.id === 'vop';
    const preparation = sharedKitchen ? v.menu : v.preparation;
    const preparationSource = v.id === 'sapiens' ? v.addressSource : v.source;
    return `<section aria-labelledby="prep-title">
      <h3 id="prep-title">Oferta y preparación</h3>
      <div class="safe-box">
        <p><span aria-hidden="true">${offerSymbols[offerKind(v)]}</span> <strong>${offerLabel(v)}</strong></p>
        ${consulted(v.source)}
      </div>
      <div class="alert-box">
        <p><span aria-hidden="true">${preparation ? '!' : '?'}</span> <strong>${preparationLabel(v)}</strong></p>
        <p>${esc(preparation ?? 'La fuente consultada no aporta información suficiente sobre contaminación cruzada.')}</p>
        ${sharedKitchen ? '<p>La ficha no cuenta con información sobre medidas de separación.</p>' : ''}
        ${preparation ? consulted(preparationSource) : ''}
      </div>
      <p class="small"><strong>Contaminación cruzada.</strong> Ocurre cuando el gluten pasa a un alimento por contacto con ingredientes, utensilios o superficies compartidas.</p>
        <p class="small">Las declaraciones del local no equivalen a una certificación. Pregunta al establecimiento por los ingredientes y cómo se prepara tu pedido.</p>
    </section>`;
  }

  function preparationInquiry(v) {
    const whatsapp = v.whatsapp && new URL(v.whatsapp);
    whatsapp?.searchParams.set('text', preparationMessage);
    const hasContact = v.whatsapp || v.phone || v.website || v.instagram;
    return `<details class="prep-inquiry">
        <summary>Consultar preparación</summary>
        ${hasContact ? '' : '<p class="small">No contamos con información de contacto de este establecimiento. Puedes copiar estas preguntas para realizar la consulta por otros medios.</p>'}
        <label for="prep-message">Mensaje sugerido</label>
        <textarea id="prep-message" rows="5">${esc(preparationMessage)}</textarea>
        <div class="row-actions">
          <button type="button" class="btn outline" data-action="copy-preparation">Copiar mensaje</button>
          ${whatsapp ? external(whatsapp.href, 'Abrir WhatsApp con el mensaje', 'btn outline') : ''}
        </div>
        <p class="small" role="status"></p>
      </details>`;
  }

  async function copyPreparation(button) {
    const inquiry = button.closest('.prep-inquiry');
    const status = inquiry.querySelector('[role="status"]');
    const message = inquiry.querySelector('textarea');
    status.textContent = '';
    if (!message.value.trim()) {
      status.textContent = 'Escribe un mensaje antes de copiarlo.';
      message.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(message.value);
      status.textContent = 'Mensaje copiado.';
    } catch {
      if (!button.isConnected || !button.closest('dialog').open || !inquiry.open) return;
      message.focus();
      message.select();
      let copied = false;
      try { copied = document.execCommand?.('copy'); } catch { /* La selección permite copiar manualmente. */ }
      status.textContent = copied ? 'Mensaje copiado.' : 'El mensaje quedó seleccionado. Usa la opción Copiar de tu dispositivo.';
    }
  }

  function showDetail(v) {
    const sources = [v.source, v.addressSource, v.pointSource].filter(Boolean);
    const dialog = el('detail');
    dialog.classList.remove('venue-preview');
    openModal(dialog, `${venueHeader(v, 'Ficha del establecimiento')}
      <div class="detail-body">
        ${preparationSection(v)}
        <details class="prep-inquiry">
          <summary>Fuentes y fecha de consulta</summary>
          <ul class="source-list">${sources.map(s => `<li>${external(s.url, s.label)} · <time datetime="${reviewed}">${reviewedLabel}</time></li>`).join('')}</ul>
        </details>
        <section aria-labelledby="address-title">
          <h3 id="address-title">Ubicación y contacto</h3>
          <p>${esc(v.address)}</p>
          <div class="detail-title-row">
            <div class="row-actions">
              ${external(route(v), 'Cómo llegar', 'btn primary')}
              ${v.website ? external(v.website, 'Sitio oficial', 'btn outline') : ''}
              ${v.instagram ? external(v.instagram, 'Instagram', 'btn outline') : ''}
              ${v.phone ? `<a class="btn outline" href="tel:${esc(v.phone)}">Llamar</a>` : ''}
              ${v.whatsapp ? external(v.whatsapp, 'WhatsApp', 'btn outline') : ''}
            </div>
            ${favoriteButton(v)}
          </div>
          <p class="small">${v.pointSource ? 'El punto coincide con las coordenadas publicadas en la fuente de ubicación.' : v.lat === undefined
            ? 'El mapa muestra un punto de referencia de la comuna. Consulta la dirección publicada para llegar al local.'
            : 'Coordenadas del marcador referenciales. La dirección se toma de la fuente indicada.'}</p>
          <p>${external(mapsSearch(v.address), 'Buscar dirección publicada en Google Maps')}</p>
          ${v.phone ? `<p>Teléfono publicado · <a href="tel:${esc(v.phone)}">${esc(v.phone)}</a></p>` : ''}
          ${preparationInquiry(v)}
        </section>
        <section aria-labelledby="menu-title">
          <h3 id="menu-title">Opciones y carta</h3>
          <p><b>${esc(v.food.join(' · '))}</b></p>
          <p>${esc(v.menu)}</p>
          ${v.price ? `<p><b>${priceFormat.format(v.price.value)}</b> · ${esc(v.price.product)}</p>
            <p class="small">Ejemplo de carta en pesos chilenos. El precio y la disponibilidad pueden cambiar.</p>` : ''}
        </section>
        <section class="venue-gallery" aria-labelledby="gallery-title">
          <h3 id="gallery-title">Qué puedes encontrar</h3>
          <p class="small">Imágenes de demostración de los tipos de productos.</p>
          <div class="gallery-grid">${photosFor(v).map(key => `<figure>
            ${foodPhoto(key, true)}<figcaption class="small">${foodPhotos[key][1]}</figcaption>
          </figure>`).join('')}</div>
        </section>
        <section aria-labelledby="budget-title">
          <h3 id="budget-title">Precios</h3>
          <p><b>${priceLabel(v)}</b>${v.budget ? ` · ${esc(v.budget.reference)}` : v.price ? ` · ${esc(v.price.product)}` : ''}</p>
          ${comparablePrice(v) ? `<p class="small">${external(v.budget?.url ?? v.source.url, v.budget?.label ?? v.source.label)} · Consulta ${reviewedLabel}. Los importes pueden cambiar.</p>` : ''}
        </section>
        <section aria-labelledby="rating-title">
          <h3 id="rating-title">Reseñas y valoraciones</h3>
          ${v.rating ? `<p><b>★ ${numberFormat.format(v.rating.value)} / 5</b> · ${external(v.rating.url, v.rating.label)} · Consulta ${reviewedLabel}</p>`
            : '<p class="small">Sin valoración corroborada para esta ficha.</p>'}
          <p>${external(mapsSearch(v.name + ' ' + v.address), 'Consultar reseñas externas')}</p>
        </section>
      </div>`);
  }

  function showDialog(invoker, title, subtitle, body) {
    openModal(el('dialog'), `<header class="dialog-head"><div><h2 id="dialog-title">${title}</h2>
      <p class="small">${subtitle}</p></div>${closeButton()}</header><div class="dialog-body">${body}</div>`, invoker);
  }

  function field(name, label, current, options, descriptionId) {
    return `<div class="form-field"><label for="field-${name}">${label}</label>
      <select id="field-${name}" name="${name}"${descriptionId ? ` aria-describedby="${descriptionId}"` : ''}>${options.map(([value, label]) =>
        `<option value="${value}"${value === current ? ' selected' : ''}>${label}</option>`).join('')}</select></div>`;
  }

  function budgetField(f) {
    return `<fieldset class="budget-field" aria-describedby="budget-help">
      <legend>Presupuesto en pesos chilenos</legend>
      <p id="budget-help" class="small">El rango conocido completo debe quedar entre el mínimo y el máximo. Algunos precios corresponden a un producto de referencia.</p>
      <div class="budget-sliders">
        <label for="budget-min-range">Ajustar mínimo<input id="budget-min-range" type="range" min="0" max="${budgetLimit}" step="${budgetStep}" value="${f.budgetMin}" data-budget="min"></label>
        <label for="budget-max-range">Ajustar máximo<input id="budget-max-range" type="range" min="0" max="${budgetLimit}" step="${budgetStep}" value="${f.budgetMax}" data-budget="max"></label>
      </div>
      <div class="budget-values">
        <label for="budget-min">Mínimo (CLP)<input id="budget-min" name="budgetMin" type="number" min="0" max="${budgetLimit}" step="1" required inputmode="numeric" value="${f.budgetMin}" data-budget="min" aria-describedby="budget-error"></label>
        <label for="budget-max">Máximo (CLP)<input id="budget-max" name="budgetMax" type="number" min="0" max="${budgetLimit}" step="1" required inputmode="numeric" value="${f.budgetMax}" data-budget="max" aria-describedby="budget-error"></label>
      </div>
      <p id="budget-error" class="small field-error" role="alert"></p>
      <p class="small">Las barras se ajustan en pasos de $100. Los campos admiten montos exactos en pesos.</p>
      <label class="check-field"><input name="partial" type="checkbox"${f.partial ? ' checked' : ''}> Incluir rangos parcialmente compatibles</label>
    </fieldset>`;
  }

  function syncBudgetSliders(form, min, max) {
    form.querySelector('#budget-min-range').max = Math.floor(max / budgetStep) * budgetStep;
    form.querySelector('#budget-max-range').min = Math.ceil(min / budgetStep) * budgetStep;
    for (const [side, value] of [['min', min], ['max', max]]) {
      const range = form.querySelector(`#budget-${side}-range`);
      range.value = value;
      range.setAttribute('aria-valuetext', priceFormat.format(range.valueAsNumber));
    }
  }

  function validateBudget(form, showError = true) {
    const { budgetMin, budgetMax } = form.elements;
    const min = budgetMin.valueAsNumber;
    const max = budgetMax.valueAsNumber;
    let invalid = [budgetMin, budgetMax].find(field => !field.validity.valid);
    let message = '';
    if (invalid) {
      const name = invalid === budgetMin ? 'mínimo' : 'máximo';
      message = `Ingresa un gasto ${name} entre $0 y ${priceFormat.format(budgetLimit)}, en pesos enteros.`;
    } else if (min > max) {
      invalid = budgetMax;
      message = `El gasto máximo debe ser igual o mayor al mínimo de ${priceFormat.format(min)}.`;
    }
    if (showError) {
      for (const field of [budgetMin, budgetMax]) {
        if (field === invalid) field.setAttribute('aria-invalid', 'true');
        else field.removeAttribute('aria-invalid');
      }
      const error = el('budget-error');
      if (error.textContent !== message) error.textContent = message;
    }
    if (!invalid) syncBudgetSliders(form, min, max);
    return invalid;
  }

  function updateBudgetRange(input) {
    const form = input.form;
    const { budgetMin, budgetMax } = form.elements;
    const field = input.dataset.budget === 'min' ? budgetMin : budgetMax;
    field.value = input.value;
    input.setAttribute('aria-valuetext', priceFormat.format(input.valueAsNumber));
    validateBudget(form);
  }

  function showFilters(invoker) {
    const f = state.filters;
    const categoryOptions = Object.entries({ ...categoryLabels, bakery: 'Pan y pastelería' });
    showDialog(invoker, 'Filtra tu búsqueda', 'Los cambios se aplican al pulsar «Ver resultados».', `
      <form class="filter-form" id="filter-form" novalidate>
        ${field('category', 'Tipo de establecimiento', f.category, categoryOptions)}
        <div>
          ${field('food', 'Tipo de comida', f.food, [['all', 'Cualquier comida'], ...Object.entries(foodGroups).map(([id, [label]]) => [id, label])], 'food-help')}
          <p id="food-help" class="small">Filtra por alimentos que figuran en la oferta registrada. Consulta la ficha para saber qué productos se identifican como sin gluten.</p>
        </div>
        ${field('distance', 'Distancia aproximada en línea recta', f.distance, [
          ['all', 'Sin límite'], ['3', 'Hasta 3 km'], ['8', 'Hasta 8 km'], ['15', 'Hasta 15 km']
        ])}
        <p class="small">Punto de partida · ${state.origin ? 'Tu ubicación' : 'Santiago Centro'}.</p>
        ${budgetField(f)}
        ${field('rating', 'Valoración pública', f.rating, [
          ['all', 'Todos los locales'], ['available', 'Con valoración'], ['4', '4,0 o más'], ['4.5', '4,5 o más']
        ], 'rating-help')}
        <p id="rating-help" class="small">${ratingCoverage}</p>
        <label class="check-field"><input name="dedicated" type="checkbox"${f.dedicated ? ' checked' : ''}> El local declara cocina o carta 100% sin gluten</label>
        <div class="row-actions filter-actions">
          <button class="btn outline" type="button" data-action="reset-filters">Limpiar selección</button>
          <button class="btn outline" type="button" data-action="close-dialog">Cancelar</button>
          <button class="btn primary" type="submit">Ver resultados</button>
        </div>
        <p id="draft-exclusions" class="small"></p>
      </form>`);
    updateFilterPreview(el('filter-form'));
  }

  function draftFilters(form) {
    const data = new FormData(form);
    return { ...Object.fromEntries(data), budgetMin: Number(data.get('budgetMin')), budgetMax: Number(data.get('budgetMax')),
      dedicated: data.has('dedicated'), partial: data.has('partial') };
  }

  function updateFilterPreview(form) {
    const button = form.querySelector('[type="submit"]');
    if (validateBudget(form, Boolean(el('budget-error').textContent))) {
      button.textContent = 'Ver resultados';
      el('draft-exclusions').textContent = '';
      return;
    }
    const preview = evaluateFilters(draftFilters(form));
    const count = preview.venues.length;
    button.textContent = `Ver ${count} resultado${count === 1 ? '' : 's'}`;
    const excluded = excludedText(preview);
    el('draft-exclusions').textContent = excluded ? `Fuera por falta de datos: ${excluded}.` : '';
  }

  function showSettings(invoker) {
    showDialog(invoker, 'Accesibilidad', 'Ajusta el tamaño de texto de la interfaz.', `
      ${field('font', 'Tamaño de texto', String(state.fontSize), fonts.map(n => [String(n), `${n}%`]))}
      <p class="small">Los resultados también están disponibles en una lista que se puede recorrer con el teclado.</p>
      <button class="btn primary" type="button" data-action="close-dialog">Volver a GlutenFreeMap</button>`);
  }

  function showSort(invoker) {
    showDialog(invoker, 'Ordenar resultados', 'El orden se aplica a la lista actual.', `
      <form class="filter-form" id="sort-form">
        ${field('sort', 'Orden', state.sort, sortModes.map(mode => [mode, sortLabels[mode]]), 'sort-rating-help')}
        <p id="sort-rating-help" class="small">${ratingCoverage} Los rangos de precio se ordenan por su mínimo. Los locales sin el dato quedan al final.</p>
        <button class="btn primary" type="submit">Aplicar orden</button>
      </form>`);
  }

  function setFont(size) {
    state.fontSize = size;
    document.documentElement.style.fontSize = size + '%';
    document.documentElement.toggleAttribute('data-large-text', size >= 150);
  }

  function setView(view) {
    clearTimeout(resultsTimer);
    state.view = view;
    state.selected = null;
    document.body.dataset.view = view;
    for (const [id, name] of [['nav-map', 'map'], ['nav-list', 'list'], ['nav-favs', 'favorites']]) {
      if (view === name) el(id).setAttribute('aria-current', 'page');
      else el(id).removeAttribute('aria-current');
    }
    render({ fit: view === 'map' });
    const target = view === 'map' ? el('map-title') : el('result-count');
    target.focus();
  }

  function toggleFavorite(v) {
    const saved = !state.favorites.has(v.id);
    if (saved) state.favorites.add(v.id);
    else state.favorites.delete(v.id);
    if (!saved && state.view === 'favorites') removedFavorite = v;
    if (saved && removedFavorite === v) removedFavorite = undefined;
    const persisted = saveStorage(favoriteKey, [...state.favorites]);
    const label = favoriteLabel(v, saved);
    document.querySelectorAll(`[data-action="favorite"][data-id="${v.id}"]`).forEach(item => {
      item.setAttribute('aria-pressed', saved);
      item.setAttribute('aria-label', label);
      item.textContent = saved ? '♥' : '♡';
      item.title = label;
    });
    if (state.view === 'favorites') render();
    else el('fav-num').textContent = state.favorites.size;
    announce(saved ? (persisted ? 'Establecimiento guardado.' : 'Guardado durante esta visita. El navegador bloqueó el almacenamiento.') : 'Establecimiento eliminado de Guardados.');
  }

  function clearFilters() {
    state.filters = { ...defaults };
    render({ fit: true });
    announceResults();
  }

  function setLocationStatus(message) {
    el('location-status').textContent = message;
  }

  function geolocate(button) {
    if (state.locating) return;
    if (!navigator.geolocation) {
      setLocationStatus('Este navegador no permite acceder a la ubicación. Busca por comuna.');
      return;
    }
    state.locating = true;
    button.setAttribute('aria-disabled', 'true');
    setLocationStatus('Esperando respuesta del navegador…');
    const finish = () => {
      state.locating = false;
      button.removeAttribute('aria-disabled');
    };
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      finish();
      state.origin = { lat: coords.latitude, lng: coords.longitude };
      render({ fit: true, distancesChanged: true });
      if (map) {
        originLayer?.remove();
        originLayer = L.circleMarker([state.origin.lat, state.origin.lng], {
          radius: 7, fillColor: '#084c96', fillOpacity: 1, color: '#fff', weight: 2, interactive: false
        }).addTo(map).bindTooltip('Tu ubicación aproximada');
      }
      setLocationStatus('Distancias actualizadas desde tu ubicación aproximada.');
    }, error => {
      finish();
      const reason = error.code === 1 ? 'Permiso de ubicación denegado.' : 'El navegador no pudo obtener tu ubicación.';
      setLocationStatus(`${reason} ${state.origin ? 'Se conserva la ubicación anterior.' : 'Puedes buscar por comuna.'}`);
    }, { timeout: 8000, maximumAge: 120000 });
  }

  function mapLabel(name, point, kind, pane) {
    return L.marker(point, {
      pane, keyboard: false, interactive: false,
      icon: L.divIcon({ className: `base-label ${kind}`, html: `<span aria-hidden="true">${esc(name)}</span>`, iconSize: [0, 0] })
    });
  }

  function loadChileMap() {
    if (typeof mapaChileGlutenMap === 'undefined') return false;
    const { countries, lakes, labels } = mapaChileGlutenMap;
    map.createPane('cartografia-chile').style.zIndex = 230;
    const labelPane = map.createPane('rotulos-chile');
    labelPane.style.zIndex = 415;
    labelPane.style.pointerEvents = 'none';
    const renderer = L.canvas({ pane: 'cartografia-chile', padding: 0.25 });
    L.geoJSON(countries, {
      renderer, interactive: false,
      style: feature => ({
        color: feature.properties.chile ? '#849e89' : '#b2bfb2',
        fillColor: feature.properties.chile ? '#e8ede2' : '#f0efe6',
        weight: 1.1, fillOpacity: 1
      })
    }).addTo(map);
    L.geoJSON(lakes, {
      renderer, interactive: false,
      style: { color: '#a7c8d5', fillColor: '#dcecf1', weight: 1, fillOpacity: 1 }
    }).addTo(map);
    const placeLabels = labels.map(([name, point, kind, minimum]) => ({
      marker: mapLabel(name, point, name === 'Chile' ? 'country country-chile' : kind, 'rotulos-chile'),
      kind, name, minimum
    }));
    const refreshLabels = () => {
      const zoom = map.getZoom();
      const compact = map.getSize().x < 520 && zoom < 4.5;
      for (const { marker, kind, name, minimum } of placeLabels) {
        const crowded = compact && (kind === 'ocean' || (kind === 'country' && name !== 'Chile') || ['La Serena', 'Concepción'].includes(name));
        if (!crowded && zoom >= minimum && (kind === 'city' || zoom < overviewZoom)) marker.addTo(map);
        else marker.remove();
      }
    };
    map.on('zoomend resize', refreshLabels);
    refreshLabels();
    map.attributionControl.addAttribution('<a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener noreferrer">Natural Earth</a>');
    return true;
  }

  function loadSantiagoMap() {
    const status = el('map-status');
    if (typeof mapaSantiagoGlutenMap === 'undefined') {
      status.textContent = 'La cartografía no está disponible. Puedes usar los marcadores o la lista.';
      return;
    }
    const { roads, rivers, parks, labels } = mapaSantiagoGlutenMap;
    map.createPane('cartografia').style.zIndex = 250;
    const labelPane = map.createPane('rotulos');
    labelPane.style.zIndex = 420;
    labelPane.style.pointerEvents = 'none';
    const renderer = L.canvas({ pane: 'cartografia', padding: 0.3 });
    const paint = { renderer, interactive: false };
    const localBase = L.layerGroup();
    L.polygon(parks.map(park => [park]), {
      ...paint, stroke: false, fillColor: '#bed6b5', fillOpacity: 0.9
    }).addTo(localBase);
    L.polyline(roads.local, { ...paint, color: '#fffefa', opacity: 0.9, weight: 1.5 }).addTo(localBase);
    L.polyline(rivers, { ...paint, color: '#79b8d3', opacity: 0.95, weight: 5 }).addTo(localBase);
    L.polyline(roads.tertiary, { ...paint, color: '#ffffff', opacity: 1, weight: 2.1 }).addTo(localBase);
    L.polyline(roads.secondary, { ...paint, color: '#f8fbf2', opacity: 1, weight: 2.9 }).addTo(localBase);
    L.polyline(roads.primary, { ...paint, color: '#e2bf79', opacity: 1, weight: 3.3 }).addTo(localBase);
    L.polyline(roads.primary, { ...paint, color: '#fff0bd', opacity: 1, weight: 2.3 }).addTo(localBase);
    L.polyline(roads.motorway, { ...paint, color: '#c48f50', opacity: 1, weight: 4.5 }).addTo(localBase);
    L.polyline(roads.motorway, { ...paint, color: '#f9d698', opacity: 1, weight: 3.4 }).addTo(localBase);

    const localities = Object.entries(puntosComunalesGlutenMap).map(([name, point]) => mapLabel(name, point, 'commune', 'rotulos'));
    L.layerGroup(localities).addTo(localBase);
    const detailLabels = L.layerGroup(labels.map(([name, point, kind]) => mapLabel(name, point, kind, 'rotulos')));
    const refreshLocalMap = () => {
      const zoom = map.getZoom();
      if (zoom >= 9) localBase.addTo(map);
      else localBase.remove();
      if (zoom >= 13) detailLabels.addTo(map);
      else detailLabels.remove();
    };
    map.on('zoomend', refreshLocalMap);
    refreshLocalMap();
    map.attributionControl.addAttribution('© colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>');
  }

  function loadNationalRoads() {
    if (typeof rutasChileGlutenMap === 'undefined') return;
    const pane = map.createPane('rutas-chile');
    pane.style.zIndex = 305;
    pane.style.pointerEvents = 'none';
    const renderer = L.canvas({ pane: 'rutas-chile', padding: 0.2 });
    const roads = L.polyline(rutasChileGlutenMap, {
      renderer, interactive: false, color: '#c78648', opacity: 0.84, weight: 1.4
    });
    const credit = '<a href="https://www.mop.gob.cl/serviciosmop/red-vial-nacional/" target="_blank" rel="noopener noreferrer">Vialidad MOP</a>';
    let shown = false;
    function refreshRoads() {
      const zoom = map.getZoom();
      const visible = zoom < 7 || el('map').dataset.streetDetail !== 'live';
      if (visible) {
        roads.setStyle({ weight: zoom < 7 ? 1.25 : 2 });
      }
      if (visible === shown) return;
      shown = visible;
      if (visible) {
        roads.addTo(map);
        map.attributionControl.addAttribution(credit);
      } else {
        roads.remove();
        map.attributionControl.removeAttribution(credit);
      }
    }
    map.on('zoomend streetdetail', refreshRoads);
    refreshRoads();
  }

  function loadStreetDetail() {
    const status = el('map-status');
    const container = el('map');
    const pane = map.createPane('calles');
    pane.style.zIndex = 280;
    pane.setAttribute('aria-hidden', 'true');
    const credit = '<a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> · © <a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer">OpenMapTiles</a>';
    const offline = 'Sin conexión. Se muestran rutas principales y el detalle local de Santiago.';
    const failed = 'El detalle de calles no está disponible. Se muestra la cartografía local.';
    let layer;
    let timer;

    function useLocal(message) {
      clearTimeout(timer);
      const previous = layer;
      layer = null;
      if (container.dataset.streetDetail === 'live') map.attributionControl.removeAttribution(credit);
      container.dataset.streetDetail = 'offline';
      status.textContent = message;
      map.fire('streetdetail');
      previous?.remove();
    }

    function start() {
      if (!navigator.onLine) {
        useLocal(offline);
        return;
      }
      if (layer) return;
      if (!L.MaplibreGL) {
        useLocal(failed);
        return;
      }

      container.dataset.streetDetail = 'loading';
      status.textContent = 'Cargando el detalle de calles…';
      const next = new L.MaplibreGL({
        pane: 'calles', style: 'https://tiles.openfreemap.org/styles/liberty',
        interactive: false, attributionControl: false, renderWorldCopies: false, fadeDuration: 0
      });
      const remove = next.onRemove;
      next.onRemove = function removeSafely(leafletMap) {
        // Leaflet may remove the layer after its WebGL constructor fails.
        if (this.getMaplibreMap()) remove.call(this, leafletMap);
        else this.getContainer()?.remove();
      };
      layer = next;
      try {
        next.addTo(map);
        const streetMap = next.getMaplibreMap();
        const handleFailure = () => {
          if (layer === next) useLocal(failed);
        };
        timer = setTimeout(handleFailure, 14000);
        streetMap.once('load', () => {
          if (layer !== next) return;
          clearTimeout(timer);
          streetMap.getCanvas().tabIndex = -1;
          container.dataset.streetDetail = 'live';
          map.attributionControl.addAttribution(credit);
          status.textContent = '';
          map.fire('streetdetail');
        });
        streetMap.on('error', event => {
          if (event.error?.name !== 'AbortError'
            && (container.dataset.streetDetail !== 'live' || event.sourceId === 'openmaptiles')) handleFailure();
        });
        streetMap.on('webglcontextlost', handleFailure);
      } catch {
        useLocal(failed);
      }
    }

    window.addEventListener('online', start);
    window.addEventListener('offline', () => useLocal(offline));
    start();
  }

  function updateMapOverview() {
    const wide = map.getZoom() < overviewZoom;
    el('map').dataset.scale = wide ? 'chile' : 'santiago';
    el('map-title').textContent = wide ? 'Mapa de Chile' : 'Mapa de Santiago';
    el('map-country').textContent = wide ? 'Volver a Santiago' : 'Ver Chile';
    if (!wide || !results.length || state.view !== 'map') {
      overviewMarker?.remove();
      return;
    }
    if (!overviewMarker) {
      overviewButton = document.createElement('button');
      overviewButton.type = 'button';
      L.DomEvent.disableClickPropagation(overviewButton);
      overviewButton.addEventListener('click', () => {
        fitMap();
        el('map-country').focus({ preventScroll: true });
      });
      overviewMarker = L.marker([center.lat, center.lng], {
        keyboard: false, interactive: false,
        icon: L.divIcon({ className: 'country-marker', html: overviewButton, iconSize: [0, 0] })
      });
    }
    overviewButton.textContent = `Santiago · ${results.length}`;
    overviewButton.setAttribute('aria-label', `${overviewButton.textContent}. Acercar a los resultados`);
    overviewMarker.addTo(map);
  }

  function initMap() {
    if (!window.L) {
      el('map-status').textContent = 'El mapa no está disponible. Usa «Ver lista» para explorar los locales.';
      return;
    }
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    map = L.map('map', {
      minZoom: 2.5, maxZoom: 17, zoomSnap: 0.5, zoomControl: false, scrollWheelZoom: true, wheelPxPerZoomLevel: 95,
      zoomAnimation: false, fadeAnimation: false, markerZoomAnimation: false,
      inertia: !reducedMotion.matches
    }).setView([center.lat, center.lng], 12);
    reducedMotion.addEventListener('change', event => { map.options.inertia = !event.matches; });
    map.attributionControl.setPrefix(false);
    document.querySelector('.map-credits').append(map.attributionControl.getContainer());
    document.querySelectorAll('.map-controls').forEach(group => { group.hidden = false; });
    new ResizeObserver(() => {
      if (el('map').clientWidth) map.invalidateSize({ pan: false, debounceMoveend: true });
    }).observe(el('map'));
    el('map-country').hidden = !loadChileMap();
    loadSantiagoMap();
    loadNationalRoads();
    map.on('zoomend', syncMarkers);
  }

  function newMarker(key, group, signature) {
    const { venues, keys, point } = group;
    const [v] = venues;
    const grouped = venues.length > 1;
    const kind = offerKind(v);
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.markerKey = key;
    button.dataset.markerVenues = venues.map(v => v.id).join(' ');
    button.classList.toggle('cluster', grouped);
    if (!grouped) button.dataset.offer = kind;
    if (!grouped) button.setAttribute('aria-haspopup', 'dialog');
    const groupLabel = keys.length === 1 ? `locales agrupados en ${v.commune}` : 'locales cercanos';
    button.setAttribute('aria-label', grouped ? `Ver ${venues.length} ${groupLabel}`
      : `Ver ${v.name}, ${v.commune}. ${offerLabel(v)}.${v.pointSource ? '' : ' Ubicación referencial.'}`);
    const symbol = grouped ? venues.length : offerSymbols[kind];
    button.innerHTML = `<span aria-hidden="true">${symbol}${v.pointSource || grouped ? '' : '<sup>~</sup>'}</span>`;
    L.DomEvent.disableClickPropagation(button);
    const marker = L.marker(map.unproject(point), {
      keyboard: false, interactive: false, riseOnHover: false,
      icon: L.divIcon({ className: 'map-marker', html: button, iconSize: [36, 36], iconAnchor: [18, 18] })
    }).addTo(map);
    button.addEventListener('click', () => {
      state.selected = key;
      updateSelection();
      if (grouped) el('selection').querySelector('[data-action="preview"]').focus();
      else {
        showPreview(v, button);
      }
    });
    button.addEventListener('focus', () => {
      marker.setZIndexOffset(2000);
      if (button.matches(':focus-visible')) {
        map.panInside(marker.getLatLng(), { paddingTopLeft: [28, 28], paddingBottomRight: [65, 42], animate: false });
      }
    });
    button.addEventListener('blur', () => marker.setZIndexOffset(state.selected === key ? 1000 : 0));
    return { button, marker, signature, venues, keys };
  }

  function groupMarkers() {
    if (state.view === 'favorites') return [];
    const exact = new Map();
    const visible = new Set(results);
    for (const v of venues) {
      if (!visible.has(v)) continue;
      const key = markerKey(v);
      if (!exact.has(key)) exact.set(key, { keys: [key], venues: [], point: map.project(position(v)) });
      exact.get(key).venues.push(v);
    }
    const groups = [...exact.values()];
    if (map.getZoom() < overviewZoom) return groups;
    // Resolve the closest overlapping pair first, using stable catalog order for ties.
    while (true) {
      let pair;
      let closest = markerSpacing;
      for (let i = 0; i < groups.length; i++) {
        for (let j = i + 1; j < groups.length; j++) {
          const gap = groups[i].point.distanceTo(groups[j].point);
          if (gap < closest) {
            closest = gap;
            pair = [i, j];
          }
        }
      }
      if (!pair) return groups;
      const [i, j] = pair;
      const a = groups[i];
      const b = groups[j];
      const keys = [...a.keys, ...b.keys].sort();
      const point = a.point.multiplyBy(a.keys.length).add(b.point.multiplyBy(b.keys.length)).divideBy(keys.length);
      groups[i] = { keys, point, venues: [...a.venues, ...b.venues] };
      groups.splice(j, 1);
    }
  }

  function syncMarkers() {
    if (!map) return;
    const active = document.activeElement;
    const focus = active?.closest('#selection, .map-marker, .country-marker') && focusReference(active);
    const groups = new Map(groupMarkers().map(group => [group.keys.length === 1 ? group.keys[0] : `near:${group.keys.join('|')}`, group]));
    const signature = group => group.venues.map(v => v.id).join(' ');
    markerById.forEach(({ marker, signature: current }, id) => {
      if (groups.has(id) && signature(groups.get(id)) === current) return;
      marker.remove();
      markerById.delete(id);
    });
    markerByVenue.clear();
    for (const [key, group] of groups) {
      if (!markerById.has(key)) markerById.set(key, newMarker(key, group, signature(group)));
      const marker = markerById.get(key);
      group.venues.forEach(v => markerByVenue.set(v.id, marker));
    }
    if (!markerById.has(state.selected) || map.getZoom() < overviewZoom) state.selected = null;
    updateMapOverview();
    updateSelection();
    if (focus && !focus.node.getClientRects().length) restoreFocus(focus);
  }

  function fitMap() {
    if (!map || state.view !== 'map') return;
    map.invalidateSize({ pan: false });
    if (!results.length) {
      map.setView([center.lat, center.lng], 12, { animate: false });
      return;
    }
    const bounds = L.latLngBounds(results.map(position));
    const maxZoom = results.every(v => v.lat === undefined) ? 13.5 : 15;
    map.fitBounds(bounds, { maxZoom, paddingTopLeft: [30, 32], paddingBottomRight: [62, 40], animate: false });
  }

  const actions = {
    'show-map': () => setView('map'),
    'show-list': () => setView('list'),
    favorites: () => setView('favorites'),
    settings: showSettings,
    filters: showFilters,
    sort: showSort,
    'close-dialog': button => button.closest('dialog').close(),
    preview: button => showPreview(venueById.get(button.dataset.id), button),
    detail: button => showDetail(venueById.get(button.dataset.id)),
    favorite: button => toggleFavorite(venueById.get(button.dataset.id)),
    'copy-preparation': copyPreparation,
    'clear-filters': () => {
      document.querySelector('[data-quick="all"]').focus();
      clearFilters();
    },
    'reset-criteria': () => {
      state.query = '';
      state.sort = 'initial';
      el('search').value = '';
      el('search').focus();
      clearFilters();
    },
    'remove-filter': button => {
      const key = button.dataset.filter;
      const next = button.parentElement.nextElementSibling?.firstElementChild?.dataset.filter
        ?? button.parentElement.previousElementSibling?.firstElementChild?.dataset.filter;
      if (key === 'budget') Object.assign(state.filters, { budgetMin: defaults.budgetMin, budgetMax: defaults.budgetMax, partial: false });
      else state.filters[key] = defaults[key];
      render({ fit: true });
      (el('active-filters').querySelector(`[data-filter="${next}"]`) ?? document.querySelector('[data-action="filters"]')).focus();
      announceResults();
    },
    'undo-favorite': () => {
      if (!removedFavorite) return;
      const v = removedFavorite;
      toggleFavorite(v);
      el('results').querySelector(`[data-action="favorite"][data-id="${v.id}"]`)?.focus();
    },
    'reset-filters': () => {
      const form = el('filter-form');
      for (const key of ['category', 'food', 'distance', 'rating', 'dedicated', 'partial']) {
        if (key === 'dedicated' || key === 'partial') form.elements[key].checked = false;
        else form.elements[key].value = 'all';
      }
      form.elements.budgetMin.value = defaults.budgetMin;
      form.elements.budgetMax.value = defaults.budgetMax;
      validateBudget(form);
      updateFilterPreview(form);
      announce('Selección de filtros limpiada. Pulsa Ver resultados para aplicar.');
    },
    'clear-search': () => {
      state.query = '';
      el('search').value = '';
      render({ fit: true });
      el('search').focus();
      announceResults();
    },
    'close-selection': () => {
      const previous = markerById.get(state.selected);
      state.selected = null;
      updateSelection();
      previous?.button.focus();
    },
    geolocate,
    country: () => {
      if (map.getZoom() < overviewZoom) fitMap();
      else map.fitBounds(chileBounds, { padding: [12, 12], animate: false });
    },
    'pan-map': ({ dataset }) => {
      const step = map.options.keyboardPanDelta;
      const x = Number(dataset.x ?? 0);
      const y = Number(dataset.y ?? 0);
      map.panBy([x * step, y * step], { animate: false });
    },
    'zoom-in': () => map.zoomIn(1, { animate: false }),
    'zoom-out': () => map.zoomOut(1, { animate: false }),
    fit: fitMap
  };

  function searchChanged(event) {
    if (event.isComposing) {
      clearTimeout(resultsTimer);
      return;
    }
    state.query = event.currentTarget.value;
    render({ fit: true });
    announceResults({ delay: 400 });
  }

  el('search').addEventListener('input', searchChanged);
  el('search').addEventListener('compositionend', searchChanged);
  document.addEventListener('click', event => {
    const skip = event.target.closest('[data-skip]');
    if (skip) {
      event.preventDefault();
      if (skip.dataset.skip === 'results') setView('list');
      else if (skip.dataset.skip === 'map' || state.view === 'favorites') setView('map');
      document.querySelector(skip.hash).focus();
      return;
    }
    const button = event.target.closest('button[data-action], button[data-quick]');
    if (!button) return;
    if (button.dataset.quick) {
      const choice = button.dataset.quick;
      if (choice === 'all') {
        clearFilters();
        return;
      }
      if (choice === 'dedicated') state.filters.dedicated = !state.filters.dedicated;
      else state.filters.category = choice;
      render({ fit: true });
      announceResults();
      return;
    }
    actions[button.dataset.action]?.(button);
  });
  document.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.target;
    if (form.id === 'filter-form') {
      const invalidBudget = validateBudget(form);
      if (invalidBudget) {
        invalidBudget.focus();
        return;
      }
      state.filters = draftFilters(form);
      el('dialog').close();
      render({ fit: true });
      announceResults({ prefix: 'Filtros aplicados. ' });
    } else if (form.id === 'sort-form') {
      state.sort = form.elements.sort.value;
      el('dialog').close();
      render();
      announce(`Orden aplicado · ${sortLabels[state.sort]}.`);
    }
  });
  for (const dialog of [el('detail'), el('dialog')]) {
    dialog.addEventListener('close', () => {
      if (document.querySelector('dialog[open]')) return;
      const invoker = dialogInvokers.get(dialog);
      const active = document.activeElement;
      if (invoker && (active === document.body || active === invoker.previousFocus || dialog.contains(active))) {
        restoreFocus(invoker);
      }
      dialogInvokers.delete(dialog);
    });
  }
  el('dialog').addEventListener('input', event => {
    const input = event.target;
    if (input.form?.id !== 'filter-form') return;
    if (input.type === 'range') updateBudgetRange(input);
    updateFilterPreview(input.form);
  });
  el('dialog').addEventListener('change', event => {
    if (event.target.form?.id === 'filter-form') updateFilterPreview(event.target.form);
    if (event.target.id !== 'field-font') return;
    const size = Number(event.target.value);
    setFont(size);
    const saved = saveStorage(fontKey, size);
    announce(saved ? `Tamaño de texto al ${size}%.` : `Tamaño de texto al ${size}% durante esta visita.`);
  });
  el('detail').addEventListener('input', event => {
    if (event.target.id !== 'prep-message') return;
    const whatsapp = event.target.closest('.prep-inquiry').querySelector('a');
    if (!whatsapp) return;
    const url = new URL(whatsapp.href);
    url.searchParams.set('text', event.target.value);
    whatsapp.href = url.href;
  });

  setFont(state.fontSize);
  initMap();
  const narrow = matchMedia('(max-width: 55em)');
  const legend = document.querySelector('.map-legend');
  legend.open = !narrow.matches;
  narrow.addEventListener('change', event => { legend.open = !event.matches; });
  render({ fit: true });
  if (map) loadStreetDetail();
})();
