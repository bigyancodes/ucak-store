(() => {
  'use strict';

  const translations = {
    id: {
      pageTitle: 'UCAK Store | Kerupuk Ikan & Kemplang Premium',
      metaDescription: 'UCAK Store — Kerupuk ikan dan kemplang premium khas Palembang.',
      skipToContent: 'Langsung ke konten',
      brandAria: 'Beranda UCAK Store',
      heroAria: 'Sambutan UCAK Store',
      mainNavLabel: 'Navigasi utama',
      languageLabel: 'Pilih bahasa',
      navHome: 'Beranda',
      navProducts: 'Produk',
      navAbout: 'Tentang',
      navContact: 'Kontak',
      navFaq: 'Tanya Jawab',
      faqKicker: 'Tanya Jawab',
      faqHeading: 'Pertanyaan yang sering diajukan.',
      faqOrderQ: 'Bagaimana cara memesan?',
      faqOrderA: 'Pesan lewat WhatsApp, bisa dengan formulir pesanan di bawah atau tombol WhatsApp di setiap produk. Anda juga bisa mengirim pesan ke Instagram @ucakstore.id.',
      faqShippingQ: 'Apakah bisa dikirim ke kota saya?',
      faqShippingA: 'Bisa. UCAK Store mengirim ke seluruh Indonesia. Ongkos kirim tergantung kota tujuan dan akan diinformasikan lewat WhatsApp.',
      faqPriceQ: 'Berapa harganya?',
      faqPriceA: 'Harga dan ketersediaan stok diinformasikan langsung lewat WhatsApp, termasuk total dengan ongkos kirim.',
      faqIngredientsQ: 'Terbuat dari apa?',
      faqIngredientsA: 'Dibuat dari ikan tenggiri pilihan, tepung, air, dan garam, sesuai komposisi pada kemasan.',
      faqHalalQ: 'Apakah produknya halal?',
      faqHalalA: 'Ya, produk UCAK Store halal, seperti tercantum pada kemasan.',
      faqStorageQ: 'Bagaimana agar tetap renyah?',
      faqStorageA: 'Tutup kemasan rapat setelah dibuka dan simpan di tempat kering dan sejuk, jauh dari sinar matahari langsung.',
      heroEyebrow: 'Khas Palembang',
      heroTitle: 'Kerupuk Ikan &amp;<br>Kemplang <em>Premium</em>',
      heroDescription: 'Dari ikan tenggiri pilihan, fresh, renyah, higienis, dan autentik. Siap dikirim ke seluruh Indonesia.',
      shopNow: 'Belanja Sekarang',
      shopAria: 'Belanja produk UCAK Store',
      explore: 'Jelajahi',
      exploreAria: 'Lihat produk',
      productKicker: 'Pilihan UCAK',
      productHeading: 'Rasa autentik dalam<br>setiap kerenyahan.',
      productIntro: 'Dibuat dari bahan pilihan dengan cita rasa khas Palembang.',
      fishCracker: 'Kerupuk Ikan',
      roundCrackers: 'Kerupuk Bulat',
      roundDescription: 'Ringan, renyah, dan gurih. Cocok untuk camilan maupun pelengkap hidangan.',
      curlyKemplang: 'Kemplang Keriting',
      curlyDescription: 'Tekstur khas dengan rasa ikan yang kuat dan aroma gurih yang menggoda.',
      grilledKemplang: 'Kemplang Panggang',
      grilledDescription: 'Dipanggang hingga matang sempurna untuk rasa lebih ringan dan tetap renyah.',
      orderProduct: 'Pesan produk',
      bestSeller: 'Paling Laris',
      signatureProduct: 'Produk Khas',
      premiumChoice: 'Pilihan Premium',
      roundImageAlt: 'Kerupuk ikan bulat UCAK dalam kemasan premium',
      curlyImageAlt: 'Kemplang keriting UCAK dalam kemasan premium',
      premiumImageAlt: 'Kemplang bulat premium UCAK dalam kemasan bening',
      aboutKicker: 'Tentang Kami',
      aboutHeading: 'Dari Palembang,<br>untuk seluruh Indonesia.',
      aboutDescription: 'UCAK Store menghadirkan kerupuk ikan dan kemplang dengan rasa autentik, bahan pilihan, serta proses produksi yang bersih. Setiap kemasan dibuat untuk menjaga kualitas hingga sampai ke tangan Anda.',
      authenticTaste: 'Rasa autentik',
      safeEnjoy: 'Aman dinikmati',
      neatlyPacked: 'Dikemas rapi',
      storyImageAria: 'Pemandangan Sungai Musi, Jembatan Ampera, dan bahan tradisional khas Palembang',
      orderKicker: 'Pesan Sekarang',
      contactHeading: 'Siap menikmati cita rasa khas Palembang?',
      contactDescription: 'Hubungi UCAK Store untuk informasi harga, stok, dan pengiriman.',
      contactInstagram: 'Hubungi via Instagram',
      contactWhatsApp: 'Hubungi via WhatsApp',
      whatsappNumberDisplay: '+62 812-7358-5117',
      floatingWaTooltip: 'Chat WhatsApp Kami',
      waMsgRound: 'Halo UCAK Store, saya ingin pesan Kerupuk Bulat.',
      waMsgCurly: 'Halo UCAK Store, saya ingin pesan Kemplang Keriting.',
      waMsgGrilled: 'Halo UCAK Store, saya ingin pesan Kemplang Panggang.',
      watchVideo: 'Tonton Video',
      videoUnsupported: 'Browser Anda tidak mendukung tayangan video.',
      videoKicker: 'Favorit Seluruh Keluarga',
      videoHeading: 'Kerenyahan autentik yang<br>disukai anak &amp; keluarga.',
      videoDescription: 'Lihat langsung keceriaan menikmati Kerupuk Ikan & Kemplang UCAK Store yang renyah, gurih, dan lezat.',
      orderNowWa: 'Pesan via WhatsApp',
      formKicker: 'Formulir Pesanan',
      formHeading: 'Susun pesanan Anda, kirim lewat WhatsApp.',
      formDescription: 'Isi detail di bawah ini. Pesan WhatsApp akan terisi otomatis, tinggal kirim.',
      formProduct: 'Produk',
      formMixed: 'Campuran / lebih dari satu produk',
      formQuantity: 'Jumlah (bungkus)',
      formDecrease: 'Kurangi jumlah',
      formIncrease: 'Tambah jumlah',
      formName: 'Nama',
      formNameError: 'Mohon isi nama Anda.',
      formCity: 'Kota pengiriman',
      formCityError: 'Mohon isi kota tujuan pengiriman.',
      formNote: 'Catatan (opsional)',
      formRemember: 'Ingat nama dan kota saya di perangkat ini',
      formSubmit: 'Kirim Pesanan via WhatsApp',
      orderGreeting: 'Halo UCAK Store, saya ingin memesan:',
      orderLineProduct: 'Produk',
      orderLineQuantity: 'Jumlah',
      orderUnit: 'bungkus',
      orderLineName: 'Nama',
      orderLineCity: 'Kota pengiriman',
      orderLineNote: 'Catatan',
      orderClosing: 'Mohon info total harga dan ongkos kirimnya. Terima kasih!',
      copyNumber: 'Salin',
      copyNumberDone: 'Tersalin',
      copyNumberStatus: 'Nomor WhatsApp disalin ke clipboard.',
      backToTop: 'Kembali ke atas',
      zoomPhoto: 'Perbesar foto',
      prevPhoto: 'Foto sebelumnya',
      nextPhoto: 'Foto berikutnya',
      closePhoto: 'Tutup foto',
      shareSite: 'Bagikan',
      shareCopied: 'Tautan disalin',
      shareText: 'Kerupuk ikan & kemplang premium khas Palembang dari UCAK Store.',
      footerTagline: 'Kerupuk ikan & kemplang premium khas Palembang.',
      rights: 'Hak cipta dilindungi.',
      menuOpen: 'Buka menu',
      menuClose: 'Tutup menu',
      whatsappMessage: 'Halo UCAK Store, saya ingin bertanya tentang produk.',
      whatsappMissing: 'Tambahkan nomor WhatsApp di file js/script.js pada variabel whatsappNumber.'
    },
    en: {
      pageTitle: 'UCAK Store | Premium Fish Crackers & Kemplang',
      metaDescription: 'UCAK Store — Premium Palembang fish crackers and kemplang.',
      skipToContent: 'Skip to content',
      brandAria: 'UCAK Store home',
      heroAria: 'Welcome to UCAK Store',
      mainNavLabel: 'Main navigation',
      languageLabel: 'Choose language',
      navHome: 'Home',
      navProducts: 'Products',
      navAbout: 'About',
      navContact: 'Contact',
      navFaq: 'FAQ',
      faqKicker: 'FAQ',
      faqHeading: 'Frequently asked questions.',
      faqOrderQ: 'How do I order?',
      faqOrderA: 'Order on WhatsApp, either with the order form below or the WhatsApp button on each product. You can also send a message on Instagram @ucakstore.id.',
      faqShippingQ: 'Can you deliver to my city?',
      faqShippingA: 'Yes. UCAK Store delivers across Indonesia. Shipping cost depends on the destination city and is confirmed on WhatsApp.',
      faqPriceQ: 'How much does it cost?',
      faqPriceA: 'Prices and stock availability are shared directly on WhatsApp, including the total with shipping.',
      faqIngredientsQ: 'What is it made of?',
      faqIngredientsA: 'Made from selected Spanish mackerel, flour, water and salt, as listed on the packaging.',
      faqHalalQ: 'Are the products halal?',
      faqHalalA: 'Yes, UCAK Store products are halal, as stated on the packaging.',
      faqStorageQ: 'How do I keep them crispy?',
      faqStorageA: 'Close the pack tightly after opening and store it in a cool, dry place away from direct sunlight.',
      heroEyebrow: 'Authentic Palembang',
      heroTitle: 'Premium Fish Crackers<br>&amp; <em>Kemplang</em>',
      heroDescription: 'Made with selected Spanish mackerel for a fresh, crispy, hygienic, and authentic taste. Ready for delivery across Indonesia.',
      shopNow: 'Shop Now',
      shopAria: 'Shop UCAK Store products',
      explore: 'Explore',
      exploreAria: 'View products',
      productKicker: 'UCAK Selection',
      productHeading: 'Authentic flavour in<br>every crispy bite.',
      productIntro: 'Made from carefully selected ingredients with the signature taste of Palembang.',
      fishCracker: 'Fish Crackers',
      roundCrackers: 'Round Fish Crackers',
      roundDescription: 'Light, crispy, and savoury. Perfect as a snack or a delicious side for your meal.',
      curlyKemplang: 'Curly Kemplang',
      curlyDescription: 'A distinctive texture with a rich fish flavour and an irresistible savoury aroma.',
      grilledKemplang: 'Grilled Kemplang',
      grilledDescription: 'Grilled to perfection for a lighter taste while keeping every bite satisfyingly crisp.',
      orderProduct: 'Order product',
      bestSeller: 'Best Seller',
      signatureProduct: 'Signature',
      premiumChoice: 'Premium Choice',
      roundImageAlt: 'UCAK round fish crackers in premium packaging',
      curlyImageAlt: 'UCAK curly kemplang in premium packaging',
      premiumImageAlt: 'UCAK premium round kemplang in clear packaging',
      aboutKicker: 'About Us',
      aboutHeading: 'From Palembang,<br>to all of Indonesia.',
      aboutDescription: 'UCAK Store brings you authentic fish crackers and kemplang made with selected ingredients and a clean production process. Every pack is carefully prepared to preserve its quality until it reaches you.',
      authenticTaste: 'Authentic taste',
      safeEnjoy: 'Safe to enjoy',
      neatlyPacked: 'Carefully packed',
      storyImageAria: 'Scenic Musi River view with Ampera Bridge and traditional Palembang ingredients',
      orderKicker: 'Order Now',
      contactHeading: 'Ready to enjoy the authentic taste of Palembang?',
      contactDescription: 'Contact UCAK Store for pricing, stock availability, and delivery information.',
      contactInstagram: 'Contact via Instagram',
      contactWhatsApp: 'Contact via WhatsApp',
      whatsappNumberDisplay: '+62 812-7358-5117',
      floatingWaTooltip: 'Chat with Us on WhatsApp',
      waMsgRound: 'Hello UCAK Store, I would like to order Round Fish Crackers.',
      waMsgCurly: 'Hello UCAK Store, I would like to order Curly Kemplang.',
      waMsgGrilled: 'Hello UCAK Store, I would like to order Grilled Kemplang.',
      watchVideo: 'Watch Video',
      videoUnsupported: 'Your browser does not support video playback.',
      videoKicker: 'Family Favorite',
      videoHeading: 'Authentic crunch loved by<br>kids &amp; families.',
      videoDescription: 'Watch the joyful moments of enjoying crispy and savory UCAK Store fish crackers.',
      orderNowWa: 'Order via WhatsApp',
      formKicker: 'Order Form',
      formHeading: 'Build your order, send it on WhatsApp.',
      formDescription: 'Fill in the details below. Your WhatsApp message is written for you, just press send.',
      formProduct: 'Product',
      formMixed: 'Mixed / more than one product',
      formQuantity: 'Quantity (packs)',
      formDecrease: 'Decrease quantity',
      formIncrease: 'Increase quantity',
      formName: 'Name',
      formNameError: 'Please enter your name.',
      formCity: 'Delivery city',
      formCityError: 'Please enter the delivery city.',
      formNote: 'Note (optional)',
      formRemember: 'Remember my name and city on this device',
      formSubmit: 'Send Order via WhatsApp',
      orderGreeting: 'Hello UCAK Store, I would like to order:',
      orderLineProduct: 'Product',
      orderLineQuantity: 'Quantity',
      orderUnit: 'packs',
      orderLineName: 'Name',
      orderLineCity: 'Delivery city',
      orderLineNote: 'Note',
      orderClosing: 'Please let me know the total price and shipping cost. Thank you!',
      copyNumber: 'Copy',
      copyNumberDone: 'Copied',
      copyNumberStatus: 'WhatsApp number copied to clipboard.',
      backToTop: 'Back to top',
      zoomPhoto: 'Enlarge photo',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      closePhoto: 'Close photo',
      shareSite: 'Share',
      shareCopied: 'Link copied',
      shareText: 'Premium Palembang fish crackers & kemplang from UCAK Store.',
      footerTagline: 'Premium Palembang fish crackers & kemplang.',
      rights: 'All rights reserved.',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      whatsappMessage: 'Hello UCAK Store, I would like to ask about your products.',
      whatsappMissing: 'Add your WhatsApp number in js/script.js under the whatsappNumber variable.'
    }
  };

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const year = document.getElementById('year');
  const langButtons = [...document.querySelectorAll('.lang-btn')];
  const metaDescription = document.getElementById('metaDescription');
  const parallaxCards = [...document.querySelectorAll('[data-parallax-card]')];

  // WhatsApp number configured for UCAK Store (+6281273585117)
  const whatsappNumber = '6281273585117';
  const LANGUAGE_KEY = 'ucakLanguage';

  // localStorage can throw (privacy mode, blocked cookies, sandboxed frames).
  // A failure here must not stop the rest of the page from working.
  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (error) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (error) { /* ignore */ }
    },
    remove(key) {
      try { window.localStorage.removeItem(key); } catch (error) { /* ignore */ }
    }
  };

  const SUPPORTED_LANGUAGES = ['id', 'en'];

  function languageFromUrl() {
    try {
      const value = new URLSearchParams(window.location.search).get('lang');
      return SUPPORTED_LANGUAGES.includes(value) ? value : null;
    } catch (error) {
      return null;
    }
  }

  // First visit with no saved choice: use English only for visitors whose
  // browser prefers English and lists no Indonesian at all.
  function languageFromBrowser() {
    const preferred = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
      .map((code) => String(code).toLowerCase());
    if (preferred.some((code) => code.startsWith('id'))) return 'id';
    return preferred[0] && preferred[0].startsWith('en') ? 'en' : 'id';
  }

  // Priority: ?lang= link > saved choice > browser preference.
  function initialLanguage() {
    const stored = storage.get(LANGUAGE_KEY);
    return languageFromUrl() || (SUPPORTED_LANGUAGES.includes(stored) ? stored : null) || languageFromBrowser();
  }

  // Keep ?lang= in the address bar in sync so a copied link opens in the same
  // language. Only rewrites the URL when it already has a ?lang= parameter or
  // the visitor actively switches language.
  function syncLanguageInUrl(language, force) {
    if (!window.history || !window.history.replaceState) return;
    try {
      const url = new URL(window.location.href);
      if (!force && !url.searchParams.has('lang')) return;
      url.searchParams.set('lang', language);
      window.history.replaceState(null, '', url);
    } catch (error) { /* ignore (e.g. file:// pages) */ }
  }

  let currentLanguage = initialLanguage();

  if (year) year.textContent = new Date().getFullYear();

  function t(key) {
    return translations[currentLanguage][key] || translations.id[key] || key;
  }

  function updateWhatsAppLink() {
    const waLinks = document.querySelectorAll('#whatsappLink, .wa-link, [data-wa-msg]');
    if (whatsappNumber) {
      const defaultMessage = encodeURIComponent(t('whatsappMessage'));
      waLinks.forEach((link) => {
        const msgKey = link.dataset.waMsg;
        const message = msgKey ? encodeURIComponent(t(msgKey)) : defaultMessage;
        link.href = `https://wa.me/${whatsappNumber}?text=${message}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.onclick = null;
      });
    } else {
      waLinks.forEach((link) => {
        link.removeAttribute('target');
        link.removeAttribute('rel');
        link.href = '#';
        link.onclick = (event) => {
          event.preventDefault();
          alert(t('whatsappMissing'));
        };
      });
    }
  }

  function applyLanguage(language) {
    currentLanguage = language === 'en' ? 'en' : 'id';
    const dictionary = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;
    document.title = dictionary.pageTitle;
    if (metaDescription) metaDescription.content = dictionary.metaDescription;

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key] !== undefined) element.textContent = dictionary[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((element) => {
      const key = element.dataset.i18nHtml;
      if (dictionary[key] !== undefined) element.innerHTML = dictionary[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const key = element.dataset.i18nAria;
      if (dictionary[key] !== undefined) element.setAttribute('aria-label', dictionary[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
      const key = element.dataset.i18nAlt;
      if (dictionary[key] !== undefined) element.setAttribute('alt', dictionary[key]);
    });

    langButtons.forEach((button) => {
      const isActive = button.dataset.lang === currentLanguage;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    storage.set(LANGUAGE_KEY, currentLanguage);
    menuToggle.setAttribute('aria-label', isMenuOpen() ? t('menuClose') : t('menuOpen'));
    updateWhatsAppLink();
  }

  // Everything outside the header is hidden from keyboard and screen readers
  // while the full-screen mobile menu is open.
  const backgroundRegions = [...document.querySelectorAll('.skip-link, main, .site-footer, .floating-whatsapp, .back-to-top')];

  function isMenuOpen() {
    return mainNav.classList.contains('open');
  }

  function setMenu(open, { returnFocus = false } = {}) {
    const wasOpen = isMenuOpen();
    menuToggle.classList.toggle('open', open);
    mainNav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? t('menuClose') : t('menuOpen'));
    backgroundRegions.forEach((region) => {
      if (open) region.setAttribute('inert', '');
      else region.removeAttribute('inert');
    });
    if (open && !wasOpen && navLinks[0]) navLinks[0].focus({ preventScroll: true });
    if (!open && wasOpen && returnFocus) menuToggle.focus({ preventScroll: true });
  }

  langButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(button.dataset.lang);
      syncLanguageInUrl(currentLanguage, true);
    });
  });

  menuToggle.addEventListener('click', () => setMenu(!isMenuOpen(), { returnFocus: true }));
  navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
      event.preventDefault();
      setMenu(false, { returnFocus: true });
    }
  });

  const backToTop = document.getElementById('backToTop');

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 30);
    if (backToTop) backToTop.classList.toggle('is-shown', window.scrollY > window.innerHeight * 1.2);
  }

  // Only sections that have a menu entry can become "active". Sections without
  // one (such as the video showcase) keep the previous link highlighted instead
  // of leaving the menu with nothing selected.
  const navTargets = new Set(navLinks.map((link) => link.getAttribute('href')));
  const trackedSections = sections.filter((section) => navTargets.has(`#${section.id}`));

  function updateActiveNav() {
    const marker = window.scrollY + window.innerHeight * 0.33;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let currentId = trackedSections.length ? trackedSections[0].id : '';
    trackedSections.forEach((section) => {
      if (marker >= section.offsetTop) currentId = section.id;
    });
    // The last section is often too short to reach the marker; select it once
    // the visitor has scrolled to the end of the page.
    if (atBottom && trackedSections.length) currentId = trackedSections[trackedSections.length - 1].id;
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  const revealTargets = document.querySelectorAll('.reveal:not(.is-visible)');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    // Older browsers: show everything rather than leaving content invisible.
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  // Batch scroll work into one update per animation frame.
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateHeader();
      updateActiveNav();
      scrollTicking = false;
    });
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820 && isMenuOpen()) setMenu(false);
  });


  const supportsFinePointer = window.matchMedia('(pointer:fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (supportsFinePointer && !prefersReducedMotion) {
    parallaxCards.forEach((card) => {
      // mousemove fires far more often than the screen refreshes; apply only
      // the latest position once per frame.
      let pending = null;
      card.addEventListener('mousemove', (event) => {
        const firstInFrame = pending === null;
        pending = { x: event.clientX, y: event.clientY };
        if (!firstInFrame) return;
        window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = (pending.x - rect.left) / rect.width;
          const y = (pending.y - rect.top) / rect.height;
          card.style.setProperty('--move-x', `${(x - 0.5) * 18}px`);
          card.style.setProperty('--move-y', `${(y - 0.5) * 18}px`);
          pending = null;
        });
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--move-x', '0px');
        card.style.setProperty('--move-y', '0px');
      });
    });
  }

  // Product photo viewer: opens the full-size photo in a modal dialog.
  const photoDialog = document.getElementById('photoDialog');
  const photoButtons = [...document.querySelectorAll('.product-zoom')];
  let photoIndex = 0;

  function showPhoto(index) {
    photoIndex = (index + photoButtons.length) % photoButtons.length;
    const button = photoButtons[photoIndex];
    const base = button.dataset.photo;
    const title = t(button.dataset.photoTitle);
    document.getElementById('photoDialogWebp').srcset = `${base}.webp`;
    const image = document.getElementById('photoDialogImg');
    image.src = `${base}.jpg`;
    image.alt = button.closest('.product-card').querySelector('.product-media img').alt;
    document.getElementById('photoDialogTitle').textContent = title;
  }

  if (photoDialog && typeof photoDialog.showModal === 'function' && photoButtons.length) {
    photoButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        showPhoto(index);
        photoDialog.showModal();
        document.body.classList.add('dialog-open');
      });
    });
    photoDialog.querySelectorAll('[data-photo-step]').forEach((button) => {
      button.addEventListener('click', () => showPhoto(photoIndex + Number(button.dataset.photoStep)));
    });
    document.getElementById('photoDialogClose').addEventListener('click', () => photoDialog.close());
    photoDialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') showPhoto(photoIndex + 1);
      if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1);
    });
    // Clicking the dark backdrop (outside the photo) closes the viewer.
    photoDialog.addEventListener('click', (event) => {
      if (event.target === photoDialog) photoDialog.close();
    });
    photoDialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
  } else {
    // Very old browsers without <dialog>: hide the zoom buttons.
    photoButtons.forEach((button) => { button.hidden = true; });
  }

  // Copy the WhatsApp number (for visitors who prefer saving the contact).
  const copyButton = document.getElementById('copyNumber');
  const copyStatus = document.getElementById('copyStatus');
  let copyResetTimer = null;

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand('copy');
      helper.remove();
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  if (copyButton && whatsappNumber) {
    copyButton.hidden = false;
    const label = copyButton.querySelector('[data-i18n]');
    copyButton.addEventListener('click', () => {
      copyText(`+${whatsappNumber}`).then(() => {
        label.textContent = t('copyNumberDone');
        copyButton.classList.add('is-done');
        if (copyStatus) copyStatus.textContent = t('copyNumberStatus');
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          label.textContent = t('copyNumber');
          copyButton.classList.remove('is-done');
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      }).catch(() => { /* leave the number visible for manual copying */ });
    });
  }

  // Share the site: native share sheet on phones, copy link elsewhere.
  const shareButton = document.getElementById('shareSite');
  if (shareButton) {
    const shareLabel = shareButton.querySelector('[data-i18n]');
    let shareResetTimer = null;
    shareButton.addEventListener('click', async () => {
      const url = new URL(window.location.href);
      url.hash = '';
      url.searchParams.set('lang', currentLanguage);
      const shareData = { title: t('pageTitle'), text: t('shareText'), url: url.toString() };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (error) {
          if (error && error.name === 'AbortError') return; // visitor closed the sheet
        }
      }
      try {
        await copyText(shareData.url);
        shareLabel.textContent = t('shareCopied');
        if (copyStatus) copyStatus.textContent = t('shareCopied');
        clearTimeout(shareResetTimer);
        shareResetTimer = setTimeout(() => {
          shareLabel.textContent = t('shareSite');
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      } catch (error) { /* nothing else to fall back to */ }
    });
  }

  // Order form: builds a pre-filled WhatsApp message from the visitor's choices.
  const orderForm = document.getElementById('orderForm');

  const MIN_QUANTITY = 1;
  const MAX_QUANTITY = 999;

  /** Turns any input into a whole number of packs between 1 and 999. */
  function clampQuantity(value) {
    const number = Math.round(Number(value));
    if (!Number.isFinite(number) || number < MIN_QUANTITY) return MIN_QUANTITY;
    return Math.min(number, MAX_QUANTITY);
  }

  /**
   * Builds the WhatsApp order message.
   * @param {{product: string, quantity: number, name: string, city: string, note?: string}} data
   *   `product` is a translation key such as "curlyKemplang".
   * @param {(key: string) => string} t  Translation lookup for the current language.
   */
  function buildOrderMessage(data, t) {
    const lines = [
      t('orderGreeting'),
      `- ${t('orderLineProduct')}: ${t(data.product)}`,
      `- ${t('orderLineQuantity')}: ${clampQuantity(data.quantity)} ${t('orderUnit')}`,
      `- ${t('orderLineName')}: ${String(data.name).trim()}`,
      `- ${t('orderLineCity')}: ${String(data.city).trim()}`
    ];
    const note = data.note ? String(data.note).trim() : '';
    if (note) lines.push(`- ${t('orderLineNote')}: ${note}`);
    lines.push('', t('orderClosing'));
    return lines.join('\n');
  }

  /** Full wa.me link for a phone number (digits only, with country code). */
  function whatsappUrl(number, message) {
    const digits = String(number).replace(/\D/g, '');
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }


  // Returning customers can opt in to having their name and city filled in.
  // Stored only in this browser; unticking the box and sending clears it.
  const CUSTOMER_KEY = 'ucakCustomer';

  function loadCustomer() {
    try {
      const saved = JSON.parse(storage.get(CUSTOMER_KEY) || 'null');
      return saved && typeof saved === 'object' ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function rememberCustomer(remember, data) {
    if (remember) storage.set(CUSTOMER_KEY, JSON.stringify({ name: data.name, city: data.city }));
    else storage.remove(CUSTOMER_KEY);
  }

  if (orderForm) {
    const quantityInput = orderForm.elements.quantity;
    const savedCustomer = loadCustomer();
    if (savedCustomer) {
      if (typeof savedCustomer.name === 'string') orderForm.elements.name.value = savedCustomer.name.slice(0, 80);
      if (typeof savedCustomer.city === 'string') orderForm.elements.city.value = savedCustomer.city.slice(0, 80);
      orderForm.elements.remember.checked = true;
    }

    orderForm.querySelectorAll('[data-qty-step]').forEach((button) => {
      button.addEventListener('click', () => {
        quantityInput.value = clampQuantity(Number(quantityInput.value) + Number(button.dataset.qtyStep));
      });
    });
    quantityInput.addEventListener('change', () => {
      quantityInput.value = clampQuantity(quantityInput.value);
    });

    // Clear the error state as soon as the visitor starts fixing a field.
    orderForm.addEventListener('input', (event) => {
      const field = event.target.closest('.field');
      if (field && event.target.value.trim()) field.classList.remove('has-error');
    });

    orderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = {
        product: orderForm.elements.product.value,
        quantity: clampQuantity(quantityInput.value),
        name: orderForm.elements.name.value.trim(),
        city: orderForm.elements.city.value.trim(),
        note: orderForm.elements.note.value.trim()
      };

      let firstInvalid = null;
      ['name', 'city'].forEach((fieldName) => {
        const input = orderForm.elements[fieldName];
        const invalid = !data[fieldName];
        input.closest('.field').classList.toggle('has-error', invalid);
        input.setAttribute('aria-invalid', String(invalid));
        if (invalid && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (!whatsappNumber) {
        alert(t('whatsappMissing'));
        return;
      }

      rememberCustomer(orderForm.elements.remember.checked, data);

      const url = whatsappUrl(whatsappNumber, buildOrderMessage(data, t));
      // A real link click opens WhatsApp in a new tab without popup blockers
      // stepping in. (window.open with 'noopener' always returns null, so it
      // can't be used to detect a blocked popup.)
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  }

  // Pause the showcase video when it scrolls out of view so it doesn't keep
  // playing (and downloading) in the background.
  const promoVideo = document.getElementById('promoVideo');
  if (promoVideo && 'IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting && !promoVideo.paused) promoVideo.pause();
      });
    }, { threshold: 0.2 });
    videoObserver.observe(promoVideo);
  }

  // Closed <details> hide their answers on paper, so open every FAQ item for
  // printing and restore the visitor's own open/closed state afterwards.
  const faqItems = [...document.querySelectorAll('.faq-item')];
  let faqStateBeforePrint = null;
  window.addEventListener('beforeprint', () => {
    faqStateBeforePrint = faqItems.map((item) => item.open);
    faqItems.forEach((item) => { item.open = true; });
  });
  window.addEventListener('afterprint', () => {
    if (!faqStateBeforePrint) return;
    faqItems.forEach((item, index) => { item.open = faqStateBeforePrint[index]; });
    faqStateBeforePrint = null;
  });

  applyLanguage(currentLanguage);
  syncLanguageInUrl(currentLanguage, false);
  updateHeader();
  updateActiveNav();
})();
