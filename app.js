/**
 * NAUTILUS - Librería Virtual de Ciencia Ficción
 * Lógica Principal
 */

document.addEventListener('DOMContentLoaded', () => {
  // State variables
  let filteredBooks = [...BOOKS_DATA];
  let currentPage = 1;
  const itemsPerPage = 24;
  let cart = [];
  let activeDetailBook = null;
  let selectedRecommendation = 'yes'; // 'yes' or 'no'

  // DOM Elements
  const booksGrid = document.getElementById('books-grid');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const searchInput = document.getElementById('search-input');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const sortSelect = document.getElementById('sort-select');
  const booksCounter = document.getElementById('books-counter');
  const heroShowcaseContainer = document.getElementById('hero-showcase-container');
  
  // Cart DOM Elements
  const cartBtn = document.getElementById('cart-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartCountBadge = document.getElementById('cart-count');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartTotal = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');

  // Book Detail Modal DOM Elements
  const detailModalOverlay = document.getElementById('detail-modal-overlay');
  const closeDetailBtn = document.getElementById('close-detail-btn');
  const detailCoverImg = document.getElementById('detail-cover-img');
  const detailCoverTitle = document.getElementById('detail-cover-title');
  const detailCoverAuthor = document.getElementById('detail-cover-author');
  const detailCategory = document.getElementById('detail-category');
  const detailTitle = document.getElementById('detail-title');
  const detailAuthor = document.getElementById('detail-author');
  const detailYear = document.getElementById('detail-year');
  const detailPrice = document.getElementById('detail-price');
  const detailDescText = document.getElementById('detail-desc-text');
  const detailAddBtn = document.getElementById('detail-add-btn');
  const detailBuyTitle = document.getElementById('detail-buy-title');
  const detailReviewsSummary = document.getElementById('detail-reviews-summary');
  
  // Comments/Reviews DOM Elements
  const commentForm = document.getElementById('comment-form');
  const commentName = document.getElementById('comment-name');
  const commentText = document.getElementById('comment-text');
  const recommendPicker = document.getElementById('recommend-picker');
  const commentsFeed = document.getElementById('comments-feed');

  // Checkout Modal DOM Elements
  const checkoutModalOverlay = document.getElementById('checkout-modal-overlay');
  const closeCheckoutBtn = document.getElementById('close-checkout-btn');
  const checkoutForm = document.getElementById('checkout-form');
  const paySubmitBtn = document.getElementById('pay-submit-btn');
  const checkoutPayTotal = document.getElementById('checkout-pay-total');
  const checkoutSubtotal = document.getElementById('checkout-subtotal');
  const checkoutTotal = document.getElementById('checkout-total');
  const checkoutItemsList = document.getElementById('checkout-items-list');
  const checkoutGridFlow = document.getElementById('checkout-grid-flow');
  const successScreen = document.getElementById('success-screen');
  const successDoneBtn = document.getElementById('success-done-btn');

  // Interactive Card Form inputs
  const cardNumberInput = document.getElementById('card-number');
  const cardHolderInput = document.getElementById('card-holder');
  const cardExpiryInput = document.getElementById('card-expiry');
  const cardCvvInput = document.getElementById('card-cvv');
  const cardNumPreview = document.getElementById('card-num-preview');
  const cardNamePreview = document.getElementById('card-name-preview');
  const cardExpPreview = document.getElementById('card-exp-preview');

  // Receipt Elements
  const receiptTxId = document.getElementById('receipt-tx-id');
  const receiptDate = document.getElementById('receipt-date');
  const receiptPayment = document.getElementById('receipt-payment');
  const receiptTotal = document.getElementById('receipt-total');

  // Library Modal Elements
  const libraryModalOverlay = document.getElementById('library-modal-overlay');
  const closeLibraryBtn = document.getElementById('close-library-btn');
  const libraryEmptyView = document.getElementById('library-empty-view');
  const libraryBooksGrid = document.getElementById('library-books-grid');
  const navBibliotecaBtn = document.getElementById('nav-biblioteca-btn');
  const navTiendaBtn = document.getElementById('nav-tienda-btn');

  // About Modal Elements
  const aboutModalOverlay = document.getElementById('about-modal-overlay');
  const navNosotrosBtn = document.getElementById('nav-nosotros-btn');
  const closeAboutBtn = document.getElementById('close-about-btn');
  const aboutCloseDoneBtn = document.getElementById('about-close-done-btn');

  // Default Mock Reviews Database (Recommended / Not Recommended)
  const defaultComments = {
    cyberpunk: [
      { name: "Hacker_Silice", recommend: "yes", text: "Espectacular. Sentó las bases literarias del género de forma magistral. La prosa es densa y de alta calidad literaria. Una lectura imprescindible para comprender la relación entre tecnología y transhumanismo.", date: "Reseñado el: 12 de junio" },
      { name: "NeoLector", recommend: "yes", text: "Una ambientación magnífica. El ritmo es ágil y las reflexiones filosóficas sobre la mente son insuperables.", date: "Reseñado el: 24 de mayo" }
    ],
    space_opera: [
      { name: "Marta_Estelar", recommend: "yes", text: "Épico. Las intrigas políticas, la mitología ecológica y el misticismo religioso a escala galáctica no tienen rival en la literatura moderna.", date: "Reseñado el: 2 de julio" },
      { name: "CosmosLector", recommend: "yes", text: "Absorbente desde la primera página. La escala cósmica está plasmada con maestría.", date: "Reseñado el: 15 de abril" }
    ],
    dystopia: [
      { name: "LectorCritico", recommend: "yes", text: "Una obra profundamente inquietante y profética. El retrato del control del pensamiento y la manipulación histórica es brillante.", date: "Reseñado el: 18 de junio" },
      { name: "LibreAlbedrio", recommend: "yes", text: "Un clásico atemporal que sigue siendo sumamente relevante en los debates sociales actuales.", date: "Reseñado el: 1 de abril" }
    ],
    time_travel: [
      { name: "Viajero_Fisico", recommend: "yes", text: "Una de las mejores tramas de viajes en el tiempo. Evita las paradojas típicas de forma elegante y mantiene un ritmo narrativo excelente.", date: "Reseñado el: 29 de junio" },
      { name: "Cronologia", recommend: "no", text: "El concepto científico es sólido, pero la narrativa resulta algo monótona a mitad del libro.", date: "Reseñado el: 14 de mayo" }
    ],
    hard_scifi: [
      { name: "Astronoma_G", recommend: "yes", text: "¡Ciencia real y rigurosa! El autor logra que la resolución de problemas de física orbital e ingeniería en condiciones hostiles sea tan emocionante como una novela de aventuras.", date: "Reseñado el: 30 de junio" },
      { name: "FisicoTeorico", recommend: "yes", text: "Para los amantes del rigor técnico. Las explicaciones e hipótesis son impecables y coherentes.", date: "Reseñado el: 8 de junio" }
    ]
  };

  // --- Initial Operations ---
  loadCartFromStorage();
  applyFiltersAndSearch();
  renderHeroShowcase();

  // --- Functions ---

  // Convert ratings to Nautilus-style literary tags
  function getReviewStatus(rating) {
    if (rating >= 4.8) {
      return { text: "Obra maestra indispensable", class: "positive" };
    } else if (rating >= 4.5) {
      return { text: "Lectura altamente recomendada", class: "positive" };
    } else if (rating >= 4.0) {
      return { text: "Reseñas muy favorables", class: "positive" };
    } else {
      return { text: "Opiniones encontradas", class: "mixed" };
    }
  }

  // Nautilus discount calculation helper
  function getBookDiscount(book) {
    // We add slight discount opportunities for specific books to feel active
    const hasDiscount = (book.id % 3 === 0);
    const discountPct = hasDiscount ? [10, 15, 20, 30][book.id % 4] : 0;
    const finalPrice = book.price;
    const originalPrice = hasDiscount ? finalPrice / (1 - discountPct / 100) : finalPrice;
    
    return {
      hasDiscount,
      discountPct,
      finalPrice,
      originalPrice
    };
  }

  // Render hero featured showcase (Dune by default, or the top book in category)
  function renderHeroShowcase() {
    const featuredBook = BOOKS_DATA.find(b => b.id === 1) || filteredBooks[0];
    if (!featuredBook) {
      heroShowcaseContainer.innerHTML = '';
      return;
    }

    const { hasDiscount, discountPct, finalPrice, originalPrice } = getBookDiscount(featuredBook);
    const reviewStatus = getReviewStatus(featuredBook.rating);

    heroShowcaseContainer.innerHTML = `
      <div class="hero-featured-cover" style="background-image: url('${featuredBook.coverUrl}')"></div>
      <div class="hero-featured-info">
        <span class="hero-tag">Selección Destacada</span>
        <h2 class="hero-title">${featuredBook.title}</h2>
        <span class="hero-review-badge">${reviewStatus.text}</span>
        <p class="hero-description">${featuredBook.description}</p>
        
        <div class="hero-buy-bar">
          <div class="price-block">
            <div class="price-details">
              ${hasDiscount ? `<span class="original-price">$${originalPrice.toFixed(2)}</span>` : ''}
              <span class="final-price ${hasDiscount ? 'discounted' : ''}">$${finalPrice.toFixed(2)}</span>
            </div>
          </div>
          <button class="btn btn-primary add-to-cart-hero-btn">Añadir al carrito</button>
        </div>
      </div>
    `;

    heroShowcaseContainer.querySelector('.add-to-cart-hero-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(featuredBook);
    });

    heroShowcaseContainer.querySelector('.hero-featured-cover').addEventListener('click', () => {
      openDetailModal(featuredBook);
    });
  }

  // Render books to the catalog grid
  function renderCatalog(append = false) {
    if (!append) {
      booksGrid.innerHTML = '';
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, filteredBooks.length);
    const booksToRender = filteredBooks.slice(startIndex, endIndex);

    if (booksToRender.length === 0 && !append) {
      booksGrid.innerHTML = `
        <div class="no-results">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" style="width: 40px; height: 40px; opacity: 0.4; margin-bottom: 12px; color: var(--gold-primary);">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M16 12a4 4 0 0 0-8 0"></path>
          </svg>
          <p>No se encontraron obras que coincidan con la búsqueda.</p>
        </div>
      `;
      loadMoreBtn.style.display = 'none';
      return;
    }

    booksToRender.forEach(book => {
      const card = document.createElement('div');
      card.className = 'book-card';
      card.setAttribute('data-category', book.category);
      card.setAttribute('data-id', book.id);

      const coverUrl = book.coverUrl || `./assets/${book.category}.png`;
      const isFallback = coverUrl.includes('assets/');
      const { hasDiscount, discountPct, finalPrice, originalPrice } = getBookDiscount(book);
      const reviewStatus = getReviewStatus(book.rating);

      card.innerHTML = `
        <div class="book-cover-wrapper">
          <div class="book-cover ${isFallback ? 'fallback-cover' : 'real-cover'}" style="background-image: url('${coverUrl}')">
            <span class="cover-tag">${formatCategoryName(book.category)}</span>
            ${isFallback ? `
              <div class="cover-details" style="position: absolute; bottom: 0; padding: 12px; background: rgba(8,11,15,0.92); width: 100%; border-top: 1px solid var(--border-slate);">
                <h3 class="cover-title" style="font-size: 11px; font-weight: 500; color: var(--text-primary); margin-bottom: 2px;">${book.title.toUpperCase()}</h3>
                <p class="cover-author" style="font-size: 9px; color: var(--text-secondary);">${book.author}</p>
              </div>
            ` : ''}
          </div>
        </div>
        <div class="book-meta">
          <div>
            <h4 class="meta-title">${book.title}</h4>
            <p class="meta-author">${book.author}</p>
          </div>
          <div class="meta-footer">
            <span class="meta-rating ${reviewStatus.class}">${book.rating.toFixed(1)} ★</span>
            
            <div class="price-block">
              <div class="price-details">
                ${hasDiscount ? `<span class="original-price">$${originalPrice.toFixed(2)}</span>` : ''}
                <span class="final-price ${hasDiscount ? 'discounted' : ''}">$${finalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        openDetailModal(book);
      });

      booksGrid.appendChild(card);
    });

    if (endIndex >= filteredBooks.length) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'inline-block';
    }

    booksCounter.textContent = `Mostrando ${filteredBooks.length} de 100 obras`;
  }

  // Filter & Search Logic
  function applyFiltersAndSearch() {
    const query = searchInput.value.toLowerCase().trim();
    const activeCategoryBtn = document.querySelector('.store-tab-btn.active');
    const category = activeCategoryBtn ? activeCategoryBtn.getAttribute('data-category') : 'all';
    const sortBy = sortSelect.value;

    filteredBooks = BOOKS_DATA.filter(book => {
      const matchesCategory = (category === 'all' || book.category === category);
      const matchesSearch = (
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query)
      );
      return matchesCategory && matchesSearch;
    });

    // Sort
    if (sortBy === 'rating-desc') {
      filteredBooks.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price-asc') {
      filteredBooks.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      filteredBooks.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'year-desc') {
      filteredBooks.sort((a, b) => b.year - a.year);
    } else if (sortBy === 'year-asc') {
      filteredBooks.sort((a, b) => a.year - b.year);
    } else {
      filteredBooks.sort((a, b) => a.id - b.id);
    }

    currentPage = 1;
    renderCatalog();
  }

  function formatCategoryName(cat) {
    const map = {
      space_opera: 'Space Opera',
      cyberpunk: 'Cyberpunk',
      dystopia: 'Distopía',
      time_travel: 'Viajes en Tiempo',
      hard_scifi: 'Hard Sci-Fi'
    };
    return map[cat] || cat;
  }

  // --- Cart Management Functions ---

  function addToCart(book) {
    const existing = cart.find(item => item.id === book.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...book, quantity: 1 });
    }
    
    saveCartToStorage();
    updateCartUI();
    animateCartBadge();
    
    showToast(`"${book.title}" añadido a tu selección`);
  }

  function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    saveCartToStorage();
    updateCartUI();
  }

  function updateQuantity(bookId, delta) {
    const item = cart.find(item => item.id === bookId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(bookId);
    } else {
      saveCartToStorage();
      updateCartUI();
    }
  }

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadge.textContent = totalCount;
    
    if (totalCount === 0) {
      cartCountBadge.style.display = 'none';
      checkoutBtn.disabled = true;
      cartItemsContainer.innerHTML = `
        <div class="empty-cart-message">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width: 40px; height: 40px; opacity: 0.3; margin-bottom: 12px; color: var(--gold-primary);">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <p>No has seleccionado ninguna obra.</p>
        </div>
      `;
      cartSubtotal.textContent = '$0.00';
      cartTotal.textContent = '$0.00';
      return;
    }

    cartCountBadge.style.display = 'inline-block';
    checkoutBtn.disabled = false;
    cartItemsContainer.innerHTML = '';

    let subtotal = 0;

    cart.forEach(item => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;

      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <div class="cart-item-cover" style="background-image: url('${item.coverUrl || `./assets/${item.category}.png`}')">
        </div>
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.title}</h4>
          <p class="cart-item-author">${item.author}</p>
          <div class="cart-item-actions">
            <div class="qty-selector">
              <button class="qty-btn minus-btn" data-id="${item.id}">-</button>
              <span class="qty-num">${item.quantity}</span>
              <button class="qty-btn plus-btn" data-id="${item.id}">+</button>
            </div>
            <div class="cart-item-price-delete">
              <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
              <button class="item-delete-btn" data-id="${item.id}" aria-label="Eliminar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 14px; height: 14px;">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;

      itemEl.querySelector('.minus-btn').addEventListener('click', () => updateQuantity(item.id, -1));
      itemEl.querySelector('.plus-btn').addEventListener('click', () => updateQuantity(item.id, 1));
      itemEl.querySelector('.item-delete-btn').addEventListener('click', () => removeFromCart(item.id));

      cartItemsContainer.appendChild(itemEl);
    });

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTotal.textContent = `$${subtotal.toFixed(2)}`;
  }

  function saveCartToStorage() {
    localStorage.setItem('nebula_cart', JSON.stringify(cart));
  }

  function loadCartFromStorage() {
    const stored = localStorage.getItem('nebula_cart');
    if (stored) {
      try {
        cart = JSON.parse(stored);
        updateCartUI();
      } catch (e) {
        cart = [];
      }
    }
  }

  function animateCartBadge() {
    cartCountBadge.style.animation = 'none';
    setTimeout(() => {
      cartCountBadge.style.animation = 'badgePulse 0.3s ease-out';
    }, 10);
  }

  // --- Modal Detail Engine ---

  function openDetailModal(book) {
    activeDetailBook = book;
    
    // Fill cover details
    const coverUrl = book.coverUrl || `./assets/${book.category}.png`;
    const isFallback = coverUrl.includes('assets/');
    detailCoverImg.style.backgroundImage = `url('${coverUrl}')`;
    
    if (isFallback) {
      detailCoverImg.classList.add('fallback-cover');
      detailCoverImg.classList.remove('real-cover');
      detailCoverImg.style.padding = '24px';
      detailCoverTitle.style.display = 'block';
      detailCoverAuthor.style.display = 'block';
      detailCoverTitle.textContent = book.title.toUpperCase();
      detailCoverAuthor.textContent = book.author;
    } else {
      detailCoverImg.classList.add('real-cover');
      detailCoverImg.classList.remove('fallback-cover');
      detailCoverImg.style.padding = '0';
      detailCoverTitle.style.display = 'none';
      detailCoverAuthor.style.display = 'none';
    }
    
    // Fill text info
    detailCategory.textContent = formatCategoryName(book.category).toUpperCase();
    detailTitle.textContent = book.title;
    detailBuyTitle.textContent = book.title;
    detailAuthor.textContent = book.author;
    detailYear.textContent = book.year;
    
    const reviewStatus = getReviewStatus(book.rating);
    detailReviewsSummary.textContent = `${reviewStatus.text} (${book.rating.toFixed(1)} de 5)`;
    detailReviewsSummary.className = `detail-meta-value highlight-blue ${reviewStatus.class}`;

    detailPrice.textContent = `$${book.price.toFixed(2)}`;
    detailDescText.textContent = book.description;

    // Comments render
    renderComments(book.id, book.category);

    // Setup recommendation toggle reset
    setRecommendationValue('yes');

    // Modal display toggle
    detailModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailModal() {
    detailModalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    activeDetailBook = null;
  }

  // --- Comments Storage System ---

  function getBookComments(bookId, category) {
    const stored = localStorage.getItem(`nebula_comments_${bookId}`);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [];
      }
    }
    const fallback = defaultComments[category] || defaultComments.cyberpunk;
    return fallback;
  }

  function renderComments(bookId, category) {
    const comments = getBookComments(bookId, category);
    commentsFeed.innerHTML = '';

    if (comments.length === 0) {
      commentsFeed.innerHTML = `<p class="no-comments" style="color: var(--text-muted); font-size: 13px; font-style: italic;">No hay reseñas todavía para este título en Nautilus.</p>`;
      return;
    }

    comments.forEach(c => {
      const card = document.createElement('div');
      card.className = 'comment-card';
      
      const isRecommended = (c.recommend !== 'no');

      card.innerHTML = `
        <div class="comment-left-user">
          <span class="comment-user">${escapeHtml(c.name)}</span>
          <span class="comment-date">${c.date}</span>
        </div>
        <div class="comment-right-content">
          <div class="comment-recommend-header ${isRecommended ? 'recommended' : 'not-recommended'}">
            ${isRecommended ? `
              <svg viewBox="0 0 24 24" fill="currentColor" style="width: 12px; height: 12px;">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
              </svg>
              <span>Recomienda esta obra</span>
            ` : `
              <svg viewBox="0 0 24 24" fill="currentColor" style="width: 12px; height: 12px;">
                <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"></path>
              </svg>
              <span>No recomienda esta obra</span>
            `}
          </div>
          <p class="comment-text">${escapeHtml(c.text)}</p>
        </div>
      `;
      commentsFeed.appendChild(card);
    });
  }

  function setRecommendationValue(val) {
    selectedRecommendation = val;
    const btns = recommendPicker.querySelectorAll('.recommend-btn');
    btns.forEach(btn => {
      if (btn.getAttribute('data-recommend') === val) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });
  }

  // Thumbs recommend buttons listener
  recommendPicker.querySelectorAll('.recommend-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-recommend');
      setRecommendationValue(val);
    });
  });

  // Handle Comment Submission
  commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!activeDetailBook) return;

    const name = commentName.value.trim();
    const text = commentText.value.trim();
    if (!name || !text) return;

    const newComment = {
      name: name,
      recommend: selectedRecommendation,
      text: text,
      date: 'Reseñado el: Hace unos instantes'
    };

    const currentComments = getBookComments(activeDetailBook.id, activeDetailBook.category);
    currentComments.unshift(newComment);

    localStorage.setItem(`nebula_comments_${activeDetailBook.id}`, JSON.stringify(currentComments));

    // Dynamic rating adjustment based on recommendation ratio
    const positiveReviews = currentComments.filter(c => c.recommend !== 'no').length;
    const totalReviews = currentComments.length;
    const ratingScale = 3 + (positiveReviews / totalReviews) * 2;
    activeDetailBook.rating = ratingScale;
    
    const origBook = BOOKS_DATA.find(b => b.id === activeDetailBook.id);
    if (origBook) origBook.rating = ratingScale;

    // Refresh modal displays
    const reviewStatus = getReviewStatus(ratingScale);
    detailReviewsSummary.textContent = `${reviewStatus.text} (${ratingScale.toFixed(1)} de 5)`;
    detailReviewsSummary.className = `detail-meta-value highlight-blue ${reviewStatus.class}`;
    
    renderComments(activeDetailBook.id, activeDetailBook.category);

    // Reset Form
    commentName.value = '';
    commentText.value = '';
    setRecommendationValue('yes');

    // Refresh grid card rating
    const cardEl = document.querySelector(`.book-card[data-id="${activeDetailBook.id}"]`);
    if (cardEl) {
      const rateLabel = cardEl.querySelector('.meta-rating');
      if (rateLabel) {
        rateLabel.textContent = `${ratingScale.toFixed(1)} ★`;
        rateLabel.className = `meta-rating ${reviewStatus.class}`;
      }
    }

    showToast("¡Tu reseña ha sido publicada en Nautilus!");
  });

  // --- Checkout System & Payment Gateway ---

  function openCheckout() {
    if (cart.length === 0) return;

    cartDrawer.classList.remove('active');
    cartDrawerOverlay.classList.remove('active');

    let subtotal = 0;
    checkoutItemsList.innerHTML = '';

    cart.forEach(item => {
      const total = item.price * item.quantity;
      subtotal += total;

      const row = document.createElement('div');
      row.className = 'summary-item';
      row.innerHTML = `
        <span class="summary-item-name">${item.title} <span class="summary-item-qty">x${item.quantity}</span></span>
        <span class="summary-item-price">$${total.toFixed(2)}</span>
      `;
      checkoutItemsList.appendChild(row);
    });

    checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    checkoutTotal.textContent = `$${subtotal.toFixed(2)}`;
    checkoutPayTotal.textContent = `$${subtotal.toFixed(2)}`;

    checkoutForm.reset();
    cardNumPreview.textContent = '•••• •••• •••• ••••';
    cardNamePreview.textContent = 'NOMBRE DEL TITULAR';
    cardExpPreview.textContent = 'MM/AA';
    
    checkoutGridFlow.classList.remove('hidden');
    successScreen.classList.add('hidden');
    paySubmitBtn.disabled = false;
    paySubmitBtn.innerHTML = `Completar Adquisición <span id="checkout-pay-total">$${subtotal.toFixed(2)}</span>`;

    checkoutModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckout() {
    checkoutModalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  // Credit Card formatting listeners
  cardNumberInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += value[i];
    }
    e.target.value = formatted;
    cardNumPreview.textContent = formatted || '•••• •••• •••• ••••';
  });

  cardHolderInput.addEventListener('input', (e) => {
    cardNamePreview.textContent = e.target.value.toUpperCase() || 'NOMBRE DEL TITULAR';
  });

  cardExpiryInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = value;
    if (value.length > 2) {
      formatted = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = formatted;
    cardExpPreview.textContent = formatted || 'MM/AA';
  });

  // Handle Checkout Purchase Complete
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    paySubmitBtn.disabled = true;
    paySubmitBtn.innerHTML = `
      <svg class="spinner" viewBox="0 0 50 50" style="width: 16px; height: 16px; display: inline-block; vertical-align: middle; margin-right: 8px;">
        <circle class="path" cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"></circle>
      </svg>
      Procesando orden de Nautilus...
    `;

    setTimeout(() => {
      const txNum = Math.floor(1000000000 + Math.random() * 9000000000);
      receiptTxId.textContent = `NAU-TX-${txNum}`;
      
      const now = new Date();
      receiptDate.textContent = now.toLocaleString();
      
      const lastDigits = cardNumberInput.value.slice(-4) || '4444';
      receiptPayment.textContent = `Tarjeta terminada en ${lastDigits}`;
      
      const cartSubAmount = checkoutTotal.textContent;
      receiptTotal.textContent = cartSubAmount;

      // Add to Library storage
      const purchased = getPurchasedBooks();
      cart.forEach(item => {
        const alreadyOwns = purchased.find(p => p.id === item.id);
        if (!alreadyOwns) {
          purchased.push({
            id: item.id,
            title: item.title,
            author: item.author,
            category: item.category,
            coverUrl: item.coverUrl
          });
        }
      });
      localStorage.setItem('nebula_purchased', JSON.stringify(purchased));

      // Reset cart
      cart = [];
      saveCartToStorage();
      updateCartUI();

      // Show Success State
      checkoutGridFlow.classList.add('hidden');
      successScreen.classList.remove('hidden');

    }, 2000);
  });

  // --- Library Modal Management ---

  function getPurchasedBooks() {
    const stored = localStorage.getItem('nebula_purchased');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [];
      }
    }
    return [];
  }

  function openLibrary() {
    const purchased = getPurchasedBooks();
    libraryBooksGrid.innerHTML = '';

    if (purchased.length === 0) {
      libraryEmptyView.style.display = 'block';
      libraryBooksGrid.style.display = 'none';
    } else {
      libraryEmptyView.style.display = 'none';
      libraryBooksGrid.style.display = 'grid';

      purchased.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.setAttribute('data-category', book.category);

        const coverUrl = book.coverUrl || `./assets/${book.category}.png`;
        const isFallback = coverUrl.includes('assets/');

        card.innerHTML = `
          <div class="book-cover-wrapper">
            <div class="book-cover ${isFallback ? 'fallback-cover' : 'real-cover'}" style="background-image: url('${coverUrl}')">
              <span class="cover-tag">${formatCategoryName(book.category)}</span>
              ${isFallback ? `
                <div class="cover-details" style="position: absolute; bottom: 0; padding: 12px; background: rgba(8,11,15,0.92); width: 100%; border-top: 1px solid var(--border-slate);">
                  <h3 class="cover-title" style="font-size: 11px; font-weight: bold; color: white; margin-bottom: 2px;">${book.title.toUpperCase()}</h3>
                  <p class="cover-author" style="font-size: 9px; color: var(--text-secondary);">${book.author}</p>
                </div>
              ` : ''}
            </div>
          </div>
          <div class="book-meta" style="padding: 12px;">
            <h4 class="meta-title" style="font-size: 13px; font-weight: normal;">${book.title}</h4>
            <button class="btn btn-secondary btn-block read-book-btn" style="margin-top: 8px; padding: 6px; font-size: 10px;">
              Leer Obra
            </button>
          </div>
        `;

        card.querySelector('.read-book-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          showToast(`Abriendo el lector digital para "${book.title}"...`);
        });

        card.addEventListener('click', () => {
          openDetailModal(book);
        });

        libraryBooksGrid.appendChild(card);
      });
    }

    libraryModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLibrary() {
    libraryModalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  // --- About Modal Management ---

  function openAbout() {
    aboutModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAbout() {
    aboutModalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  // --- Toast Notification System ---
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    toast.offsetHeight;
    toast.classList.add('active');

    setTimeout(() => {
      toast.classList.remove('active');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // --- Event Listeners setup ---

  // Filters Category Tab buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFiltersAndSearch();
      renderHeroShowcase();
    });
  });

  sortSelect.addEventListener('change', applyFiltersAndSearch);

  // Search input typing handler
  let searchTimeout = null;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      applyFiltersAndSearch();
    }, 300);
  });

  // Load More button click
  loadMoreBtn.addEventListener('click', () => {
    currentPage += 1;
    renderCatalog(true);
  });

  // Cart Drawer triggers
  cartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('active');
    cartDrawerOverlay.classList.add('active');
  });

  const closeCartDrawer = () => {
    cartDrawer.classList.remove('active');
    cartDrawerOverlay.classList.remove('active');
  };
  closeCartBtn.addEventListener('click', closeCartDrawer);
  cartDrawerOverlay.addEventListener('click', closeCartDrawer);

  // Book Detail Modal Close triggers
  const closeDetail = () => closeDetailModal();
  closeDetailBtn.addEventListener('click', closeDetail);
  detailModalOverlay.addEventListener('click', (e) => {
    if (e.target === detailModalOverlay) closeDetail();
  });

  // Add to cart from Detail modal buy block
  detailAddBtn.addEventListener('click', () => {
    if (activeDetailBook) {
      addToCart(activeDetailBook);
      closeDetailModal();
    }
  });

  // Checkout Modal triggers
  checkoutBtn.addEventListener('click', openCheckout);
  const closeCheck = () => closeCheckout();
  closeCheckoutBtn.addEventListener('click', closeCheck);
  checkoutModalOverlay.addEventListener('click', (e) => {
    if (e.target === checkoutModalOverlay) closeCheck();
  });

  successDoneBtn.addEventListener('click', closeCheckout);

  // Library Modal triggers
  navBibliotecaBtn.addEventListener('click', openLibrary);
  closeLibraryBtn.addEventListener('click', closeLibrary);
  libraryModalOverlay.addEventListener('click', (e) => {
    if (e.target === libraryModalOverlay) closeLibrary();
  });

  // About Modal triggers
  navNosotrosBtn.addEventListener('click', openAbout);
  closeAboutBtn.addEventListener('click', closeAbout);
  aboutCloseDoneBtn.addEventListener('click', closeAbout);
  aboutModalOverlay.addEventListener('click', (e) => {
    if (e.target === aboutModalOverlay) closeAbout();
  });

  // Nav Tienda button close modals
  navTiendaBtn.addEventListener('click', () => {
    closeLibrary();
    closeAbout();
  });

  // Logo button reload store
  document.getElementById('logo-btn').addEventListener('click', () => {
    searchInput.value = '';
    filterButtons.forEach(b => b.classList.remove('active'));
    document.querySelector('.filter-btn[data-category="all"]').classList.add('active');
    sortSelect.value = 'default';
    applyFiltersAndSearch();
    renderHeroShowcase();
    closeLibrary();
    closeAbout();
  });
});
