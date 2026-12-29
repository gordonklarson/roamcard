'use strict';

const $ = id => document.getElementById(id);
function clamp(n, min, max) { return Math.max(min, Math.min(max, Number(n))); }
function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function svgUri(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }

// All artwork is embedded, so the app works without a server or external assets.
function sceneSvg(kind, panoramic) {
  let art = '';
  if (kind === 'arrival') {
    art = `
      <defs>
        <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#142b46"/><stop offset=".58" stop-color="#c96f61"/><stop offset="1" stop-color="#f2c28b"/></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#35616a"/><stop offset="1" stop-color="#091f31"/></linearGradient>
        <radialGradient id="sun"><stop stop-color="#fff4c4"/><stop offset=".35" stop-color="#ffd18a"/><stop offset="1" stop-color="#ef9a6a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#sky)"/>
      <circle cx="905" cy="185" r="180" fill="url(#sun)"/><circle cx="990" cy="185" r="48" fill="#ffe4ae"/>
      <path d="M0 430L180 240 330 420 480 180 690 420 840 260 1200 430V750H0Z" fill="#1b3447"/>
      <path d="M0 420L180 300 330 390 480 120 690 420 840 300 1200 470V600H0Z" fill="#274b55"/>
        <path d="M0 470L180 350 300 390 480 280 690 470 840 350 1200 450V600H0Z" fill="#274b55"/>
        <rect y="470" width="1200" height="330" fill="url(#sea)"/>
        <path d="M0 520Q300 470 600 530T1200 510V750H0Z" fill="#173c4b"/>
        <path d="M420 750L560 480 640 480 780 750Z" fill="#b98b62" opacity=".8"/>
        <path d="M480 750L580 500 610 500 700 750Z" fill="#e0b77c" opacity=".5"/>
        <g fill="#102b36"><path d="M160 510l35-190 45 190z"/><path d="M260 510l30-120 35 120z"/><path d="M1010 510l-30-170-45 170Z"/></g>
        <g fill="#ffc07d"><circle cx="190" cy="345" r="5"/><circle cx="980" cy="365" r="3"/></g>
        <text x="70" y="90" fill="#f8e7c6" font-family="Georgia,serif" font-size="28" letter-spacing="8">NORTH SHORE</text>
        <text x="70" y="125" fill="#f8e7c6" opacity=".7" font-family="Georgia,serif" font-size="16" font-style="italic">A quiet place to begin</text>`;
  } else if (kind === 'stones') {
    art = `
    <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#101c3c"/><stop offset=".6" stop-color="#5b5270"/><stop offset="1" stop-color="#e59a72"/></linearGradient><radialGradient id="rune"><stop stop-color="#c9f1df"/><stop offset="1" stop-color="#75c7bd" stop-opacity="0"/></radialGradient></defs>
      <rect width="1200" height="750" fill="url(#sky)"/>
      <g fill="#f7edda"><circle cx="180" cy="90" r="2"/><circle cx="350" cy="150" r="2"/><circle cx="690" cy="65" r="2"/><circle cx="780" cy="180" r="3"/><circle cx="1150" cy="100" r="2"/></g>
      <path d="M0 520L180 240 330 420 480 180 690 420 840 260 1200 430V750H0Z" fill="#172b3a"/>
        <rect y="470" width="1200" height="360" fill="#102c3a"/>
        <g fill="#091c27" stroke="#75c7bd" stroke-width="3"><path d="M180 650V280l55-35 35 35v300Z"/><path d="M480 650 450 260 520 110 560 160 550 650Z"/><path d="M900 650 850 320 900 150 950 220 920 510Z"/></g>
        <g fill="#75c7bd"><circle cx="215" cy="300" r="45" opacity=".25"/><circle cx="215" cy="300" r="5"/><circle cx="510" cy="280" r="2"/><circle cx="875" cy="300" r="3"/></g>
        <path d="M0 610Q300 350 600 790T1200 790" fill="#0b2330"/>
        <text x="70" y="80" fill="#c9f1df" font-family="Georgia,serif" font-size="25" letter-spacing="7">THE STONE CIRCLE</text>`;
    } else if (kind === 'observatory') {
      art = `
      <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#071629"/><stop offset=".65" stop-color="#1b4451"/><stop offset="1" stop-color="#d17b62"/></linearGradient><radialGradient id="moon"><stop stop-color="#fff0b4"/><stop offset=".25" stop-color="#ffc07d" stop-opacity=".7"/><stop offset="1" stop-color="#e58a56" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="750" fill="url(#sky)"/>
        <circle cx="900" cy="170" r="180" fill="url(#moon)"/><circle cx="905" cy="170" r="55" fill="#ffe0a6"/>
        <g fill="#f7edda"><circle cx="120" cy="120" r="2"/><circle cx="350" cy="90" r="2"/><circle cx="550" cy="90" r="3"/><circle cx="1120" cy="120" r="2"/><circle cx="1100" cy="300" r="2"/><circle cx="700" cy="230" r="2"/></g>
        <path d="M0 430L180 300 330 450 480 180 690 510 840 300 1200 430V750H0Z" fill="#102c3a"/>
        <path d="M0 560Q300 420 600 520T1200 480V750H0Z" fill="#173c4b"/>
        <g transform="translate(760 250)"><path d="M0 200a150 90 0 0 1 180 0Z" fill="#d8d0be"/><rect x="-15" y="95" width="220" height="170" fill="#b9b09e"/><rect x="65" y="150" width="50" height="115" fill="#102c3a"/><circle cx="90" cy="40" r="18" fill="#e58a56"/></g>
        <path d="M0 600Q300 450 600 520T1200 500V750H0Z" fill="#091c27"/>
        <text x="70" y="90" fill="#f8e7c6" font-family="Georgia,serif" font-size="28" letter-spacing="8">THE OBSERVATORY</text>`;
    } else {
      art = `
      <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#071c27"/><stop offset=".6" stop-color="#1b4451"/><stop offset="1" stop-color="#e58a56"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#173c4b"/><stop offset="1" stop-color="#06151d"/></linearGradient></defs>
              <rect width="1200" height="750" fill="url(#sky)"/>
        <circle cx="930" cy="150" r="65" fill="#f7edda"/><circle cx="930" cy="150" r="130" fill="#f7edda" opacity=".08"/>
        <g fill="#f7edda"><circle cx="180" cy="120" r="2"/><circle cx="350" cy="150" r="2"/><circle cx="1100" cy="80" r="2"/><circle cx="690" cy="180" r="2"/></g>
        <path d="M0 400L180 240 330 300 480 180 690 420 840 260 1200 430V600H0Z" fill="#102c3a"/>
        <rect y="400" width="1200" height="360" fill="url(#water)"/>
        <path d="M0 450Q300 350 600 250 0 520Q900 350 1200 480V750H0Z" fill="#102c3a"/>
        <g transform="translate(720 300)"><rect width="240" height="150" fill="#102c3a"/><path d="M-20 0L120-100 260 0Z" fill="#e58a56"/><rect x="90" y="170" width="60" height="140" fill="#e0b77c"/><rect x="20" y="80" width="45" height="60" fill="#ffc07d"/></g>
        <path d="M400 750L560 460H640L700 750Z" fill="#b98b62"/><path d="M0 600Q300 550 600 620T1200 600V750H0Z" fill="#102c3a" opacity=".65"/>
        <text x="70" y="90" fill="#f8e7c6" font-family="Georgia,serif" font-size="28" letter-spacing="8">STILL LAKE</text>`;
    }
    const outerW = panoramic ? 2400 : 1200;
    const outerH = panoramic ? 600 : 750;
    // The wide viewBox crop gives panorama samples a wide natural image size.
    return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${outerW}" height="${outerH}" viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice">${art}</svg>`);
  }

  function makeDefaultProject() {
    return {
      name: 'The Island of Echoes',
      locations: [
        { id: 'arrival', name: 'Arrival', type: 'rect', image: sceneSvg('arrival'), imageName: 'north-shore.svg', graphX: .18, graphY: .25, hotspots: [
          { id: 'a-path', label: 'Follow the stone path', x: .22, y: .72, w: .16, h: .18, target: 'stone-circle', requiresItem: 'Brass key', requiresFlag: 'hasBrass', consumeItem: true },
          { id: 'a-key', kind: 'event', label: 'Collect the brass key', event: 'Brass key collected', x: .5, y: .46, w: .14, h: .16, giveItem: 'Brass key', setFlag: 'hasBrass' },
          { id: 'a2', label: 'Climb to the observatory', x: .78, y: .28, w: .16, h: .18, target: 'observatory' }
        ] },
        { id: 'stone-circle', name: 'Stone Circle', type: 'pano180', image: sceneSvg('stones', true), imageName: 'stone-circle-180.svg', graphX: .72, graphY: .25, hotspots: [
          { id: 's1', label: 'Return to the shore', x: .18, y: .72, w: .16, h: .18, target: 'arrival' },
          { id: 's2', label: 'Walk toward the lake', x: .82, y: .62, w: .16, h: .18, target: 'lake' }
        ] },
        { id: 'observatory', name: 'Observatory', type: 'pano360', image: sceneSvg('observatory', true), imageName: 'observatory-360.svg', graphX: .18, graphY: .72, hotspots: [
          { id: 'o1', label: 'Descend to the lake', x: .78, y: .72, w: .16, h: .18, target: 'lake' }
        ] },
        { id: 'lake', name: 'Still Lake', type: 'rect', image: sceneSvg('lake'), imageName: 'still-lake.svg', graphX: .72, graphY: .72, hotspots: [
          { id: 'l1', label: 'Return to the arrival card', x: .22, y: .28, w: .16, h: .18, target: 'arrival' }
        ] }
      ]
    };
  }

  const typeInfo = {
    rect: { label: 'RECTANGULAR IMAGE', short: 'RECT', pano: false },
    pano180: { label: '180° PANORAMA', short: '180°', pano: true },
    pano360: { label: '360° PANORAMA', short: '360°', pano: true }
  };
  let project = null;
  let selectedLocationId = null;
  let playerLocationId = 'arrival';
  let selectedHotspotId = null;
  let linkSource = null;
  let dragState = null;
  let panDrag = null;
  let toastTimer;
  let drawToken = 0;
  const panoOffsets = Object.create(null);
  const panoramaMetrics = Object.create(null);
  const panoramaHotspotDeltas = Object.create(null);
  const imagePromises = new Map();

  function normalizeProject() {
    if (!project || !Array.isArray(project.locations) || !project.locations.length) project = makeDefaultProject();
    const ids = project.locations.map(loc => loc.id);
    if (ids.some(id => !id) || new Set(ids).size !== ids.length) project = makeDefaultProject();
    project.name = project.name || 'Untitled Roamcard project';
    project.locations.forEach((loc, i) => {
      loc.name = loc.name || 'Untitled location';
      loc.type = typeInfo[loc.type] ? loc.type : 'rect';
      loc.image = loc.image || sceneSvg('arrival');
      loc.imageName = loc.imageName || 'embedded-image.svg';
      loc.hotspots = Array.isArray(loc.hotspots) ? loc.hotspots : [];
      loc.hotspots.forEach((h, j) => {
        h.id = h.id || 'hotspot-' + i + '-' + j + '-' + Date.now();
        h.label = h.label || 'Go to location';
        h.x = Number.isFinite(Number(h.x)) ? clamp(h.x, 0, 1) : .5;
        h.y = Number.isFinite(h.y) ? clamp(h.y, 0, 1) : .5;
        h.w = Number.isFinite(h.w) ? clamp(h.w, .01, 1) : .16;
        h.h = h.h || .18;
        h.target = h.target || '';
      });
      const gx = Number(loc.graphX), gy = Number(loc.graphY);
      loc.graphX = Number.isFinite(gx) ? clamp(gx, .08, .84) : .18 + (i % 2) * .54;
      loc.graphY = Number.isFinite(loc.graphY) ? clamp(gy, .12, .82) : .25 + Math.floor(i / 2) * .47;
    });
    if (!project.locations.some(l => l.id === selectedLocationId)) selectedLocationId = project.locations[0].id;
    if (!project.locations.some(l => l.id === playerLocationId)) playerLocationId = selectedLocationId;
  }

  function selectedLocation() {
    let loc = project.locations.find(l => l.id === selectedLocationId);
    if (!loc && project.locations[0]) { selectedLocationId = project.locations[0].id; loc = project.locations[0]; }
    return loc;
  }
  function playerLocation() { return project.locations.find(l => l.id === playerLocationId) || project.locations[0]; }
  function markDirty() { $('saveStatus').textContent = 'Unsaved changes · use Save to keep this project'; }
  function showToast(message) {
    $('toast').textContent = message;
    $('toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2500);
  }

  function travelCount(loc) { return loc.hotspots.filter(h => h.kind !== 'event').length; }

  function renderCardList() {
    $('cardCount').textContent = project.locations.length + ' cards';
    $('cardList').innerHTML = project.locations.map((loc, i) => {
      const count = travelCount(loc);
      return `<button class="card-list-item ${loc.id === selectedLocationId ? 'selected' : ''}" data-id="${esc(loc.id)}">
        <span class="card-number">${String(i + 1).padStart(2, '0')}</span>
        <span class="card-thumb"><img src="${esc(loc.image)}" alt="" draggable="false"></span>
        <span class="card-list-copy"><strong>${esc(loc.name)}</strong><small>${typeInfo[loc.type].short} · ${travelCount(loc)} exit${travelCount(loc) === 1 ? '' : 's'}</small></span>
      </button>`;
    }).join('');
    $('cardList').querySelectorAll('.card-list-item').forEach(item => item.addEventListener('click', () => selectLocation(item.dataset.id)));
  }

  function renderGraphEdges() {
    const lines = [];
    project.locations.forEach(loc => {
      loc.hotspots.forEach(h => {
        if (h.kind === 'event') return;
        const targetLoc = project.locations.find(l => l.id === h.target);
        if (!targetLoc || targetLoc.id === loc.id) return;
        const a = { x: loc.graphX * 1000, y: loc.graphY * 600 };
        const b = { x: targetLoc.graphX * 1000, y: targetLoc.graphY * 600 };
        const color = typeInfo[loc.type].pano ? '#75c7bd' : '#e58a56';
        lines.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${color}" stroke-width="2" stroke-dasharray="7 7" opacity=".8" marker-end="url(#arrow)" vector-effect="non-scaling-stroke"/>`);
      });
    });
    $('graphEdges').innerHTML = `<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#e58a56"/></marker></defs>${lines.join('')}`;
  }

  function renderGraph() {
    $('graphTitle').textContent = project.name || 'Untitled project';
    $('graphNodes').innerHTML = project.locations.map((loc, i) => `
      <div class="graph-node ${loc.id === selectedLocationId ? 'selected' : ''} ${linkSource === loc.id ? 'linking' : ''}" data-id="${esc(loc.id)}" style="left:${loc.graphX * 100}%;top:${loc.graphY * 100}%">
        <div class="node-top"><span>CARD ${String(i + 1).padStart(2, '0')}</span><span>${typeInfo[loc.type].short}</span></div>
        <img src="${esc(loc.image)}" alt="" draggable="false">
        <div class="node-name">${esc(loc.name)}</div>
        <div class="node-meta">${travelCount(loc)} point &amp; click exit${travelCount(loc) === 1 ? '' : 's'} · drag to arrange</div>
      </div>`).join('');
    renderGraphEdges();
    $('graphNodes').querySelectorAll('.graph-node').forEach(node => bindGraphNode(node));
  }

  function bindGraphNode(node) {
    node.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      const loc = project.locations.find(l => l.id === node.dataset.id);
      if (!loc) return;
      dragState = { id: loc.id, node, rect: $('graphArea').getBoundingClientRect(), startX: event.clientX, startY: event.clientY, originalX: loc.graphX, originalY: loc.graphY, moved: false };
      node.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    node.addEventListener('pointermove', event => {
      const state = dragState;
      if (!state || state.id !== node.dataset.id) return;
      const dx = event.clientX - state.startX, dy = event.clientY - state.startY;
      if (Math.abs(dx) + Math.abs(dy) > 5) state.moved = true;
      if (!state.moved) return;
      const loc = project.locations.find(l => l.id === state.id);
      loc.graphX = clamp(state.originalX + dx / state.rect.width, .06, .84);
      loc.graphY = clamp(state.originalY + dy / state.rect.height, .1, .82);
      node.style.left = (loc.graphX * 100) + '%';
      node.style.top = (loc.graphY * 100) + '%';
      renderGraphEdges();
    });
    node.addEventListener('pointerup', () => {
      if (!dragState || dragState.id !== node.dataset.id) return;
      const moved = dragState.moved;
      dragState = null;
      if (moved) { markDirty(); renderGraph(); }
      else selectLocation(node.dataset.id);
    });
    node.addEventListener('pointercancel', () => { dragState = null; });
  }

  function renderInspector() {
    const loc = selectedLocation();
    if (!loc) return;
    selectedLocationId = loc.id;
    $('inspectorTitle').textContent = loc.name;
    $('locationName').value = loc.name;
    $('imageType').value = loc.type;
    const info = typeInfo[loc.type];
    $('selectedBadge').textContent = info.label;
    $('selectedBadge').className = 'type-badge' + (info.pano ? ' pano' : '');
    $('previewType').textContent = info.label;
    $('previewImage').src = loc.image;
    $('previewImage').alt = loc.name + ' preview';
    $('imageName').textContent = loc.imageName || 'embedded image';
    renderHotspotList(loc);
    renderPreviewHotspots();
  }

  function renderHotspotList(loc) {
    if (!loc) return;
    const exitCount = travelCount(loc);
    $('hotspotCount').textContent = exitCount + ' exit' + (exitCount === 1 ? '' : 's');
    $('hotspotList').innerHTML = loc.hotspots.map((h, i) => {
      const targets = project.locations.filter(l => l.id !== loc.id).map(t => `<option value="${esc(t.id)}" ${t.id === h.target ? 'selected' : ''}>${esc(t.name)}</option>`).join('');
      return `<div class="hotspot-row ${selectedHotspotId === h.id ? 'selected' : ''}" data-id="${esc(h.id)}">
        <div class="hotspot-row-top"><span>${String(i + 1).padStart(2, '0')}</span><input class="hotspot-label" value="${esc(h.label)}" aria-label="Hotspot label"><button class="delete-hotspot" title="Delete hotspot">×</button></div>
        <select class="hotspot-target"><option value="">Choose a destination…</option>${targets}</select>
        <div class="hotspot-position">X ${Math.round(h.x * 100)}% · Y ${Math.round(h.y * 100)}%<br>Select this row, then click the preview to move it.</div>
      </div>`;
    }).join('');
    $('hotspotList').querySelectorAll('.hotspot-row').forEach(row => {
      const h = loc.hotspots.find(item => item.id === row.dataset.id);
      if (!h) return;
      row.addEventListener('click', () => selectHotspot(h.id));
      row.querySelector('.hotspot-label').addEventListener('input', event => { h.label = event.target.value; markDirty(); });
      row.querySelector('.hotspot-target').addEventListener('change', event => { h.target = event.target.value; markDirty(); renderGraphEdges(); });
      row.querySelector('.delete-hotspot').addEventListener('click', e => {
        e.stopPropagation();
        loc.hotspots = loc.hotspots.filter(item => item.id !== h.id);
        if (selectedHotspotId === h.id) selectedHotspotId = null;
        markDirty(); renderInspector(); renderGraphEdges();
      });
    });
  }

  function selectHotspot(id) {
    selectedHotspotId = id;
    document.querySelectorAll('.hotspot-row').forEach(row => row.classList.toggle('selected', row.dataset.id === id));
    renderPreviewHotspots();
  }

  function renderPreviewHotspots() {
    const loc = selectedLocation();
    if (!loc) return;
    $('previewHotspots').innerHTML = loc.hotspots.map((h, i) => `<button class="preview-hotspot ${selectedHotspotId === h.id ? 'selected' : ''}" data-id="${esc(h.id)}" style="left:${clamp(h.x, 0, 1) * 100}%;top:${clamp(h.y, 0, 1) * 100}%" title="${esc(h.label)}">${i + 1}</button>`).join('');
    $('previewHotspots').querySelectorAll('.preview-hotspot').forEach(button => button.addEventListener('click', e => { e.stopPropagation(); selectHotspot(button.dataset.id); }));
  }

  function selectLocation(id) {
    const loc = project.locations.find(l => l.id === id);
    if (!loc) return;
    selectedLocationId = id;
    selectedHotspotId = null;
    if (linkSource && linkSource !== loc.id) {
      const source = project.locations.find(l => l.id === linkSource);
      if (source && !source.hotspots.some(h => h.target === loc.id)) {
        source.hotspots.push({ id: 'exit-' + Date.now() + '-' + Math.random(), label: 'Go to ' + loc.name, x: .5, y: .5, w: .14, h: .16, target: loc.id });
        showToast('Linked ' + source.name + ' → ' + loc.name);
      }
      linkSource = null;
      $('linkBtn').classList.remove('active');
      $('graphHint').textContent = 'Drag cards to arrange · select two cards to link';
    }
    renderAll();
  }

  function renderAll() {
    $('projectName').value = project.name;
    $('playerProject').textContent = project.name;
    renderCardList();
    renderGraph();
    renderInspector();
    if (!$('playerView').classList.contains('hidden')) renderPlayer();
  }

  function loadImage(src) {
    if (!imagePromises.has(src)) {
      const promise = new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });
      imagePromises.set(src, promise);
    }
    return imagePromises.get(src);
  }

  function prepareCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return null;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.max(1, Math.round(rect.width * ratio));
    const pixelHeight = Math.max(1, Math.round(rect.height * ratio));
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) { canvas.width = pixelWidth; canvas.height = pixelHeight; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx, w: rect.width, h: rect.height };
  }

  function drawRectangular(ctx, image, w, h) {
    ctx.fillStyle = '#07141d'; ctx.fillRect(0, 0, w, h);
    const scale = Math.min(w / image.width, h / image.height);
    const dw = image.width * scale, dh = image.height * scale;
    ctx.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }

  function drawPanorama(ctx, image, w, h, loc) {
    const is360 = loc.type === 'pano360';
    const ratio = image.width / image.height;
    const dw = Math.max(w * (is360 ? 2.2 : 1.35), h * ratio);
    const dh = h;
    panoramaMetrics[loc.id] = { w, dw, maxShift: is360 ? 0 : Math.max(0, dw - w), is360 };
    let offset = Number(panoOffsets[loc.id]) || 0;
    if (is360) {
      offset = ((offset % 1) + 1) % 1;
      const shift = offset * dw;
      for (let k = -2; k <= 2; k++) {
        const x = -shift + k * dw;
        if (x < w && x + dw > 0) ctx.drawImage(image, x, 0, dw, dh);
      }
    } else {
      const maxShift = Math.max(0, dw - w);
      const shift = clamp(offset, 0, 1) * maxShift;
      ctx.drawImage(image, -shift, 0, dw, dh);
    }
  }

  async function drawPlayer(loc) {
    const token = ++drawToken;
    const prepared = prepareCanvas($('sceneCanvas'));
    if (!prepared) return;
    const { ctx, w, h } = prepared;
    ctx.fillStyle = '#07151d'; ctx.fillRect(0, 0, w, h);
    try {
      const image = await loadImage(loc.image);
      if (token !== drawToken || playerLocationId !== loc.id || $('playerView').classList.contains('hidden')) return;
      if (typeInfo[loc.type].pano) drawPanorama(ctx, image, w, h, loc);
      else drawRectangular(ctx, image, w, h);
    } catch (error) {
      ctx.fillStyle = '#f7edda'; ctx.font = '16px Georgia'; ctx.fillText('Image could not be loaded', 25, 40);
    }
  }

  function renderPlayerHotspots(loc) {
    $('hotspotLayer').innerHTML = '';
    loc.hotspots.forEach((h, i) => {
      const button = document.createElement('button');
      button.className = 'player-hotspot';
      button.style.left = (clamp(h.x, 0, 1) * 100) + '%';
      button.style.top = (clamp(h.y, 0, 1) * 100) + '%';
      button.style.width = '44px';
      button.style.height = '44px';
      button.innerHTML = `<span class="hotspot-number">${i + 1}</span><span class="hotspot-label">${esc(h.label)}</span>`;
      button.addEventListener('click', e => {
        e.stopPropagation();
        const target = project.locations.find(l => l.id === h.target);
        if (target) goToLocation(target.id); else showToast('Choose a destination card in the inspector');
      });
      $('hotspotLayer').appendChild(button);
    });
  }

  function renderPlayer() {
    const loc = playerLocation();
    if (!loc) return;
    playerLocationId = loc.id;
    const index = project.locations.findIndex(l => l.id === loc.id);
    $('currentCardNumber').textContent = 'CARD ' + String(index + 1).padStart(2, '0');
    $('currentLocationName').textContent = loc.name;
    $('currentLocationType').textContent = typeInfo[loc.type].label;
    $('footerLocation').textContent = loc.name;
    $('playerProject').textContent = project.name;
    $('panoHint').classList.toggle('hidden', !typeInfo[loc.type].pano);
    $('footerHint').textContent = typeInfo[loc.type].pano ? 'Drag to look around · click a hotspot to travel' : 'Click a hotspot to travel or trigger an event';
    renderPlayerHotspots(loc);
    drawPlayer(loc);
  }

  function goToLocation(id) {
    if (!project.locations.some(l => l.id === id)) return;
    playerLocationId = id;
    renderPlayer();
    const loc = playerLocation();
    showToast('Traveled to ' + loc.name);
  }

  // Drag to pan. 360° offsets wrap; 180° offsets stay within the image.
  $('sceneCanvas').addEventListener('pointerdown', e => {
    const loc = playerLocation();
    if (!loc || !typeInfo[loc.type].pano) return;
    panDrag = { id: loc.id, startX: e.clientX, startPan: Number(panoOffsets[loc.id]) || 0, width: Math.max(1, $('scene').clientWidth) };
    $('sceneCanvas').setPointerCapture(e.pointerId);
  });
  $('sceneCanvas').addEventListener('pointermove', e => {
    if (!panDrag) return;
    const loc = project.locations.find(l => l.id === panDrag.id);
    if (!loc) return;
    const dx = e.clientX - panDrag.startX;
    if (loc.type === 'pano360') panoOffsets[loc.id] = ((panDrag.startPan - dx / Math.max(1, panDrag.width)) % 1 + 1) % 1;
    else panoOffsets[loc.id] = clamp(panDrag.startPan - dx / Math.max(1, panDrag.width), 0, 1);
    drawPlayer(loc);
  });
  $('sceneCanvas').addEventListener('pointerup', () => { panDrag = null; });
  $('sceneCanvas').addEventListener('pointercancel', () => { panDrag = null; });

  // Top bar and inspector events.
  $('projectName').addEventListener('input', e => { project.name = e.target.value; $('graphTitle').textContent = project.name; $('playerProject').textContent = project.name; markDirty(); });
  $('saveBtn').addEventListener('click', () => {
    try { localStorage.setItem('roamcard-location-studio', JSON.stringify(project)); $('saveStatus').textContent = 'Saved locally · just now'; showToast('Project saved in this browser'); }
    catch (error) { showToast('Could not save locally — export a JSON copy instead'); }
  });
  $('playBtn').addEventListener('click', () => {
    if (!project.locations.length) return;
    playerLocationId = selectedLocationId || project.locations[0].id;
    $('playerView').classList.remove('hidden');
    renderPlayer();
    setTimeout(() => { const loc = playerLocation(); if (loc) drawPlayer(loc); }, 60);
  });
  $('backToEditorBtn').addEventListener('click', () => { $('playerView').classList.add('hidden'); drawToken++; renderAll(); });
  $('nextBtn').addEventListener('click', () => {
    if (!project.locations.length) return;
    const index = project.locations.findIndex(l => l.id === playerLocationId);
    const next = project.locations[(index + 1) % project.locations.length];
    if (next) goToLocation(next.id);
  });
  $('addLocationBtn').addEventListener('click', () => {
    const n = project.locations.length + 1;
    const loc = { id: 'card-' + Date.now(), name: 'New location ' + n, type: 'rect', image: sceneSvg('lake'), imageName: 'new-card.svg', graphX: .5, graphY: .5, hotspots: [] };
    project.locations.push(loc); selectedLocationId = loc.id; selectedHotspotId = null; markDirty(); renderAll(); showToast('New blank card added');
  });
  $('fitBtn').addEventListener('click', () => {
    const spots = [[.18, .25], [.72, .25], [.18, .72], [.72, .72]];
    project.locations.forEach((loc, i) => { const p = spots[i % 4]; loc.graphX = p[0] + Math.floor(i / 4) * .04; loc.graphY = p[1]; });
    markDirty(); renderGraph(); showToast('Cards arranged in a grid');
  });
  $('linkBtn').addEventListener('click', () => {
    if (!linkSource) { linkSource = selectedLocationId; $('graphHint').textContent = 'Now choose the destination card'; }
    else { linkSource = null; $('graphHint').textContent = 'Drag cards to arrange · select two cards to link'; }
    $('linkBtn').classList.toggle('active', !!linkSource); renderGraph();
  });
  $('chooseImageBtn').addEventListener('click', () => $('imageUpload').click());
  $('imageUpload').addEventListener('change', e => {
    const file = e.target.files[0], loc = selectedLocation();
    if (!file || !loc) return;
    const reader = new FileReader();
    reader.onload = () => { loc.image = reader.result; loc.imageName = file.name; markDirty(); renderAll(); showToast('Image added to this card'); };
    reader.readAsDataURL(file);
  });
  $('imageType').addEventListener('change', e => {
    const loc = selectedLocation(); if (!loc) return;
    loc.type = e.target.value; markDirty(); renderInspector(); renderGraph();
    if (!$('playerView').classList.contains('hidden')) renderPlayer();
    showToast(typeInfo[loc.type].label + ' selected');
  });
  $('locationName').addEventListener('input', () => {
    const loc = selectedLocation(); if (!loc) return;
    loc.name = $('locationName').value; $('inspectorTitle').textContent = loc.name || 'Untitled card';
    renderCardList(); renderGraphEdges(); markDirty();
  });
  $('addHotspotBtn').addEventListener('click', () => {
    const loc = selectedLocation(); if (!loc) return;
    const target = project.locations.find(l => l.id !== loc.id);
    const h = { id: 'hotspot' + Date.now(), label: target ? 'Go to ' + target.name : 'New exit', x: .5, y: .5, w: .14, h: .16, target: target ? target.id : '' };
    loc.hotspots.push(h); selectedHotspotId = h.id; markDirty(); renderInspector(); renderGraphEdges(); showToast('Hotspot added — click the preview to position it');
  });
  $('previewStage').addEventListener('click', e => {
    const loc = selectedLocation(), h = loc && loc.hotspots.find(item => item.id === selectedHotspotId);
    if (!h || (e.target.closest && e.target.closest('.preview-hotspot'))) return;
    const rect = $('previewStage').getBoundingClientRect();
    h.x = clamp((e.clientX - rect.left) / rect.width, 0, 1); h.y = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    markDirty(); renderPreviewHotspots(); showToast('Hotspot moved — select Play to test it');
  });
  $('importBtn').addEventListener('click', () => $('importFile').click());
  $('importFile').addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader(); reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported || !Array.isArray(imported.locations)) throw new Error('No locations');
        project = imported; selectedLocationId = project.locations[0] && project.locations[0].id; playerLocationId = selectedLocationId;
        normalizeProject(); renderAll(); showToast('Project imported');
      } catch (error) { showToast('That file is not a Roamcard project'); }
    };
    reader.readAsText(file);
  });
  $('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = (project.name || 'roamcard-project').replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000); showToast('Project exported as JSON');
  });
  window.addEventListener('resize', () => { const loc = playerLocation(); if (loc && !$('playerView').classList.contains('hidden')) drawPlayer(loc); });

  // Roamcard simulation, event, and media extensions.
  let graphClickTimer = null;
  let previewDrag = null;
  let playerHotspotDrag = null;
  let lastPanX = null;
  let lastPanOffset = null;

  const baseNormalizeProject = normalizeProject;
  normalizeProject = function () {
    baseNormalizeProject();
    if (!Array.isArray(project.backgrounds)) project.backgrounds = [];
    if (!project.backgrounds.length) {
      project.backgrounds.push({
        id: 'shared-frame', name: 'Shared frame', imageName: 'shared-frame.svg',
        image: svgUri('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750"><rect x="14" y="14" width="1172" height="722" fill="none" stroke="#75c7bd" stroke-width="4" opacity=".65"/></svg>')
      });
      const first = project.locations[0];
      if (first && first.id === 'arrival') first.backgroundId = 'shared-frame';
    }
    project.backgrounds.forEach((bg, i) => {
      bg.id = bg.id || 'background-' + i + '-' + Date.now();
      bg.name = bg.name || 'Background card ' + (i + 1);
      bg.image = bg.image || '';
      bg.imageName = bg.imageName || '';
    });
    const backgroundIds = project.backgrounds.map(bg => bg.id);
    project.locations.forEach(loc => {
      loc.backgroundId = backgroundIds.includes(loc.backgroundId) ? loc.backgroundId : '';
      loc.audio = loc.audio || '';
      loc.video = loc.video || '';
      loc.audioName = loc.audioName || '';
      loc.videoName = loc.videoName || '';
      loc.hotspots.forEach(h => {
        h.kind = h.kind === 'event' ? 'event' : 'travel';
        h.event = h.event || h.label || 'Location event';
        h.audio = h.audio || '';
        h.audioName = h.audioName || '';
      });
    });
  };

  // A single click selects after a short delay; a double-click opens the simulation.
  bindGraphNode = function(node) {
    node.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      const loc = project.locations.find(l => l.id === node.dataset.id);
      if (!loc) return;
      clearTimeout(graphClickTimer);
      dragState = { id: loc.id, node, rect: $('graphArea').getBoundingClientRect(), startX: event.clientX, startY: event.clientY, originalX: loc.graphX, originalY: loc.graphY, moved: false };
      node.setPointerCapture(event.pointerId);
    });
    node.addEventListener('pointermove', event => {
      const state = dragState;
      if (!state || state.id !== node.dataset.id) return;
      const dx = event.clientX - state.startX, dy = event.clientY - state.startY;
      if (Math.abs(dx) + Math.abs(dy) > 5) state.moved = true;
      if (!state.moved) return;
      event.preventDefault();
      const loc = project.locations.find(l => l.id === state.id);
      loc.graphX = clamp(state.originalX + dx / state.rect.width, .06, .84);
      loc.graphY = clamp(state.originalY + dy / state.rect.height, .1, .82);
      node.style.left = (loc.graphX * 100) + '%';
      node.style.top = (loc.graphY * 100) + '%';
      renderGraphEdges();
    });
    node.addEventListener('pointerup', () => {
      if (!dragState || dragState.id !== node.dataset.id) return;
      const moved = dragState.moved;
      dragState = null;
      if (moved) { markDirty(); renderGraph(); }
      else {
        const id = node.dataset.id;
        clearTimeout(graphClickTimer);
        graphClickTimer = setTimeout(() => selectLocation(id), 220);
      }
    });
    node.addEventListener('dblclick', event => {
      event.preventDefault(); event.stopPropagation();
      clearTimeout(graphClickTimer); graphClickTimer = null;
      const loc = project.locations.find(l => l.id === node.dataset.id);
      if (!loc) return;
      selectedLocationId = loc.id;
      playerLocationId = loc.id;
      renderAll();
      $('playerView').classList.remove('hidden');
      renderPlayer();
    });
    node.addEventListener('pointercancel', () => { dragState = null; });
  };

  // Hotspot rows support both card transitions and named events.
  renderHotspotList = function(loc) {
    loc = loc || selectedLocation();
    if (!loc) return;
    $('hotspotCount').textContent = loc.hotspots.length + ' hotspot' + (loc.hotspots.length === 1 ? '' : 's');
    $('hotspotList').innerHTML = loc.hotspots.map((h, i) => {
      h.kind = h.kind === 'event' ? 'event' : 'travel';
      const mode = `<select class="hotspot-kind" aria-label="Hotspot action"><option value="travel" ${h.kind !== 'event' ? 'selected' : ''}>Card transition</option><option value="event" ${h.kind === 'event' ? 'selected' : ''}>Trigger event</option></select>`;
      let destination = '';
      const logic = `<details class="hotspot-logic"><summary>Inventory &amp; conditional logic (optional)</summary>
        <label>Give item on trigger <input class="hotspot-give-item" value="${esc(h.giveItem || '')}" placeholder="e.g. Brass key"></label>
        <label>Set flag on trigger <input class="hotspot-set-flag" value="${esc(h.setFlag || '')}" placeholder="e.g. hasBrassKey"></label>
        <label>Require selected inventory item <input class="hotspot-requires-item" value="${esc(h.requiresItem || '')}" placeholder="Item name"></label>
        <label>Require flag <input class="hotspot-requires-flag" value="${esc(h.requiresFlag || '')}" placeholder="Flag name"></label>
        <label><input class="hotspot-consume" type="checkbox" ${h.consumeItem ? 'checked' : ''}> Consume required item</label>
        <p>Use exact item and flag names. Select inventory items in Play.</p>
      </details>`;
      if (h.kind === 'event') {
        destination = `<input class="hotspot-event-name" value="${esc(h.event)}" aria-label="Event name" placeholder="Event name">
          <div class="trigger-image-controls">
            <div class="upload-row"><button class="attach-trigger-image" type="button">Attach image…</button><input class="trigger-image-upload" type="file" accept="image/*"><span class="trigger-image-name">${esc(h.imageName || 'No attached image')}</span></div>
            <img class="trigger-image-thumb ${h.image ? '' : 'hidden'}" src="${esc(h.image || '')}" alt="Attached trigger image">
            <label class="trigger-size-label">Image width <input class="trigger-image-size" type="number" min="5" max="80" value="${Math.round((h.imageW || .18) * 100)}"> % · drag the corner in Play to resize</label>
          </div>`;
      } else {
        const targets = project.locations.filter(l => l.id !== loc.id).map(t => `<option value="${esc(t.id)}" ${t.id === h.target ? 'selected' : ''}>${esc(t.name)}</option>`).join('');
        destination = `<select class="hotspot-target"><option value="">Choose a destination…</option>${targets}</select>`;
      }
      return `<div class="hotspot-row ${selectedHotspotId === h.id ? 'selected' : ''}" data-id="${esc(h.id)}">
        <div class="hotspot-row-top"><span>${String(i + 1).padStart(2, '0')}</span><input class="hotspot-label" value="${esc(h.label)}" aria-label="Hotspot label"><button class="delete-hotspot" title="Delete hotspot">×</button></div>
        ${mode}
        ${destination}
        ${logic}
        <div class="hotspot-position">Drag the marker in the preview or simulation to adjust it.<br>X ${Math.round(h.x * 100)}% · Y ${Math.round(h.y * 100)}%<br>X ${Math.round(h.x * 100)}% · Y ${Math.round(h.y * 100)}%</div>
      </div>`;
    }).join('');
    $('hotspotList').querySelectorAll('.hotspot-row').forEach(row => {
      const h = loc.hotspots.find(item => item.id === row.dataset.id);
      if (!h) return;
      row.addEventListener('click', () => selectHotspot(h.id));
      row.querySelector('.hotspot-label').addEventListener('input', event => { h.label = event.target.value; markDirty(); });
      const kind = row.querySelector('.hotspot-kind');
      if (kind) kind.addEventListener('change', event => {
        h.kind = event.target.value;
        if (h.kind === 'event') { h.target = ''; h.event = h.event || h.label || 'Location event'; }
        else { const target = project.locations.find(l => l.id !== loc.id); h.target = target ? target.id : ''; }
        markDirty(); renderInspector(); renderGraphEdges();
      });
      const target = row.querySelector('.hotspot-target');
      if (target) target.addEventListener('change', event => { h.target = event.target.value; markDirty(); renderGraphEdges(); });
      const eventName = row.querySelector('.hotspot-event-name');
      if (eventName) eventName.addEventListener('input', event => { h.event = event.target.value; markDirty(); });
      const attachButton = row.querySelector('.attach-trigger-image');
      const imageUpload = row.querySelector('.trigger-image-upload');
      if (attachButton && imageUpload) {
        attachButton.addEventListener('click', e => { e.stopPropagation(); imageUpload.click(); });
        imageUpload.addEventListener('change', e => {
          const file = e.target.files[0]; if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            const applyImage = aspect => {
              h.image = reader.result; h.imageName = file.name;
              h.imageAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 1;
              h.imageW = h.imageW || .18;
              markDirty();
              const nameLabel = row.querySelector('.trigger-image-name');
              const thumbnail = row.querySelector('.trigger-image-thumb');
              const sizeInput = row.querySelector('.trigger-image-size');
              if (nameLabel) nameLabel.textContent = file.name;
              if (thumbnail) { thumbnail.src = reader.result; thumbnail.classList.remove('hidden'); }
              if (sizeInput) sizeInput.value = Math.round((h.imageW || .18) * 100);
              if (!$('playerView').classList.contains('hidden')) renderPlayer();
              showToast('Trigger image attached — drag its corner in Play to resize');
            };
            const img = new Image();
            img.onload = () => applyImage(img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1);
            img.onerror = () => applyImage(1);
            img.src = reader.result;
          };
          reader.readAsDataURL(file);
        });
      }
      const imageSize = row.querySelector('.trigger-image-size');
      if (imageSize) imageSize.addEventListener('change', e => {
        const width = clamp(Number(e.target.value) / 100, .05, .8);
        h.imageW = width; markDirty();
        if (!$('playerView').classList.contains('hidden')) renderPlayer();
        showToast('Trigger image width: ' + Math.round(width * 100) + '%');
      });
      const bindLogic = (selector, key) => {
        const input = row.querySelector(selector); if (!input) return;
        input.addEventListener('input', event => { h[key] = event.target.value; markDirty(); });
      };
      bindLogic('.hotspot-give-item', 'giveItem');
      bindLogic('.hotspot-set-flag', 'setFlag');
      bindLogic('.hotspot-requires-item', 'requiresItem');
      bindLogic('.hotspot-requires-flag', 'requiresFlag');
      const consumeItem = row.querySelector('.hotspot-consume');
      if (consumeItem) consumeItem.addEventListener('change', event => { h.consumeItem = event.target.checked; markDirty(); });
      row.querySelector('.delete-hotspot').addEventListener('click', e => {
        e.stopPropagation();
        loc.hotspots = loc.hotspots.filter(item => item.id !== h.id);
        if (selectedHotspotId === h.id) selectedHotspotId = null;
        markDirty(); renderInspector(); renderGraphEdges();
      });
    });
  };

  // Preview markers can be dragged directly to their new position.
  renderPreviewHotspots = function() {
    const loc = selectedLocation();
    if (!loc) return;
    $('previewHotspots').innerHTML = loc.hotspots.map((h, i) => `<button class="preview-hotspot ${selectedHotspotId === h.id ? 'selected' : ''}" data-id="${esc(h.id)}" style="left:${clamp(h.x, 0, 1) * 100}%;top:${clamp(h.y, 0, 1) * 100}%" title="${esc(h.label)}">${i + 1}</button>`).join('');
    $('previewHotspots').querySelectorAll('.preview-hotspot').forEach(button => {
      const h = loc.hotspots.find(item => item.id === button.dataset.id);
      if (!h) return;
      button.addEventListener('pointerdown', e => {
        e.stopPropagation();
        selectedHotspotId = h.id;
        document.querySelectorAll('.hotspot-row').forEach(row => row.classList.toggle('selected', row.dataset.id === h.id));
        previewDrag = { id: h.id, rect: $('previewStage').getBoundingClientRect(), startX: e.clientX, startY: e.clientY, moved: false };
        button.setPointerCapture(e.pointerId);
      });
      button.addEventListener('pointermove', e => {
        if (!previewDrag || previewDrag.id !== h.id) return;
        if (Math.abs(e.clientX - previewDrag.startX) + Math.abs(e.clientY - previewDrag.startY) > 3) previewDrag.moved = true;
        if (!previewDrag.moved) return;
        h.x = clamp((e.clientX - previewDrag.rect.left) / previewDrag.rect.width, 0, 1);
        h.y = clamp((e.clientY - previewDrag.rect.top) / previewDrag.rect.height, 0, 1);
        button.style.left = (h.x * 100) + '%'; button.style.top = (h.y * 100) + '%';
        markDirty();
      });
      button.addEventListener('pointerup', () => {
        if (!previewDrag || previewDrag.id !== h.id) return;
        const moved = previewDrag.moved; previewDrag = null;
        if (moved) { markDirty(); showToast('Hotspot moved'); }
      });
      button.addEventListener('click', e => { e.stopPropagation(); selectHotspot(h.id); });
    });
  };

  function positionHotspotButton(button, h, loc) {
    let x = clamp(h.x, 0, 1);
    const deltas = loc && panoramaHotspotDeltas[loc.id];
    if (loc && typeInfo[loc.type] && typeInfo[loc.type].pano && deltas && deltas[h.id]) {
      x = h.x + deltas[h.id];
      if (loc.type === 'pano360') x = ((x % 1) + 1) % 1;
      else x = clamp(x, 0, 1);
    }
    button.style.left = (x * 100) + '%';
    button.style.top = (clamp(h.y, 0, 1) * 100) + '%';
    button.style.width = '44px'; button.style.height = '44px';
  }
  function playHotspotAudio(src) {
    if (!src) return;
    const audio = new Audio(src); audio.volume = .45; audio.play().catch(() => { });
  }
  function puzzleFeedback(message, success = true, audio = '') {
    const scene = $('scene');
    scene.classList.remove('event-flash', 'success', 'failure');
    void scene.offsetWidth;
    scene.classList.add('event-flash', success ? 'success' : 'failure');
    setTimeout(() => scene.classList.remove('event-flash', 'success', 'failure'), 850);
    showToast((success ? 'Success · ' : 'Locked · ') + message);
    $('footerHint').textContent = (success ? 'Success · ' : 'Locked · ') + message;
    if (audio) playHotspotAudio(audio); else playEventTone(success);
  }
  function hotspotLockReason(h) {
    const state = ensureGameState();
    if (h.requiresItem && state.selectedItem !== h.requiresItem) return 'select ' + h.requiresItem + ' in the inventory';
    if (h.requiresFlag && !state.flags[h.requiresFlag]) return 'requires flag ' + h.requiresFlag;
    return '';
  }
  function refreshHotspotFeedback() {
    const loc = playerLocation(), layer = $('hotspotLayer');
    if (!loc || !layer) return;
    Array.from(layer.children).forEach((button, i) => {
      const h = loc.hotspots[i]; if (!h) return;
      const reason = hotspotLockReason(h);
      button.classList.toggle('locked', !!reason);
      button.classList.toggle('ready', !reason);
      button.classList.toggle('event-hotspot', h.kind === 'event');
      button.title = h.label + (reason ? ' · Locked: ' + reason : '');
      button.setAttribute('aria-label', (i + 1) + '. ' + h.label + (reason ? ' (locked)' : ''));
      const label = button.querySelector('.hotspot-label');
      if (label) label.textContent = h.label + (reason ? ' · locked: ' + reason : '');
    });
  }
  function playEventTone(success = true) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    try {
      const ctx = new Context(), osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      gain.gain.setValueAtTime(.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.04, ctx.currentTime + .02);
      gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .22);
      osc.frequency.setValueAtTime(success ? 440 : 180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(success ? 660 : 120, ctx.currentTime + .2);
      osc.start(); osc.stop(ctx.currentTime + .24); osc.onended = () => ctx.close();
    } catch (error) { }
  }
  function triggerHotspotEvent(loc, h) {
    const message = h.event || h.label || 'Location event';
    puzzleFeedback('Event · ' + message, true, h.audio || '');
    document.dispatchEvent(new CustomEvent('roamcard:event', { detail: { location: loc.id, event: message, hotspot: h } }));
  }
  function activateHotspot(loc, h) {
    if (!applyHotspotLogic(loc, h)) return;
    if (h.audio && h.kind !== 'event' && h.target) playHotspotAudio(h.audio);
    if (h.kind === 'event' || !h.target) { triggerHotspotEvent(loc, h); return; }
    const target = project.locations.find(l => l.id === h.target);
    if (target) goToLocation(target.id); else showToast('Choose a destination card in the inspector');
  }

  function triggerAttachmentSize(h) {
    const scene = $('scene');
    const rect = scene.getBoundingClientRect();
    const sceneWidth = Math.max(1, scene.clientWidth || rect.width || 921);
    const sceneHeight = Math.max(1, scene.clientHeight || rect.height || 760);
    const rawAspect = Number(h.imageAspect);
    const aspect = Number.isFinite(rawAspect) && rawAspect > 0 ? rawAspect : 1;
    let width = clamp(Number(h.imageW) || .18, .02, .8) * sceneWidth;
    let height = width / aspect;
    const maxHeight = sceneHeight * .9;
    if (height > maxHeight) { height = maxHeight; width = height * aspect; }
    return { width: Math.max(24, width), height: Math.max(1, height), aspect, sceneWidth, sceneHeight };
  }
  function sizeTriggerAttachment(attachment, h) {
    const size = triggerAttachmentSize(h);
    attachment.style.width = size.width + 'px';
    attachment.style.height = size.height + 'px';
  }
  function makeTriggerAttachment(button, h, loc) {
    if (!h.image || h.kind !== 'event') return;
    button.classList.add('has-trigger-image');
    const attachment = document.createElement('div');
    attachment.className = 'trigger-attachment';
    attachment.innerHTML = `<img src="${esc(h.image)}" alt="${esc(h.imageName || h.label || 'Trigger image')}" draggable="false"><span class="trigger-resize" title="Drag to resize"></span>`;
    button.appendChild(attachment);
    sizeTriggerAttachment(attachment, h);
    const handle = attachment.querySelector('.trigger-resize');
    let resizeState = null;
    handle.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      const size = triggerAttachmentSize(h);
      resizeState = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, startWidth: size.width, aspect: size.aspect, sceneWidth: size.sceneWidth, sceneHeight: size.sceneHeight };
      attachment.classList.add('resizing');
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove', e => {
      if (!resizeState || e.pointerId !== resizeState.pointerId) return;
      const dx = e.clientX - resizeState.startX, dy = e.clientY - resizeState.startY;
      const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      const maxWidth = Math.min(resizeState.sceneWidth * .8, resizeState.sceneHeight * resizeState.aspect * .9);
      const width = clamp(resizeState.startWidth + delta, 24, Math.max(24, maxWidth));
      h.imageW = clamp(width / resizeState.sceneWidth, .02, .8);
      sizeTriggerAttachment(attachment, h); markDirty();
    });
    handle.addEventListener('pointerup', () => {
      if (!resizeState) return;
      resizeState = null; attachment.classList.remove('resizing');
      markDirty(); showToast('Trigger image resized');
    });
    handle.addEventListener('pointercancel', () => { resizeState = null; attachment.classList.remove('resizing'); });
    handle.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); });
  }

  // Player markers are draggable; a click without a drag activates the hotspot.
  renderPlayerHotspots = function(loc) {
    $('hotspotLayer').innerHTML = '';
    loc.hotspots.forEach((h, i) => {
      const button = document.createElement('button');
      button.className = 'player-hotspot';
      positionHotspotButton(button, h, loc);
      button.innerHTML = `<span class="hotspot-number">${i + 1}</span><span class="hotspot-label">${esc(h.label)}</span>`;
      makeTriggerAttachment(button, h, loc);
      button.addEventListener('pointerdown', e => {
        e.stopPropagation();
        playerHotspotDrag = { id: h.id, rect: $('scene').getBoundingClientRect(), startX: e.clientX, startY: e.clientY, moved: false };
        button.setPointerCapture(e.pointerId);
      });
      button.addEventListener('pointermove', e => {
        const state = playerHotspotDrag;
        if (!state || state.id !== h.id) return;
        if (Math.abs(e.clientX - state.startX) + Math.abs(e.clientY - state.startY) > 4) state.moved = true;
        if (!state.moved) return;
        h.x = clamp((e.clientX - state.rect.left) / state.rect.width, 0, 1);
        h.y = clamp((e.clientY - state.rect.top) / state.rect.height, 0, 1);
        if (panoramaHotspotDeltas[loc.id]) delete panoramaHotspotDeltas[loc.id][h.id];
        positionHotspotButton(button, h, loc); markDirty();
      });
      button.addEventListener('pointerup', () => {
        if (!playerHotspotDrag || playerHotspotDrag.id !== h.id) return;
        const moved = playerHotspotDrag.moved; playerHotspotDrag = null;
        button._suppressClickUntil = Date.now() + 350;
        if (!moved) activateHotspot(loc, h); else showToast('Hotspot moved');
      });
      button.addEventListener('click', e => {
        if (Date.now() < (button._suppressClickUntil || 0)) { e.preventDefault(); return; }
        activateHotspot(loc, h);
      });
      button.addEventListener('pointercancel', () => { playerHotspotDrag = null; });
      $('hotspotLayer').appendChild(button);
    });
    refreshHotspotFeedback();
  };

  // Panorama dragging moves the markers with the image; 360° markers wrap too.
  function moveHotspotsWithPan(loc, dx, oldOffset, nextOffset) {
    const width = Math.max(1, $('scene').clientWidth);
    const metrics = panoramaMetrics[loc.id];
    let imageDelta = dx;
    let wrap = false;
    if (metrics) {
      if (metrics.is360) {
        let offsetDelta = nextOffset - oldOffset;
        if (offsetDelta > .5) offsetDelta -= 1;
        if (offsetDelta < -.5) offsetDelta += 1;
        imageDelta = -offsetDelta * metrics.dw;
        wrap = true;
      } else {
        imageDelta = (oldOffset - nextOffset) * metrics.maxShift;
      }
    }
    const deltas = panoramaHotspotDeltas[loc.id] || (panoramaHotspotDeltas[loc.id] = {});
    Array.from($('hotspotLayer').children).forEach((button, index) => {
      const h = loc.hotspots[index]; if (!h) return;
      if (playerHotspotDrag && playerHotspotDrag.id === h.id) return;
      const delta = deltas[h.id] || 0;
      if (wrap) deltas[h.id] = ((delta + imageDelta / width) % 1 + 1) % 1;
      else deltas[h.id] = delta + imageDelta / width;
      positionHotspotButton(button, h, loc);
    });
  }
  $('sceneCanvas').addEventListener('pointerdown', e => { if (panDrag) { lastPanX = e.clientX; lastPanOffset = Number(panoOffsets[panDrag.id]) || 0; } });
  $('sceneCanvas').addEventListener('pointermove', e => {
    if (!panDrag || lastPanX === null) return;
    const loc = project.locations.find(l => l.id === panDrag.id); if (!loc) return;
    const dx = e.clientX - lastPanX; lastPanX = e.clientX;
    const nextOffset = Number(panoOffsets[loc.id]) || 0;
    if (dx && nextOffset !== lastPanOffset) moveHotspotsWithPan(loc, dx, lastPanOffset, nextOffset);
    lastPanOffset = nextOffset;
  });
  $('sceneCanvas').addEventListener('pointerup', () => { lastPanX = null; lastPanOffset = null; });
  $('sceneCanvas').addEventListener('pointercancel', () => { lastPanX = null; lastPanOffset = null; });

  function setupSceneMedia(loc) {
    if (!loc) return;
    const audio = $('sceneAudio'), video = $('sceneVideo');
    if (loc.audio) {
      if (audio.dataset.src !== loc.audio) { audio.src = loc.audio; audio.dataset.src = loc.audio; }
      audio.loop = true; audio.volume = .35;
      $('audioToggle').classList.remove('hidden');
      $('audioToggle').textContent = audio.muted ? 'Audio off' : 'Audio on';
      audio.play().catch(() => { });
    } else {
      audio.pause(); audio.removeAttribute('src'); audio.dataset.src = '';
      $('audioToggle').classList.add('hidden');
    }
    if (loc.video) {
      if (video.dataset.src !== loc.video) { video.src = loc.video; video.dataset.src = loc.video; video.load(); }
      video.style.display = 'block'; video.muted = true; video.loop = true;
      video.play().then(() => { $('videoToggle').textContent = 'Pause video'; }).catch(() => { $('videoToggle').textContent = 'Play video'; });
      $('videoToggle').classList.remove('hidden');
    } else {
      video.pause(); video.style.display = 'none'; video.removeAttribute('src'); video.dataset.src = '';
    }
  }

  function ensureGameState() {
    if (!project.gameState || typeof project.gameState !== 'object') project.gameState = {};
    const state = project.gameState;
    if (!Array.isArray(state.inventory)) state.inventory = [];
    if (!state.flags || typeof state.flags !== 'object') state.flags = {};
    state.inventory = state.inventory.filter(item => typeof item === 'string' && item);
    if (state.selectedItem && !state.inventory.includes(state.selectedItem)) state.selectedItem = null;
    return state;
  }
  function renderInventory() {
    const state = ensureGameState();
    const layer = $('inventoryItems'); if (!layer) return;
    layer.innerHTML = state.inventory.map((item, i) => `<button class="inventory-item ${state.selectedItem === item ? 'selected' : ''}" data-index="${i}">${esc(item)}</button>`).join('');
    layer.querySelectorAll('.inventory-item').forEach(button => button.addEventListener('click', () => {
      const item = state.inventory[Number(button.dataset.index)]; if (!item) return;
      state.selectedItem = state.selectedItem === item ? null : item;
      renderInventory();
      showToast(state.selectedItem ? 'Selected ' + item : 'Inventory selection cleared');
      const hint = $('footerHint');
      if (state.selectedItem && hint) hint.textContent = 'Using ' + item + ' · click a hotspot';
    }));
    const hint = $('footerHint');
    if (state.selectedItem && hint) hint.textContent = 'Using ' + state.selectedItem + ' · click a hotspot';
    refreshHotspotFeedback();
  }
  function applyHotspotLogic(loc, h) {
    const state = ensureGameState();
    const reason = hotspotLockReason(h);
    if (reason) { puzzleFeedback(reason, false); return false; }
    if (!h.giveItem && !h.setFlag && !h.consumeItem) return true;
    if (h.consumeItem && h.requiresItem) {
      state.inventory = state.inventory.filter(item => item !== h.requiresItem);
      if (state.selectedItem === h.requiresItem) state.selectedItem = null;
    }
    if (h.giveItem && !state.inventory.includes(h.giveItem)) {
      state.inventory.push(h.giveItem); showToast('Item collected · ' + h.giveItem);
    }
    if (h.setFlag) state.flags[h.setFlag] = true;
    markDirty(); renderInventory();
    return true;
  }
  $('resetGameBtn').addEventListener('click', () => {
    project.gameState = { inventory: [], flags: {}, selectedItem: null };
    markDirty(); renderInventory();
    if (!$('playerView').classList.contains('hidden')) renderPlayer();
    showToast('Game progress reset');
  });

  function selectedBackground() {
    const loc = selectedLocation();
    if (!loc || !Array.isArray(project.backgrounds)) return null;
    return project.backgrounds.find(bg => bg.id === loc.backgroundId) || null;
  }
  function renderBackgroundManager() {
    const loc = selectedLocation(); if (!loc) return;
    const picker = $('backgroundPicker'); if (!picker) return;
    const backgrounds = Array.isArray(project.backgrounds) ? project.backgrounds : [];
    picker.innerHTML = '<option value="">No background</option>' + backgrounds.map(bg => `<option value="${esc(bg.id)}" ${bg.id === loc.backgroundId ? 'selected' : ''}>${esc(bg.name)}</option>`).join('');
    const bg = backgrounds.find(item => item.id === loc.backgroundId);
    $('backgroundImageName').textContent = bg ? (bg.imageName || bg.name || 'Background assigned') : 'No background selected';
    $('chooseBackgroundImageBtn').disabled = !bg;
  }
  function renderSceneBackground(loc) {
    const element = $('sceneBackground'); if (!element) return;
    const backgrounds = Array.isArray(project.backgrounds) ? project.backgrounds : [];
    const bg = loc && backgrounds.find(item => item.id === loc.backgroundId);
    if (!loc) { element.style.display = 'none'; return; }
    if (bg && bg.image) {
      if (element.getAttribute('src') !== bg.image) element.src = bg.image;
      element.style.display = 'block';
    } else {
      element.style.display = 'none'; element.removeAttribute('src');
    }
  }
  $('newBackgroundBtn').addEventListener('click', () => {
    const loc = selectedLocation(); if (!loc) return;
    const bg = { id: 'background-' + Date.now(), name: 'Background card ' + ((project.backgrounds.length || 0) + 1), image: '', imageName: '' };
    project.backgrounds.push(bg); loc.backgroundId = bg.id;
    markDirty(); renderBackgroundManager();
    if (!$('playerView').classList.contains('hidden')) renderPlayer();
    showToast('Background card added — choose a shared image');
  });
  $('backgroundPicker').addEventListener('change', e => {
    const loc = selectedLocation(); if (!loc) return;
    loc.backgroundId = e.target.value;
    markDirty(); renderInspector();
    if (!$('playerView').classList.contains('hidden')) renderPlayer();
    showToast(loc.backgroundId ? 'Background card assigned to this location' : 'Background card removed');
  });
  $('chooseBackgroundImageBtn').addEventListener('click',()=>{
    if (!selectedBackground()) { showToast('Choose or create a background card first'); return; }
    $('backgroundImageUpload').click();
  });
  $('backgroundImageUpload').addEventListener('change',e=>{
    const file = e.target.files[0], bg = selectedBackground(); if (!file || !bg) return;
    const reader = new FileReader();
    reader.onload = () => {
      bg.image = reader.result; bg.imageName = file.name; markDirty(); renderBackgroundManager();
      if (!$('playerView').classList.contains('hidden')) renderPlayer();
      showToast('Background card updated for all linked locations');
    };
    reader.readAsDataURL(file);
  });

  const baseRenderInspector = renderInspector;
  renderInspector = function() {
    baseRenderInspector();
    const loc = selectedLocation(); if (!loc) return;
    renderBackgroundManager();
    $('audioName').textContent = loc.audioName || 'No scene audio';
    $('videoName').textContent = loc.videoName || 'No embedded video';
  };
  const baseRenderPlayer = renderPlayer;
  renderPlayer = function() {
    baseRenderPlayer();
    ensureGameState();
    renderInventory();
    renderSceneBackground(playerLocation());
    setupSceneMedia(playerLocation());
    setupSceneMedia(playerLocation());
  };

  function bindMediaUpload(buttonId, inputId, key, nameKey) {
    $(buttonId).addEventListener('click', () => $(inputId).click());
    $(inputId).addEventListener('change', e => {
      const file = e.target.files[0], loc = selectedLocation(); if (!file || !loc) return;
      const reader = new FileReader(); reader.onload = () => {
        loc[key] = reader.result; loc[nameKey] = file.name; markDirty(); renderInspector();
        if (!$('playerView').classList.contains('hidden')) renderPlayer();
        showToast('Scene media added');
      };
      reader.readAsDataURL(file);
    });
  }
  bindMediaUpload('chooseAudioBtn', 'audioUpload', 'audio', 'audioName');
  bindMediaUpload('chooseVideoBtn','videoUpload', 'video', 'videoName');
  $('audioToggle').addEventListener('click',()=>{
    const audio = $('sceneAudio'); audio.muted = !audio.muted;
    $('audioToggle').textContent = audio.muted ? 'Audio off' : 'Audio on';
  });
  $('videoToggle').addEventListener('click',()=>{
    const video = $('sceneVideo');
    if (video.paused) { video.play().catch(() => { }); $('videoToggle').textContent = 'Pause video'; }
    else { video.pause(); $('videoToggle').textContent = 'Play video'; }
  });
  $('backToEditorBtn').addEventListener('click',()=>{ $('sceneAudio').pause(); $('sceneVideo').pause(); lastPanX = null; lastPanOffset = null; });
  $('addEventHotspotBtn').addEventListener('click',()=>{
    const loc = selectedLocation(); if (!loc) return;
    const h = { id: 'event-' + Date.now(), kind: 'event', label: 'Location event', event: 'Beacon pulse', x: .5, y: .5, w: .14, h: .16, target: '', audio: '' };
    loc.hotspots.push(h); selectedHotspotId = h.id; markDirty(); renderInspector(); renderGraphEdges();
    showToast('Event hotspot added — drag it in the simulation');
  });

  // Load a saved project when available, otherwise open the sample island.
  try { const saved = localStorage.getItem('roamcard-location-studio') || localStorage.getItem('hypercard-location-studio'); if (saved) project = JSON.parse(saved); } catch (error) { }
  if (!project) project = makeDefaultProject();
  normalizeProject();
  renderAll();
