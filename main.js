/**
 * LOVERBOY NEIGHBORHOOD COFFEE SHOP — RENEWED INTERACTIVE ENGINE (2026)
 * Modules:
 * 1. Official 6-Artwork Catalog (Hero Interactive Stage + Stickers & Merch Drop)
 * 2. Window Pick-Up Merch Bag & Inspector Lightbox
 * 3. Real-Time Nob Hill Albuquerque Operating Hours (America/Denver)
 * 4. Interactive Selfie Mirror with Official Draggable PNG Stickers & Polaroid Export
 * 5. Menu Item Detail Modal
 * 6. Ambient Neon Cursor Flare & Loverboy Window Jams Synthesizer
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. OFFICIAL 6-ARTWORK CATALOG (STICKERS & MERCH)
  // =========================================================================
  const ARTWORK_CATALOG = [
    {
      id: 'lips',
      title: 'Bite The Rose',
      edition: 'Flagship Neon Sign Edition',
      badge: 'BESTSELLER',
      src: 'assets/brand/art-lips.png',
      desc: 'Our signature crimson lips biting a thorny rose stem — the artwork behind our Nob Hill window neon sign.'
    },
    {
      id: 'cheers',
      title: 'Tattooed Cheers',
      edition: 'Morning Ritual Edition',
      badge: 'FAN FAVORITE',
      src: 'assets/brand/art-cheers.png',
      desc: 'Traditional flash tattooed hands clinking warm cream coffee cups with electric red lightning bolts.'
    },
    {
      id: 'heart',
      title: 'Pierced Heart',
      edition: 'Cupid’s Arrow Edition',
      badge: 'SERIES 01',
      src: 'assets/brand/art-heart.png',
      desc: 'Anatomical heart held in hand and pierced by Cupid’s heart-tipped arrow with bold Ben-Day screenprint shading.'
    },
    {
      id: 'cupid',
      title: 'Cool Cupid',
      edition: 'Heart-Shades Cherub Edition',
      badge: 'LIMITED',
      src: 'assets/brand/art-cupid.png',
      desc: 'Our mischievous flying cherub rocking 70s cat-eye heart sunglasses and a bubblegum pink tunic.'
    },
    {
      id: 'skull',
      title: 'Caffeinated Till Death',
      edition: 'Heart-Eyed Skull Edition',
      badge: 'NEW DROP',
      src: 'assets/brand/art-skull.png',
      desc: 'Heart-eyed vintage skull pouring piping hot espresso straight in — for the 7:00 AM Nob Hill regulars.'
    },
    {
      id: 'logo',
      title: 'The Official Seal',
      edition: 'Primary Wordmark Edition',
      badge: 'CORE MERCH',
      src: 'assets/brand/art-logo.png',
      desc: 'The official Loverboy Neighborhood Coffee Shop bubble wordmark — Nob Hill, Albuquerque.'
    }
  ];

  const FORMAT_META = {
    sticker: { label: '3.5" Die-Cut Vinyl Sticker', short: 'Sticker', price: 4 },
    tee:     { label: 'Heavyweight 280gsm Black Tee', short: 'Black Tee', price: 34 },
    tote:    { label: '12oz Route 66 Canvas Tote', short: 'Canvas Tote', price: 24 }
  };

  let currentMerchMode = 'sticker';
  let activeHeroArtId = 'lips';
  let activeInspectorArt = ARTWORK_CATALOG[0];

  // Clean Reusable Garment Silhouettes (SVG overlays for Tee & Tote preview modes)
  const TEE_SVG = `
    <svg viewBox="0 0 260 280" class="w-[88%] h-[92%] drop-shadow-[0_14px_20px_rgba(0,0,0,0.85)]" fill="none" aria-hidden="true">
      <path d="M84 26 C98 42 162 42 176 26 L218 44 L248 96 L210 116 L194 86 L194 256 C194 262 189 266 183 266 L77 266 C71 266 66 262 66 256 L66 86 L50 116 L12 96 L42 44 Z"
        fill="#161314" stroke="#2c2326" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M84 26 C100 48 160 48 176 26" stroke="#2e2528" stroke-width="3" fill="none"/>
      <path d="M90 29 C104 42 156 42 170 29" stroke="#0a0809" stroke-width="2" fill="none"/>
    </svg>`;

  const TOTE_SVG = `
    <svg viewBox="0 0 260 280" class="w-[82%] h-[92%] drop-shadow-[0_14px_20px_rgba(0,0,0,0.85)]" fill="none" aria-hidden="true">
      <path d="M92 94 L92 48 C92 24 168 24 168 48 L168 94" stroke="#1e191b" stroke-width="14" stroke-linecap="round"/>
      <path d="M92 94 L92 48 C92 24 168 24 168 48 L168 94" stroke="#2e2629" stroke-width="2" stroke-linecap="round"/>
      <path d="M46 92 L214 92 L204 254 C203 261 198 266 191 266 L69 266 C62 266 57 261 56 254 Z"
        fill="#171314" stroke="#30272a" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="48" y1="106" x2="212" y2="106" stroke="#2a2124" stroke-width="1.5" stroke-dasharray="4 3"/>
    </svg>`;

  // ---- Hero Interactive Stage Switcher ----
  const heroArtStage = document.getElementById('heroArtStage');
  const heroMainArtImg = document.getElementById('heroMainArtImg');
  const heroArtTitle = document.getElementById('heroArtTitle');
  const heroArtTag = document.getElementById('heroArtTag');
  const heroThumbBtns = document.querySelectorAll('#heroArtThumbs .art-thumb-btn');

  function setHeroArtwork(artId) {
    const art = ARTWORK_CATALOG.find(a => a.id === artId);
    if (!art || !heroMainArtImg || !heroArtStage) return;
    activeHeroArtId = art.id;

    heroArtStage.classList.add('is-swapping');
    setTimeout(() => {
      heroMainArtImg.src = art.src;
      heroMainArtImg.alt = `LOVERBOY — ${art.title} Official Artwork`;
      if (heroArtTitle) heroArtTitle.textContent = art.title;
      if (heroArtTag) heroArtTag.textContent = art.badge;
      heroArtStage.classList.remove('is-swapping');
    }, 150);

    heroThumbBtns.forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-art-id') === artId);
    });
  }

  heroThumbBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-art-id');
      if (id && id !== activeHeroArtId) setHeroArtwork(id);
    });
  });

  if (heroArtStage) {
    heroArtStage.addEventListener('click', () => {
      openArtInspector(activeHeroArtId);
    });
  }

  // ---- Render Official Stickers & Merch Grid ----
  const merchGrid = document.getElementById('merchGrid');
  const modePills = document.querySelectorAll('[data-merch-mode]');

  function renderMerchGrid() {
    if (!merchGrid) return;
    const meta = FORMAT_META[currentMerchMode];

    merchGrid.innerHTML = ARTWORK_CATALOG.map(art => `
      <article class="merch-card rounded-[2rem] bg-bgCard border-3 border-black hard-card p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-hotPink transition-colors">
        <div class="merch-stage border-2 border-black cursor-pointer" data-mode="${currentMerchMode}" data-inspect-id="${art.id}">
          <div class="absolute inset-0 halftone-bg opacity-35 pointer-events-none"></div>
          <span class="absolute top-3 left-3 z-20 px-2.5 py-0.5 rounded-full bg-black/85 border border-cream/25 font-mono text-[10px] font-bold text-hotPink tracking-wider">
            ${art.badge}
          </span>
          <span class="absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-full bg-gold text-black border border-black font-mono text-xs font-bold">
            $${meta.price}
          </span>

          <div class="mockup-garment mockup-tee">${TEE_SVG}</div>
          <div class="mockup-garment mockup-tote">${TOTE_SVG}</div>

          <img src="${art.src}" alt="LOVERBOY — ${art.title}" loading="lazy" class="merch-art-img sticker-drop">
        </div>

        <div class="space-y-3">
          <div>
            <div class="flex items-baseline justify-between gap-2">
              <h3 class="font-display text-2xl text-cream">${art.title}</h3>
            </div>
            <p class="text-xs font-mono text-cream/65 mt-0.5">${meta.label}</p>
          </div>

          <div class="flex items-center gap-2 pt-1">
            <button type="button" class="btn-pop-pink flex-grow py-2.5 px-4 rounded-full text-xs tracking-wide cursor-pointer" data-add-id="${art.id}" data-add-format="${currentMerchMode}">
              + ADD ${meta.short.toUpperCase()} ($${meta.price})
            </button>
            <button type="button" class="btn-pop-outline py-2.5 px-3.5 rounded-full text-xs cursor-pointer" data-inspect-id="${art.id}" title="Inspect Artwork &amp; All Formats">
              🔍
            </button>
          </div>
        </div>
      </article>
    `).join('');

    // Attach listeners for Inspect & Add
    merchGrid.querySelectorAll('[data-inspect-id]').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-add-id]')) return;
        openArtInspector(el.getAttribute('data-inspect-id'));
      });
    });

    merchGrid.querySelectorAll('[data-add-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-add-id');
        const fmt = btn.getAttribute('data-add-format');
        addToBag(id, fmt);

        const prevText = btn.textContent;
        btn.textContent = 'ADDED TO BAG ✓';
        setTimeout(() => { btn.textContent = prevText; }, 1100);
      });
    });
  }

  modePills.forEach(pill => {
    pill.addEventListener('click', () => {
      const nextMode = pill.getAttribute('data-merch-mode');
      if (!nextMode || nextMode === currentMerchMode) return;
      currentMerchMode = nextMode;
      modePills.forEach(p => p.classList.toggle('is-active', p === pill));
      renderMerchGrid();
    });
  });

  renderMerchGrid();


  // =========================================================================
  // 2. WINDOW PICK-UP MERCH BAG & ART INSPECTOR LIGHTBOX
  // =========================================================================
  const bagModal = document.getElementById('bagModal');
  const openBagBtn = document.getElementById('openBagBtn');
  const closeBagBtn = document.getElementById('closeBagBtn');
  const bagCountBadge = document.getElementById('bagCountBadge');
  const bagItemsList = document.getElementById('bagItemsList');
  const bagTotalDisplay = document.getElementById('bagTotalDisplay');
  const bagDiscountRow = document.getElementById('bagDiscountRow');
  const copyOrderBtn = document.getElementById('copyOrderBtn');
  const clearBagBtn = document.getElementById('clearBagBtn');
  const bagFeedback = document.getElementById('bagFeedback');
  const addFullBundleBtn = document.getElementById('addFullBundleBtn');

  let merchBag = []; // [{ key, artId, format, qty }]

  function addToBag(artId, format) {
    const key = `${artId}:${format}`;
    const existing = merchBag.find(item => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      merchBag.push({ key, artId, format, qty: 1 });
    }
    updateBagUI();
  }

  function removeFromBag(key) {
    merchBag = merchBag.filter(item => item.key !== key);
    updateBagUI();
  }

  function calculateBagTotals() {
    let subtotal = 0;
    let totalCount = 0;
    let stickerQty = 0;

    merchBag.forEach(item => {
      const price = FORMAT_META[item.format].price;
      subtotal += price * item.qty;
      totalCount += item.qty;
      if (item.format === 'sticker') stickerQty += item.qty;
    });

    // Every 6 stickers = $6 off ($18 pack instead of $24)
    const bundles = Math.floor(stickerQty / 6);
    const discount = bundles * 6;
    return { subtotal, discount, total: subtotal - discount, totalCount };
  }

  function updateBagUI() {
    const { discount, total, totalCount } = calculateBagTotals();
    if (bagCountBadge) {
      bagCountBadge.textContent = String(totalCount);
    }

    if (bagDiscountRow) {
      if (discount > 0) {
        bagDiscountRow.classList.remove('hidden');
        bagDiscountRow.lastElementChild.textContent = `-$${discount.toFixed(2)}`;
      } else {
        bagDiscountRow.classList.add('hidden');
      }
    }

    if (bagTotalDisplay) {
      bagTotalDisplay.textContent = `$${total.toFixed(2)}`;
    }

    if (!bagItemsList) return;
    if (merchBag.length === 0) {
      bagItemsList.innerHTML = `
        <div class="p-6 rounded-2xl bg-black/50 border border-cream/10 text-center space-y-2">
          <img src="assets/brand/art-cupid.png" alt="" class="w-16 h-16 mx-auto object-contain opacity-80">
          <p class="font-rounded text-sm text-cream/75">Your window pick-up bag is empty.</p>
          <p class="font-mono text-[10px] text-cream/50">Tap any sticker, tee, or tote to add it here.</p>
        </div>
      `;
      return;
    }

    bagItemsList.innerHTML = merchBag.map(item => {
      const art = ARTWORK_CATALOG.find(a => a.id === item.artId);
      const meta = FORMAT_META[item.format];
      if (!art || !meta) return '';
      return `
        <div class="p-3 rounded-xl bg-black/75 border-2 border-black flex items-center gap-3">
          <img src="${art.src}" alt="${art.title}" class="w-12 h-12 object-contain flex-shrink-0">
          <div class="flex-grow min-w-0">
            <div class="font-rounded font-bold text-sm text-cream truncate">${art.title}</div>
            <div class="font-mono text-[10px] text-cream/65">${meta.short} • $${meta.price} × ${item.qty}</div>
          </div>
          <div class="font-mono font-bold text-gold text-sm">$${meta.price * item.qty}</div>
          <button type="button" class="text-cream/50 hover:text-hotPink font-mono text-xs px-2 cursor-pointer" data-remove-key="${item.key}" aria-label="Remove item">✕</button>
        </div>
      `;
    }).join('');

    bagItemsList.querySelectorAll('[data-remove-key]').forEach(btn => {
      btn.addEventListener('click', () => removeFromBag(btn.getAttribute('data-remove-key')));
    });
  }

  if (addFullBundleBtn) {
    addFullBundleBtn.addEventListener('click', () => {
      ARTWORK_CATALOG.forEach(art => addToBag(art.id, 'sticker'));
      openBagDialog();
    });
  }

  function openBagDialog() {
    if (!bagModal) return;
    updateBagUI();
    bagModal.showModal();
    document.body.style.overflow = 'hidden';
  }

  function closeBagDialog() {
    if (!bagModal) return;
    bagModal.close();
    document.body.style.overflow = '';
  }

  if (openBagBtn) openBagBtn.addEventListener('click', openBagDialog);
  if (closeBagBtn) closeBagBtn.addEventListener('click', closeBagDialog);
  if (bagModal) {
    bagModal.addEventListener('click', (e) => {
      if (e.target === bagModal) closeBagDialog();
    });
    bagModal.addEventListener('cancel', () => { document.body.style.overflow = ''; });
  }

  if (clearBagBtn) {
    clearBagBtn.addEventListener('click', () => {
      merchBag = [];
      updateBagUI();
    });
  }

  if (copyOrderBtn) {
    copyOrderBtn.addEventListener('click', async () => {
      if (merchBag.length === 0) return;
      const { total, discount } = calculateBagTotals();
      const lines = [
        'LOVERBOY NOB HILL — WINDOW PICK-UP LIST',
        ...merchBag.map(item => {
          const art = ARTWORK_CATALOG.find(a => a.id === item.artId);
          const meta = FORMAT_META[item.format];
          return `• ${item.qty}x ${art.title} (${meta.short}) — $${meta.price * item.qty}`;
        }),
        discount > 0 ? `Bundle Discount: -$${discount.toFixed(2)}` : null,
        `Estimated Total: $${total.toFixed(2)}`
      ].filter(Boolean).join('\n');

      try {
        await navigator.clipboard.writeText(lines);
        if (bagFeedback) {
          bagFeedback.textContent = '✓ Pick-up list copied! Show at the Nob Hill Window.';
          bagFeedback.classList.remove('hidden');
          setTimeout(() => bagFeedback.classList.add('hidden'), 3500);
        }
      } catch {
        if (bagFeedback) {
          bagFeedback.textContent = 'Ready! Show this screen at the Nob Hill Window.';
          bagFeedback.classList.remove('hidden');
        }
      }
    });
  }

  // ---- Artwork Inspector Lightbox ----
  const artInspectorModal = document.getElementById('artInspectorModal');
  const closeInspectorBtn = document.getElementById('closeInspectorBtn');
  const inspectorImg = document.getElementById('inspectorImg');
  const inspectorBadge = document.getElementById('inspectorBadge');
  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorDesc = document.getElementById('inspectorDesc');
  const inspectorAddSticker = document.getElementById('inspectorAddSticker');
  const inspectorAddTee = document.getElementById('inspectorAddTee');
  const inspectorAddTote = document.getElementById('inspectorAddTote');

  function openArtInspector(artId) {
    const art = ARTWORK_CATALOG.find(a => a.id === artId) || ARTWORK_CATALOG[0];
    activeInspectorArt = art;
    if (inspectorImg) {
      inspectorImg.src = art.src;
      inspectorImg.alt = `LOVERBOY — ${art.title}`;
    }
    if (inspectorBadge) inspectorBadge.textContent = `${art.badge} • ${art.edition}`;
    if (inspectorTitle) inspectorTitle.textContent = art.title;
    if (inspectorDesc) inspectorDesc.textContent = art.desc;

    if (artInspectorModal) {
      artInspectorModal.showModal();
      document.body.style.overflow = 'hidden';
    }
  }

  function closeArtInspector() {
    if (!artInspectorModal) return;
    artInspectorModal.close();
    document.body.style.overflow = '';
  }

  if (closeInspectorBtn) closeInspectorBtn.addEventListener('click', closeArtInspector);
  if (artInspectorModal) {
    artInspectorModal.addEventListener('click', (e) => {
      if (e.target === artInspectorModal) closeArtInspector();
    });
    artInspectorModal.addEventListener('cancel', () => { document.body.style.overflow = ''; });
  }

  function wireInspectorAdd(btn, format) {
    if (!btn) return;
    btn.addEventListener('click', () => {
      addToBag(activeInspectorArt.id, format);
      closeArtInspector();
      openBagDialog();
    });
  }

  wireInspectorAdd(inspectorAddSticker, 'sticker');
  wireInspectorAdd(inspectorAddTee, 'tee');
  wireInspectorAdd(inspectorAddTote, 'tote');

  updateBagUI();


  // =========================================================================
  // 3. REAL-TIME NOB HILL ALBUQUERQUE WINDOW OPERATING HOURS
  // =========================================================================
  const liveStatusText = document.getElementById('liveStatusText');
  const statusIndicatorDot = document.getElementById('statusIndicatorDot');
  const localClockDisplay = document.getElementById('localClockDisplay');
  const footerStatusBadge = document.getElementById('footerStatusBadge');

  function calculateWindowStatus() {
    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Denver',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        weekday: 'short'
      });

      const parts = formatter.formatToParts(now);
      const hour = parseInt(parts.find(p => p.type === 'hour').value, 10) % 24;
      const minute = parseInt(parts.find(p => p.type === 'minute').value, 10);
      const second = parts.find(p => p.type === 'second').value;
      const weekday = parts.find(p => p.type === 'weekday').value;

      const currentTimeDecimal = hour + (minute / 60);
      const isWeekend = (weekday === 'Sat' || weekday === 'Sun');
      const openTime = isWeekend ? 7.5 : 7.0;
      const closeTime = isWeekend ? 16.0 : 15.0;
      const closeStr = isWeekend ? '4:00 PM' : '3:00 PM';
      const openStr = isWeekend ? '7:30 AM' : '7:00 AM';

      const isOpen = (currentTimeDecimal >= openTime && currentTimeDecimal < closeTime);

      if (localClockDisplay) {
        localClockDisplay.textContent = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${second} MST`;
      }

      if (isOpen) {
        if (statusIndicatorDot) {
          statusIndicatorDot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]';
        }
        if (liveStatusText) {
          liveStatusText.textContent = `● OPEN NOW // NOB HILL WINDOW POURING UNTIL ${closeStr} MST`;
        }
        if (footerStatusBadge) {
          footerStatusBadge.className = 'text-emerald-400 font-bold';
          footerStatusBadge.textContent = `● OPEN NOW (Until ${closeStr})`;
        }
      } else {
        if (statusIndicatorDot) {
          statusIndicatorDot.className = 'w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]';
        }
        if (liveStatusText) {
          liveStatusText.textContent = `○ WINDOW CLOSED // POURING TOMORROW AT ${openStr} MST`;
        }
        if (footerStatusBadge) {
          footerStatusBadge.className = 'text-rose-400 font-bold';
          footerStatusBadge.textContent = `○ CLOSED (Opens ${openStr})`;
        }
      }
    } catch (err) {
      console.error('Error calculating window hours:', err);
    }
  }

  calculateWindowStatus();
  setInterval(calculateWindowStatus, 1000);


  // =========================================================================
  // 4. INTERACTIVE SELFIE MIRROR (WEBCAM, OFFICIAL PNG STICKERS & POLAROID)
  // =========================================================================
  const toggleCameraBtn = document.getElementById('toggleCameraBtn');
  const snapPolaroidBtn = document.getElementById('snapPolaroidBtn');
  const mirrorVideo = document.getElementById('mirrorVideo');
  const mirrorSurface = document.getElementById('mirrorSurface');
  const mirrorDefaultView = document.getElementById('mirrorDefaultView');
  const stickersLayer = document.getElementById('stickersLayer');
  const stickerBtns = document.querySelectorAll('.sticker-btn');
  const clearStickersBtn = document.getElementById('clearStickersBtn');
  const mirrorFeedback = document.getElementById('mirrorFeedback');
  const snapshotCanvas = document.getElementById('snapshotCanvas');

  let mediaStream = null;
  let isCameraActive = false;

  // Preload official artworks for clean Polaroid Canvas rendering
  const imageCache = new Map();
  function loadImageAsset(src) {
    if (imageCache.has(src)) return Promise.resolve(imageCache.get(src));
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => { imageCache.set(src, img); resolve(img); };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }
  ARTWORK_CATALOG.forEach(a => loadImageAsset(a.src));

  if (toggleCameraBtn && mirrorVideo && mirrorDefaultView) {
    toggleCameraBtn.addEventListener('click', async () => {
      if (!isCameraActive) {
        try {
          mediaStream = await navigator.mediaDevices.getUserMedia({
            video: { width: { ideal: 720 }, height: { ideal: 960 }, facingMode: 'user' },
            audio: false
          });
          mirrorVideo.srcObject = mediaStream;
          mirrorVideo.classList.remove('hidden');
          mirrorDefaultView.classList.add('hidden');
          isCameraActive = true;
          toggleCameraBtn.textContent = 'TURN OFF CAMERA ✕';
          showFeedback('Mirror Camera Active! Strike a pose & stamp stickers 💋');
        } catch {
          showFeedback('Camera unavailable. You can still stamp official stickers & snap a Polaroid!');
        }
      } else {
        if (mediaStream) mediaStream.getTracks().forEach(t => t.stop());
        mirrorVideo.classList.add('hidden');
        mirrorDefaultView.classList.remove('hidden');
        isCameraActive = false;
        toggleCameraBtn.textContent = 'TURN ON MIRROR CAMERA 📷';
        showFeedback('Mirror camera turned off.');
      }
    });
  }

  // Draggable Sticker Helper
  function makeStickerDraggable(el) {
    let dragging = false;
    el.addEventListener('pointerdown', (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (!dragging || !mirrorSurface) return;
      const rect = mirrorSurface.getBoundingClientRect();
      const leftPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
      const topPct = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
      el.style.left = `${leftPct.toFixed(1)}%`;
      el.style.top = `${topPct.toFixed(1)}%`;
    });
    el.addEventListener('pointerup', () => { dragging = false; });
    el.addEventListener('dblclick', () => {
      el.remove();
      showFeedback('Sticker removed.');
    });
  }

  stickerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const artSrc = btn.getAttribute('data-art-src');
      const artName = btn.getAttribute('data-art-name') || 'Loverboy';
      if (!artSrc || !stickersLayer) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'mirror-sticker pointer-events-auto';
      wrapper.dataset.artSrc = artSrc;

      const topPct = Math.floor(Math.random() * 52 + 24);
      const leftPct = Math.floor(Math.random() * 52 + 24);
      const rot = Math.floor(Math.random() * 28 - 14);

      wrapper.style.top = `${topPct}%`;
      wrapper.style.left = `${leftPct}%`;
      wrapper.style.transform = `translate(-50%, -50%) rotate(${rot}deg)`;
      wrapper.dataset.rot = String(rot);
      wrapper.title = 'Drag to move • Double-click to remove';

      const img = document.createElement('img');
      img.src = artSrc;
      img.alt = artName;
      img.className = 'mirror-sticker-img';
      wrapper.appendChild(img);

      makeStickerDraggable(wrapper);
      stickersLayer.appendChild(wrapper);
      showFeedback(`Stamped "${artName}"! Drag to position.`);
    });
  });

  if (clearStickersBtn && stickersLayer) {
    clearStickersBtn.addEventListener('click', () => {
      stickersLayer.innerHTML = '';
      showFeedback('Mirror cleared.');
    });
  }

  if (snapPolaroidBtn && snapshotCanvas) {
    snapPolaroidBtn.addEventListener('click', async () => {
      const ctx = snapshotCanvas.getContext('2d');
      const width = 640;
      const height = 800;
      snapshotCanvas.width = width;
      snapshotCanvas.height = height;

      // 1. Cream Polaroid Card with Bold Ink Border
      ctx.fillStyle = '#F6EEDB';
      ctx.fillRect(0, 0, width, height);
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#000000';
      ctx.strokeRect(4, 4, width - 8, height - 8);

      // 2. Photo Viewport
      const photoX = 44;
      const photoY = 44;
      const photoW = 552;
      const photoH = 552;

      ctx.fillStyle = '#12080a';
      ctx.fillRect(photoX, photoY, photoW, photoH);

      // 3. Draw Camera Feed OR Default Heart Artwork
      if (isCameraActive && mirrorVideo && mirrorVideo.readyState >= 2) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(photoX, photoY, photoW, photoH);
        ctx.clip();
        ctx.translate(photoX + photoW, photoY);
        ctx.scale(-1, 1);
        const vRatio = mirrorVideo.videoWidth / (mirrorVideo.videoHeight || 1);
        let drawW = photoW;
        let drawH = photoH;
        let dx = 0;
        let dy = 0;
        if (vRatio > 1) {
          drawW = photoH * vRatio;
          dx = -(drawW - photoW) / 2;
        } else {
          drawH = photoW / vRatio;
          dy = -(drawH - photoH) / 2;
        }
        ctx.drawImage(mirrorVideo, dx, dy, drawW, drawH);
        ctx.restore();
      } else {
        const grad = ctx.createRadialGradient(width / 2, photoY + photoH / 2, 30, width / 2, photoY + photoH / 2, 340);
        grad.addColorStop(0, '#3d0b14');
        grad.addColorStop(1, '#0c0708');
        ctx.fillStyle = grad;
        ctx.fillRect(photoX, photoY, photoW, photoH);

        const defaultArt = await loadImageAsset('assets/brand/art-heart.png');
        if (defaultArt) {
          const aspect = defaultArt.width / defaultArt.height;
          const dh = 360;
          const dw = dh * aspect;
          ctx.drawImage(defaultArt, (width - dw) / 2, photoY + (photoH - dh) / 2, dw, dh);
        }
      }

      // 4. Draw Stamped Official PNG Stickers
      const stamped = stickersLayer ? Array.from(stickersLayer.querySelectorAll('.mirror-sticker')) : [];
      for (const s of stamped) {
        const img = await loadImageAsset(s.dataset.artSrc);
        if (!img) continue;
        const leftPct = parseFloat(s.style.left) / 100;
        const topPct = parseFloat(s.style.top) / 100;
        const rotRad = (parseFloat(s.dataset.rot || '0') * Math.PI) / 180;

        const cx = photoX + photoW * leftPct;
        const cy = photoY + photoH * topPct;
        const targetW = 148;
        const targetH = targetW * (img.height / img.width);

        ctx.save();
        ctx.beginPath();
        ctx.rect(photoX, photoY, photoW, photoH);
        ctx.clip();
        ctx.translate(cx, cy);
        ctx.rotate(rotRad);
        ctx.drawImage(img, -targetW / 2, -targetH / 2, targetW, targetH);
        ctx.restore();
      }

      // Photo Inset Ink Border
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#000000';
      ctx.strokeRect(photoX, photoY, photoW, photoH);

      // 5. Official Logo & Tagline on Bottom Margin
      const logoImg = await loadImageAsset('assets/brand/art-logo.png');
      if (logoImg) {
        const lw = 210;
        const lh = lw * (logoImg.height / logoImg.width);
        ctx.drawImage(logoImg, (width - lw) / 2, 614, lw, lh);
      } else {
        ctx.fillStyle = '#E21833';
        ctx.font = 'bold 28px Shrikhand, cursive';
        ctx.textAlign = 'center';
        ctx.fillText('LOVERBOY NOB HILL', width / 2, 670);
      }

      ctx.fillStyle = '#1a0c0f';
      ctx.font = 'bold 12px "Space Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TAG @LOVERBOYCOFFEE • NOB HILL, ALBUQUERQUE ♥', width / 2, 765);

      // 6. Download
      const link = document.createElement('a');
      link.download = `loverboy-nobhill-polaroid-${Date.now()}.png`;
      link.href = snapshotCanvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      link.remove();

      showFeedback('📸 Polaroid downloaded! Tag @loverboycoffee on IG.');
    });
  }

  let feedbackTimer = null;
  function showFeedback(msg) {
    if (!mirrorFeedback) return;
    mirrorFeedback.textContent = msg;
    mirrorFeedback.classList.remove('hidden');
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => mirrorFeedback.classList.add('hidden'), 4000);
  }


  // =========================================================================
  // 5. MENU ITEM DETAIL MODAL DIALOG
  // =========================================================================
  const menuModal = document.getElementById('menuDetailModal');
  const modalItemName = document.getElementById('modalItemName');
  const modalItemPrice = document.getElementById('modalItemPrice');
  const modalItemDesc = document.getElementById('modalItemDesc');
  const modalItemNotes = document.getElementById('modalItemNotes');
  const modalItemArt = document.getElementById('modalItemArt');
  const closeMenuModalBtn = document.getElementById('closeMenuModalBtn');
  const modalOrderWindowBtn = document.getElementById('modalOrderWindowBtn');

  window.openMenuDetail = function(name, price, desc, notes, artSrc) {
    if (!menuModal) return;
    if (modalItemName) modalItemName.textContent = name;
    if (modalItemPrice) modalItemPrice.textContent = price;
    if (modalItemDesc) modalItemDesc.textContent = desc;
    if (modalItemNotes) modalItemNotes.textContent = notes || 'Hand-crafted at the Nob Hill window.';
    if (modalItemArt && artSrc) modalItemArt.src = artSrc;

    menuModal.showModal();
    document.body.style.overflow = 'hidden';
  };

  function closeMenuModal() {
    if (!menuModal) return;
    menuModal.close();
    document.body.style.overflow = '';
  }

  if (closeMenuModalBtn) closeMenuModalBtn.addEventListener('click', closeMenuModal);
  if (modalOrderWindowBtn) {
    modalOrderWindowBtn.addEventListener('click', () => {
      closeMenuModal();
      const hoursSection = document.getElementById('hours');
      if (hoursSection) hoursSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (menuModal) {
    menuModal.addEventListener('click', (e) => {
      if (e.target === menuModal) closeMenuModal();
    });
    menuModal.addEventListener('cancel', () => { document.body.style.overflow = ''; });
  }


  // =========================================================================
  // 6. AMBIENT NEON CURSOR FLARE & LOVERBOY WINDOW JAMS SYNTHESIZER
  // =========================================================================
  const neonFlare = document.getElementById('neonFlare');
  if (neonFlare) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    function renderFlare() {
      curX += (mouseX - curX) * 0.14;
      curY += (mouseY - curY) * 0.14;
      neonFlare.style.setProperty('--mouse-x', `${curX.toFixed(1)}px`);
      neonFlare.style.setProperty('--mouse-y', `${curY.toFixed(1)}px`);
      requestAnimationFrame(renderFlare);
    }
    requestAnimationFrame(renderFlare);
  }

  // 70s Soul / Lo-Fi Web Audio Synth
  const radioToggleBtn = document.getElementById('radioToggleBtn');
  const radioIcon = document.getElementById('radioIcon');
  const radioStatus = document.getElementById('radioStatus');
  const mixtapePlayBtn = document.getElementById('mixtapePlayBtn');

  let audioCtx = null;
  let masterGain = null;
  let isPlaying = false;
  let chordOscillators = [];

  function initRadioEngine() {
    if (audioCtx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, audioCtx.currentTime);
    filter.Q.setValueAtTime(1.8, audioCtx.currentTime);

    filter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    const chords = [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [164.81, 196.00, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.00, 261.63], // Dm7
      [130.81, 164.81, 196.00, 246.94]  // Cmaj7
    ];
    let chordIndex = 0;

    function playChord(chord) {
      chordOscillators.forEach(osc => { try { osc.stop(); } catch {} });
      chordOscillators = [];
      chord.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const oscGain = audioCtx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.detune.setValueAtTime((idx - 1.5) * 5, audioCtx.currentTime);
        oscGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        chordOscillators.push(osc);
      });
    }

    playChord(chords[0]);
    setInterval(() => {
      if (isPlaying) {
        chordIndex = (chordIndex + 1) % chords.length;
        playChord(chords[chordIndex]);
      }
    }, 4000);
  }

  function toggleRadio() {
    if (!audioCtx) initRadioEngine();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    if (!isPlaying) {
      masterGain.gain.linearRampToValueAtTime(0.28, audioCtx.currentTime + 1.4);
      isPlaying = true;
      if (radioIcon) radioIcon.textContent = '🎶';
      if (radioStatus) radioStatus.textContent = 'JAMS: ON';
      if (mixtapePlayBtn) mixtapePlayBtn.textContent = 'PAUSE ❚❚';
    } else {
      masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.9);
      isPlaying = false;
      if (radioIcon) radioIcon.textContent = '📻';
      if (radioStatus) radioStatus.textContent = 'JAMS: OFF';
      if (mixtapePlayBtn) mixtapePlayBtn.textContent = 'PLAY ✦';
    }
  }

  if (radioToggleBtn) radioToggleBtn.addEventListener('click', toggleRadio);
  if (mixtapePlayBtn) mixtapePlayBtn.addEventListener('click', toggleRadio);

});
