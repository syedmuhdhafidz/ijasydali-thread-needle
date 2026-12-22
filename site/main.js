/**
 * Ijasydali Thread & Needle — Interactive Client Script
 * Single source of truth for garment metadata, WhatsApp links,
 * mobile swipe galleries, native modal lightbox, and floating CTA visibility.
 */
(function () {
  'use strict';

  /* ========================================================================
     1. Centralised Business Configuration
     ======================================================================== */
  var CONFIG = {
    whatsappNumber: '60199062138',
    whatsappDisplay: '(+60)19-906 2138',
    generalMessage:
      'Assalamualaikum Pn. Alijah, saya berminat untuk menempah baju kurung daripada Ijasydali Thread & Needle. Boleh saya tahu lebih lanjut mengenai tempahan?'
  };

  /* ========================================================================
     2. Single Source of Truth: Garment Catalogue
        Order strictly follows BUILD-BRIEF.md
     ======================================================================== */
  var GARMENTS = [
    {
      id: 'kain_selisih_depan_green',
      group: 'kurung-kedah',
      src: 'assets/garments/kain_selisih_depan_green.png',
      category: 'Kurung Kedah',
      skirtStyle: 'Kain Selisih Depan',
      colour: 'Hijau Zaitun',
      alt: 'Kurung Kedah Hijau Zaitun dengan poket bercorak batik dan Kain Selisih Depan'
    },
    {
      id: 'kain_selisih_depan_yellow_1',
      group: 'kurung-kedah',
      src: 'assets/garments/kain_selisih_depan_yellow_1.png',
      category: 'Kurung Kedah',
      skirtStyle: 'Kain Selisih Depan',
      colour: 'Kuning Mustard, poket zigzag',
      alt: 'Kurung Kedah Kuning Mustard dengan poket corak zigzag dan Kain Selisih Depan bercorak daun monstera'
    },
    {
      id: 'kain_selisih_depan_yellow_2',
      group: 'kurung-kedah',
      src: 'assets/garments/kain_selisih_depan_yellow_2.png',
      category: 'Kurung Kedah',
      skirtStyle: 'Kain Selisih Depan',
      colour: 'Kuning Mustard, poket bunga',
      alt: 'Kurung Kedah Kuning Mustard dengan poket corak bunga dan Kain Selisih Depan bercorak bunga kecil'
    },
    {
      id: 'kain_duyung_blue',
      group: 'kurung-moden',
      src: 'assets/garments/kain_duyung_blue.png',
      category: 'Kurung Moden',
      skirtStyle: 'Kain Duyung',
      colour: 'Biru Lembut',
      alt: 'Kurung Moden Biru Lembut bercorak bunga dengan kemasan renda di hujung baju dan Kain Duyung'
    },
    {
      id: 'kain_duyung_green',
      group: 'kurung-moden',
      src: 'assets/garments/kain_duyung_green.png',
      category: 'Kurung Moden',
      skirtStyle: 'Kain Duyung',
      colour: 'Hijau Lumut',
      alt: 'Kurung Moden Hijau Lumut berenda penuh dengan Kain Duyung'
    },
    {
      id: 'kain_duyung_red',
      group: 'kurung-pahang',
      src: 'assets/garments/kain_duyung_red.png',
      category: 'Kurung Pahang',
      skirtStyle: 'Kain Duyung',
      colour: 'Merah Geometrik',
      alt: 'Kurung Pahang bercorak Merah Geometrik dengan Kain Duyung'
    },
    {
      id: 'kain_selisih_depan_brown',
      group: 'kurung-pahang',
      src: 'assets/garments/kain_selisih_depan_brown.png',
      category: 'Kurung Pahang',
      skirtStyle: 'Kain Selisih Depan',
      colour: 'Coklat Gelap',
      alt: 'Kurung Pahang Coklat Gelap bercorak paisley dengan Kain Selisih Depan'
    },
    {
      id: 'kain_susun_belakang_red',
      group: 'kurung-pahang',
      src: 'assets/garments/kain_susun_belakang_red.png',
      category: 'Kurung Pahang',
      skirtStyle: 'Kain Susun Belakang',
      colour: 'Merah Tua',
      alt: 'Kurung Pahang Merah Tua bercorak paisley dengan Kain Susun Belakang'
    }
  ];

  /* ========================================================================
     3. Helpers
     ======================================================================== */
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function buildWhatsAppUrl(message) {
    return (
      'https://wa.me/' +
      CONFIG.whatsappNumber +
      '?text=' +
      encodeURIComponent(message)
    );
  }

  function buildGarmentMessage(garment) {
    return (
      'Assalamualaikum Pn. Alijah, saya berminat untuk bertanya tentang rekaan ' +
      garment.category +
      ' (' +
      garment.skirtStyle +
      ' — ' +
      garment.colour +
      ') daripada Ijasydali Thread & Needle. Boleh saya tahu anggaran harga dan tempoh jahitan?'
    );
  }

  /* ========================================================================
     4. Sync General WhatsApp Links & Gallery Cards from Single Source
     ======================================================================== */
  var generalWaUrl = buildWhatsAppUrl(CONFIG.generalMessage);
  document.querySelectorAll('[data-wa-general]').forEach(function (link) {
    link.href = generalWaUrl;
  });
  document.querySelectorAll('[data-wa-display]').forEach(function (el) {
    el.textContent = CONFIG.whatsappDisplay;
  });

  document.querySelectorAll('[data-garment-index]').forEach(function (btn) {
    var idx = parseInt(btn.getAttribute('data-garment-index'), 10);
    var garment = GARMENTS[idx];
    if (!garment) return;

    btn.setAttribute(
      'aria-label',
      'Besarkan gambar ' +
        garment.category +
        ', ' +
        garment.skirtStyle +
        ', ' +
        garment.colour
    );

    var img = btn.querySelector('img');
    if (img) {
      img.src = garment.src;
      img.alt = garment.alt;
    }

    var figure = btn.closest('figure');
    if (figure) {
      var styleEl = figure.querySelector('.garment-style');
      var colourEl = figure.querySelector('.garment-colour');
      if (styleEl) styleEl.textContent = garment.skirtStyle;
      if (colourEl) colourEl.textContent = garment.colour;
    }
  });

  /* ========================================================================
     5. Floating WhatsApp Visibility Control
        Shown only after scrolling past hero CTA, hidden at footer and modal
     ======================================================================== */
  var floatingWa = document.getElementById('floating-whatsapp');
  var heroCta = document.getElementById('hero-cta-anchor');
  var footerEl = document.getElementById('hubungi-kami');
  var modal = document.getElementById('garment-modal');

  var floatingState = {
    heroPassed: false,
    footerVisible: false,
    modalOpen: false
  };

  function syncFloatingWa() {
    if (!floatingWa) return;
    var shouldShow =
      floatingState.heroPassed &&
      !floatingState.footerVisible &&
      !floatingState.modalOpen;

    if (shouldShow) {
      floatingWa.classList.add('is-visible');
      floatingWa.setAttribute('tabindex', '0');
      floatingWa.removeAttribute('aria-hidden');
    } else {
      floatingWa.classList.remove('is-visible');
      floatingWa.setAttribute('tabindex', '-1');
      floatingWa.setAttribute('aria-hidden', 'true');
    }
  }

  if (floatingWa && heroCta && footerEl && 'IntersectionObserver' in window) {
    var heroObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          floatingState.heroPassed =
            !entry.isIntersecting && entry.boundingClientRect.top < 0;
          syncFloatingWa();
        });
      },
      { threshold: 0 }
    );
    heroObserver.observe(heroCta);

    var footerObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          floatingState.footerVisible = entry.isIntersecting;
          syncFloatingWa();
        });
      },
      { threshold: 0.05 }
    );
    footerObserver.observe(footerEl);
  }

  /* ========================================================================
     6. Accessible Native Dialog Lightbox
     ======================================================================== */
  var modalImg = document.getElementById('modal-garment-img');
  var modalCat = document.getElementById('modal-garment-category');
  var modalCap = document.getElementById('modal-garment-caption');
  var modalCol = document.getElementById('modal-garment-colour');
  var modalCnt = document.getElementById('modal-counter');
  var modalWa = document.getElementById('modal-whatsapp-btn');
  var modalPrevBtn = document.getElementById('modal-prev-btn');
  var modalNextBtn = document.getElementById('modal-next-btn');

  var currentModalIdx = 0;
  var lastTriggerEl = null;

  function renderModal(idx) {
    currentModalIdx = (idx + GARMENTS.length) % GARMENTS.length;
    var g = GARMENTS[currentModalIdx];

    modalImg.src = g.src;
    modalImg.alt = g.alt;
    modalCat.textContent = g.category;
    modalCap.textContent = g.skirtStyle;
    modalCol.textContent = g.colour;
    modalCnt.textContent = currentModalIdx + 1 + ' / ' + GARMENTS.length;
    modalWa.href = buildWhatsAppUrl(buildGarmentMessage(g));
  }

  if (modal) {
    document.querySelectorAll('[data-garment-index]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-garment-index'), 10);
        if (Number.isNaN(idx)) return;

        lastTriggerEl = btn;
        renderModal(idx);
        floatingState.modalOpen = true;
        syncFloatingWa();

        if (typeof modal.showModal === 'function') {
          modal.showModal();
        } else {
          modal.setAttribute('open', '');
        }
      });
    });

    if (modalPrevBtn) {
      modalPrevBtn.addEventListener('click', function () {
        renderModal(currentModalIdx - 1);
      });
    }

    if (modalNextBtn) {
      modalNextBtn.addEventListener('click', function () {
        renderModal(currentModalIdx + 1);
      });
    }

    // Keyboard arrow navigation inside open dialog
    modal.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderModal(currentModalIdx - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderModal(currentModalIdx + 1);
      }
    });

    // Reset state and restore focus on close (Esc, close button, light dismiss)
    modal.addEventListener('close', function () {
      modal.returnValue = '';
      floatingState.modalOpen = false;
      syncFloatingWa();

      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    });

    // Progressive-enhancement fallback for browsers lacking <dialog closedby="any">
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      var isOutside = function (event) {
        var rect = modal.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      var pressedOutside = false;

      modal.addEventListener('pointerdown', function (event) {
        pressedOutside = isOutside(event);
      });
      modal.addEventListener('pointerup', function (event) {
        if (pressedOutside && isOutside(event) && modal.open) {
          modal.close();
        }
        pressedOutside = false;
      });
    }
  }

  /* ========================================================================
     7. Mobile Horizontal Swipe Galleries
        Dynamic DOM measurements (no hardcoded slide widths), accurate final
        slide detection, resize sync, and polite live announcements.
     ======================================================================== */
  document.querySelectorAll('[data-gallery-category]').forEach(function (section) {
    var cat = section.getAttribute('data-gallery-category');
    var track = section.querySelector('[data-track="' + cat + '"]');
    var counter = section.querySelector('[data-counter="' + cat + '"]');
    var prevBtn = section.querySelector('[data-prev="' + cat + '"]');
    var nextBtn = section.querySelector('[data-next="' + cat + '"]');
    var statusEl = section.querySelector('[data-status="' + cat + '"]');

    if (!track || !counter) return;

    var items = Array.prototype.slice.call(track.querySelectorAll('figure'));
    var total = items.length;
    if (!total) return;

    var settledIndex = 0;
    var rafId = null;
    var fallbackTimer = null;

    function getSlideLeft(index) {
      var trackRect = track.getBoundingClientRect();
      var itemRect = items[index].getBoundingClientRect();
      return itemRect.left - trackRect.left + track.scrollLeft;
    }

    function getClosestIndex() {
      var maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 1) return 0;

      // Explicitly recognise final slide even when peek layout prevents
      // its left edge from aligning with track scrollLeft = maxScroll.
      if (track.scrollLeft >= maxScroll - 4) {
        return total - 1;
      }

      var closest = 0;
      var smallestDistance = Infinity;
      for (var i = 0; i < total; i++) {
        var distance = Math.abs(getSlideLeft(i) - track.scrollLeft);
        if (distance < smallestDistance) {
          smallestDistance = distance;
          closest = i;
        }
      }
      return closest;
    }

    function updateUi(activeIdx, announce) {
      var humanIdx = activeIdx + 1;
      counter.textContent = humanIdx + ' / ' + total;

      var prevFocused = prevBtn && document.activeElement === prevBtn;
      var nextFocused = nextBtn && document.activeElement === nextBtn;

      if (prevBtn) prevBtn.disabled = activeIdx <= 0;
      if (nextBtn) nextBtn.disabled = activeIdx >= total - 1;

      // Avoid stranding keyboard focus on a newly disabled boundary button
      if (prevFocused && prevBtn.disabled && nextBtn && !nextBtn.disabled) {
        nextBtn.focus();
      } else if (nextFocused && nextBtn.disabled && prevBtn && !prevBtn.disabled) {
        prevBtn.focus();
      }

      if (announce && statusEl && activeIdx !== settledIndex) {
        statusEl.textContent = 'Gambar ' + humanIdx + ' daripada ' + total;
      }
      settledIndex = activeIdx;
    }

    function scrollToSlide(targetIdx) {
      var clamped = Math.max(0, Math.min(total - 1, targetIdx));
      var targetLeft =
        clamped === total - 1
          ? track.scrollWidth - track.clientWidth
          : getSlideLeft(clamped);

      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    }

    // Live counter update throttled per animation frame
    track.addEventListener(
      'scroll',
      function () {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(function () {
          rafId = null;
          var idx = getClosestIndex();
          counter.textContent = idx + 1 + ' / ' + total;
        });

        // Fallback settle detection when scrollend is unavailable
        if (!('onscrollend' in window)) {
          window.clearTimeout(fallbackTimer);
          fallbackTimer = window.setTimeout(function () {
            updateUi(getClosestIndex(), true);
          }, 120);
        }
      },
      { passive: true }
    );

    if ('onscrollend' in window) {
      track.addEventListener('scrollend', function () {
        updateUi(getClosestIndex(), true);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        scrollToSlide(getClosestIndex() - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        scrollToSlide(getClosestIndex() + 1);
      });
    }

    // Keep counter and button states accurate on resize / orientation change
    var syncOnResize = function () {
      updateUi(getClosestIndex(), false);
    };
    window.addEventListener('resize', syncOnResize, { passive: true });
    window.addEventListener('orientationchange', function () {
      window.setTimeout(syncOnResize, 150);
    });

    // Initial silent sync
    updateUi(0, false);
  });
})();
