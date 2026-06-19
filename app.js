/**
 * Campus Market - Main Application Logic (app.js)
 * Korea University Exclusive Edition
 */

import { db } from './db.js';
import { auth } from './auth.js';
import { chat } from './chat.js';

// Application State
const state = {
  currentScreen: 'feed-screen',
  selectedCategory: 'all',
  searchQuery: '',
  sortBy: 'recent',
  activeChatRoomId: null,
  uploadedImageBase64: null,
  mockEmails: [],
  reportTarget: { type: null, id: null, label: null }
};

// Global Selectors
const DOM = {
  screens: document.querySelectorAll('.screen-view'),
  navLinks: document.querySelectorAll('.sidebar-nav .nav-link:not(.category-filter-btn), .mobile-bottom-nav .mobile-nav-link'),
  categoryBtns: document.querySelectorAll('.category-filter-btn'),
  
  // App main structures for hiding/locking before auth
  appSidebar: document.getElementById('app-sidebar'),
  appMobileNav: document.getElementById('app-mobile-nav'),
  headerSearch: document.getElementById('header-search-container'),
  headerActions: document.getElementById('header-actions-container'),
  
  // Header Elements
  btnLogo: document.getElementById('btn-logo'),
  globalSearch: document.getElementById('global-search-input'),
  btnThemeToggle: document.getElementById('btn-theme-toggle'),
  btnNotifications: document.getElementById('btn-notifications'),
  notificationBadge: document.getElementById('notification-badge'),
  btnHeaderWrite: document.getElementById('btn-header-write'),
  authHeaderSection: document.getElementById('header-auth-section'),
  
  // Feed Screen
  welcomeMessage: document.getElementById('welcome-message'),
  currentUnivDisplay: document.getElementById('current-univ-display'),
  sortSelect: document.getElementById('sort-filter-select'),
  productList: document.getElementById('product-list-container'),
  
  // Auth Screen
  authScreen: document.getElementById('auth-screen'),
  loginWrapper: document.getElementById('login-form-wrapper'),
  signupWrapper: document.getElementById('signup-form-wrapper'),
  loginForm: document.getElementById('login-form'),
  loginEmail: document.getElementById('login-email'),
  loginPassword: document.getElementById('login-password'),
  btnLoginSubmit: document.getElementById('btn-login-submit'),
  toggleToSignup: document.getElementById('toggle-to-signup'),
  toggleToLogin: document.getElementById('toggle-to-login'),
  
  // Signup steps
  signupEmail: document.getElementById('signup-email'),
  btnSendCode: document.getElementById('btn-send-code'),
  verificationCodeGroup: document.getElementById('verification-code-group'),
  signupCode: document.getElementById('signup-code'),
  btnVerifyCodeNext: document.getElementById('btn-verify-code-next'),
  signupStep1: document.getElementById('signup-step-1'),
  signupStep2: document.getElementById('signup-step-2'),
  signupNickname: document.getElementById('signup-nickname'),
  signupPassword: document.getElementById('signup-password'),
  btnSignupComplete: document.getElementById('btn-signup-complete'),
  
  // Write Screen
  writeForm: document.getElementById('product-write-form'),
  writeImagesInput: document.getElementById('write-images-input'),
  writePreviewContainer: document.getElementById('write-preview-container'),
  writeTitle: document.getElementById('write-title'),
  writeCategory: document.getElementById('write-category'),
  writePrice: document.getElementById('write-price'),
  writeNegotiable: document.getElementById('write-negotiable'),
  writeDescription: document.getElementById('write-description'),
  btnWriteSubmit: document.getElementById('btn-write-submit'),
  writeTitleHeading: document.getElementById('write-title-heading'),
  
  // Chat Screen
  chatPageLayout: document.getElementById('chat-page-layout'),
  chatRoomsList: document.getElementById('chat-rooms-list-container'),
  chatNoActive: document.getElementById('chat-no-active-state'),
  chatActive: document.getElementById('chat-active-state'),
  btnChatBack: document.getElementById('btn-chat-back'),
  chatPartnerAvatar: document.getElementById('chat-room-partner-avatar'),
  chatPartnerNickname: document.getElementById('chat-room-partner-nickname'),
  chatPartnerUniv: document.getElementById('chat-room-partner-univ'),
  chatProductThumbnail: document.getElementById('chat-product-thumbnail'),
  chatProductName: document.getElementById('chat-product-name'),
  chatProductCost: document.getElementById('chat-product-cost'),
  chatSellerControls: document.getElementById('chat-seller-controls'),
  chatBuyerStatusTag: document.getElementById('chat-buyer-status-tag'),
  chatProductStatusSelect: document.getElementById('chat-product-status-select'),
  chatReviewPanel: document.getElementById('chat-review-panel'),
  chatReviewContent: document.getElementById('chat-review-content'),
  btnSubmitChatReview: document.getElementById('btn-submit-chat-review'),
  chatMessages: document.getElementById('chat-messages-container'),
  chatMessageInput: document.getElementById('chat-message-input'),
  btnSendMessage: document.getElementById('btn-send-message'),
  btnChatReport: document.getElementById('btn-chat-report'),
  
  // My Page Screen
  userProfileCard: document.getElementById('user-profile-card'),
  btnMypageMyProducts: document.getElementById('btn-mypage-my-products'),
  btnMypageBuyProducts: document.getElementById('btn-mypage-buy-products'),
  btnMypageLikedProducts: document.getElementById('btn-mypage-liked-products'),
  btnMypageMyReviews: document.getElementById('btn-mypage-my-reviews'),
  mypageProductGrid: document.getElementById('mypage-product-grid'),
  mypageNicknameInput: document.getElementById('mypage-nickname-input'),
  btnMypageSaveNickname: document.getElementById('btn-mypage-save-nickname'),
  btnLogout: document.getElementById('btn-logout'),
  
  // Detail Modal
  detailModal: document.getElementById('product-detail-modal'),
  btnModalClose: document.getElementById('btn-modal-close'),
  productModalLayout: document.getElementById('product-modal-layout'),
  
  // Sandbox Simulator Drawer
  btnSandboxToggle: document.getElementById('btn-sandbox-toggle'),
  sandboxPanel: document.getElementById('sandbox-panel'),
  btnSandboxClose: document.getElementById('btn-sandbox-close'),
  btnSbFillEmail: document.getElementById('btn-sb-fill-email'),
  btnSbReset: document.getElementById('btn-sb-reset'),
  sandboxInbox: document.getElementById('sandbox-inbox-container')
};

// --- ROUTING / SCREEN NAVIGATION ---

function navigateTo(screenId) {
  const currentUser = auth.getCurrentUser();

  // STAGE 2: MANDATORY AUTH LOCK
  // If user is not logged in, force block all screens and stick to auth-screen
  if (!currentUser) {
    screenId = 'auth-screen';
    document.body.classList.add('auth-mode');
    
    // Hide all navigation elements to strictly lock application access
    DOM.appSidebar.classList.add('hidden');
    DOM.appMobileNav.classList.add('hidden');
    DOM.headerSearch.classList.add('hidden');
    DOM.headerActions.classList.add('hidden');
  } else {
    document.body.classList.remove('auth-mode');
    // Show all navigation elements if authenticated
    DOM.appSidebar.classList.remove('hidden');
    
    // Check screen size to display responsive elements
    if (window.innerWidth > 900) {
      DOM.appMobileNav.classList.add('hidden');
    } else {
      DOM.appMobileNav.classList.remove('hidden');
    }
    
    DOM.headerSearch.classList.remove('hidden');
    DOM.headerActions.classList.remove('hidden');
  }

  state.currentScreen = screenId;
  
  // Toggle screens
  DOM.screens.forEach(screen => {
    if (screen.id === screenId) {
      screen.classList.remove('hidden');
    } else {
      screen.classList.add('hidden');
    }
  });

  // Update navigation active states
  DOM.navLinks.forEach(link => {
    if (link.getAttribute('data-target') === screenId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Specific Screen Loader Tasks
  if (screenId === 'feed-screen') {
    renderProductFeed();
  } else if (screenId === 'chat-screen') {
    loadChatRooms();
    DOM.chatPageLayout.classList.remove('active-room');
  } else if (screenId === 'mypage-screen') {
    renderMyPageProfile();
    renderMyPageProducts('my');
  } else if (screenId === 'write-screen') {
    resetWriteForm();
  }

  // Close product detail modal when navigating
  closeProductDetail();
}

// --- LIGHT / DARK MODE ---

function initTheme() {
  const isDark = localStorage.getItem('THEME') === 'dark';
  if (isDark) {
    document.body.classList.add('dark-theme');
    DOM.btnThemeToggle.querySelector('i').setAttribute('data-lucide', 'moon');
  } else {
    document.body.classList.remove('dark-theme');
    DOM.btnThemeToggle.querySelector('i').setAttribute('data-lucide', 'sun');
  }
  lucide.createIcons();
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-theme');
  localStorage.setItem('THEME', isDark ? 'dark' : 'light');
  DOM.btnThemeToggle.querySelector('i').setAttribute('data-lucide', isDark ? 'moon' : 'sun');
  lucide.createIcons();
}

// --- RENDER PRODUCT FEED ---

function renderProductFeed() {
  const currentUser = auth.getCurrentUser();
  let products = db.getProducts();

  // Highlight university
  if (currentUser) {
    DOM.welcomeMessage.innerText = `${currentUser.university} 캠퍼스 마켓`;
    DOM.currentUnivDisplay.innerText = `${currentUser.university} 학생 인증 완료`;
  }

  // Apply Category Filter
  if (state.selectedCategory !== 'all') {
    products = products.filter(p => p.category === state.selectedCategory);
  }

  // Apply Search Query
  if (state.searchQuery.trim() !== '') {
    const query = state.searchQuery.toLowerCase().trim();
    products = products.filter(p => 
      p.title.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query)
    );
  }

  // Sort products
  if (state.sortBy === 'recent') {
    products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (state.sortBy === 'views') {
    products.sort((a, b) => (b.views || 0) - (a.views || 0));
  } else if (state.sortBy === 'likes') {
    products.sort((a, b) => (b.likes || 0) - (a.likes || 0));
  } else if (state.sortBy === 'price-asc') {
    products.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-desc') {
    products.sort((a, b) => b.price - a.price);
  }

  // Build grid HTML
  if (products.length === 0) {
    DOM.productList.innerHTML = `
      <div class="sandbox-empty-state" style="grid-column: 1 / -1; padding: 60px 0;">
        <i data-lucide="inbox" style="font-size:3rem; color:var(--text-muted); margin-bottom:12px;"></i>
        <p>등록된 상품이 없습니다. 검색어나 카테고리를 변경해보세요!</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  DOM.productList.innerHTML = products.map(product => {
    const isLiked = currentUser?.likedProducts?.includes(product.id);
    const dateStr = formatTimeAgo(product.createdAt);
    const priceFormatted = product.price === 0 ? '무료나눔' : `${product.price.toLocaleString()}원`;
    
    let statusLabel = '';
    if (product.status === 'reserved') statusLabel = `<span class="product-status-tag reserved">예약중</span>`;
    else if (product.status === 'sold') statusLabel = `<span class="product-status-tag sold">판매완료</span>`;

    return `
      <div class="product-card" data-product-id="${product.id}">
        <div class="product-img-wrapper">
          ${statusLabel}
          <img src="${product.images[0] || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600'}" alt="${product.title}" loading="lazy">
          <button class="product-like-btn ${isLiked ? 'liked' : ''}" data-id="${product.id}">
            <i data-lucide="heart" style="fill: ${isLiked ? 'currentColor' : 'none'}"></i>
          </button>
        </div>
        <div class="product-info">
          <div class="product-meta">
            <span class="product-univ-tag">${product.university}</span>
            <span>${dateStr}</span>
          </div>
          <h3 class="product-title">${escapeHtml(product.title)}</h3>
          <div class="product-price-row">
            <span class="product-price">${priceFormatted}</span>
            <div class="product-stats">
              <span><i data-lucide="eye" style="width:12px; height:12px;"></i> ${product.views || 0}</span>
              <span><i data-lucide="heart" style="width:12px; height:12px;"></i> ${product.likes || 0}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Attach event listeners
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.product-like-btn')) return;
      const id = card.getAttribute('data-product-id');
      openProductDetail(id);
    });
  });

  document.querySelectorAll('.product-card .product-like-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      handleToggleLike(id, btn);
    });
  });

  lucide.createIcons();
}

// --- TOGGLE LIKE ACTION ---

function handleToggleLike(productId, buttonElement) {
  const currentUser = auth.getCurrentUser();
  if (!currentUser) return; // Impossible due to login locks, but safe check

  const result = db.toggleLike(productId, currentUser.email);
  if (result) {
    if (result.liked) {
      buttonElement.classList.add('liked');
      buttonElement.querySelector('i').style.fill = 'currentColor';
    } else {
      buttonElement.classList.remove('liked');
      buttonElement.querySelector('i').style.fill = 'none';
    }
    auth.currentUser = db.getUser(currentUser.email);
    renderProductFeed();
  }
}

// --- PRODUCT DETAIL MODAL ---

function openProductDetail(productId) {
  db.incrementView(productId);
  const product = db.getProduct(productId);
  if (!product) return;

  state.openProductDetailId = productId;
  const currentUser = auth.getCurrentUser();
  const seller = db.getUser(product.sellerEmail);
  const isOwner = currentUser?.email === product.sellerEmail;
  const isLiked = currentUser?.likedProducts?.includes(product.id);
  const priceFormatted = product.price === 0 ? '무료나눔' : `${product.price.toLocaleString()}원`;

  DOM.productModalLayout.innerHTML = `
    <div class="detail-img-area">
      <img src="${product.images[0] || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600'}" alt="${product.title}">
    </div>
    
    <div class="detail-info-area">
      <div class="detail-header">
        <span class="detail-univ-badge">${product.university}</span>
        <h2 class="detail-title">${escapeHtml(product.title)}</h2>
      </div>
      
      <div class="detail-seller">
        <div class="seller-profile-row">
          <img class="seller-avatar" src="${seller?.avatar || 'https://api.dicebear.com/7.x/adventurer/svg?seed=mock'}" alt="">
          <div>
            <div class="seller-name">${escapeHtml(seller?.nickname || '기타 학우')}</div>
            <div class="seller-rating">
              <i data-lucide="star" style="fill:currentColor; width:12px; height:12px;"></i>
              <span>매너평가 ${seller?.rating || 5.0}점</span>
            </div>
          </div>
        </div>
        <span style="font-size:0.75rem; color:var(--text-muted);">${formatTimeAgo(product.createdAt)} 등록</span>
      </div>
      
      <div class="detail-desc">${escapeHtml(product.description)}</div>
      
      <div class="detail-price-row">
        <div>
          <span class="detail-price">${priceFormatted}</span>
          ${product.negotiable ? '<span class="negotiable-tag" style="margin-left:8px;">가격제안 가능</span>' : ''}
        </div>
      </div>

      <div class="detail-footer-btn-row">
        ${isOwner ? `
          <button class="btn-chat" id="btn-detail-status" style="background:var(--accent-gradient);">
            <i data-lucide="sliders"></i>
            <span>거래 상태 관리하기</span>
          </button>
          <button class="btn-icon-only" id="btn-detail-delete" style="color:var(--danger);" title="글 삭제">
            <i data-lucide="trash-2"></i>
          </button>
        ` : `
          <button class="btn-chat" id="btn-detail-chat">
            <i data-lucide="message-circle"></i>
            <span>학우와 채팅하기</span>
          </button>
          <button class="btn-icon-only ${isLiked ? 'liked' : ''}" id="btn-detail-like">
            <i data-lucide="heart" style="fill: ${isLiked ? 'currentColor' : 'none'}"></i>
          </button>
          <button class="btn-icon-only" id="btn-detail-report" style="color:var(--text-muted);" title="게시글 신고하기">
            <i data-lucide="shield-alert"></i>
          </button>
        `}
      </div>
    </div>
  `;

  // Attach button events in modal
  if (isOwner) {
    document.getElementById('btn-detail-status').addEventListener('click', () => {
      closeProductDetail();
      navigateTo('chat-screen');
      const rooms = db.getChatRooms(currentUser.email).filter(r => r.productId === productId);
      if (rooms.length > 0) {
        openChatRoom(rooms[0].id);
      } else {
        alert('이 상품에 대한 문의가 아직 없습니다. 문의가 오면 대화창에서 예약을 거실 수 있습니다.');
      }
    });

    document.getElementById('btn-detail-delete').addEventListener('click', () => {
      if (confirm('정말로 이 게시글을 삭제하시겠습니까?')) {
        db.deleteProduct(productId);
        closeProductDetail();
        renderProductFeed();
      }
    });
  } else {
    document.getElementById('btn-detail-chat').addEventListener('click', () => {
      const room = db.createChatRoom(currentUser.email, productId);
      if (room) {
        closeProductDetail();
        navigateTo('chat-screen');
        openChatRoom(room.id);
      }
    });

    const detailLikeBtn = document.getElementById('btn-detail-like');
    detailLikeBtn.addEventListener('click', () => {
      handleToggleLike(productId, detailLikeBtn);
      const likedNow = detailLikeBtn.classList.toggle('liked');
      detailLikeBtn.querySelector('i').style.fill = likedNow ? 'currentColor' : 'none';
    });

    document.getElementById('btn-detail-report').addEventListener('click', () => {
      openReportModal('product', product.id, product.title);
    });
  }

  DOM.detailModal.classList.add('active');
  lucide.createIcons();
}

function closeProductDetail() {
  DOM.detailModal.classList.remove('active');
  state.openProductDetailId = null;
  renderProductFeed();
}

// --- AUTHENTICATION FLOWS (LOGIN / SIGNUP) ---

function updateAuthUI() {
  const user = auth.getCurrentUser();
  if (user) {
    DOM.authHeaderSection.innerHTML = `
      <div class="auth-badge" style="cursor:pointer;" id="header-avatar-badge">
        <img src="${user.avatar}" alt="">
        <span>${escapeHtml(user.nickname)} (고려대)</span>
      </div>
    `;
    DOM.btnHeaderWrite.classList.remove('hidden');
    
    document.getElementById('header-avatar-badge').addEventListener('click', () => {
      navigateTo('mypage-screen');
    });
  } else {
    DOM.authHeaderSection.innerHTML = '';
    DOM.btnHeaderWrite.classList.add('hidden');
  }
}

function handleLoginSubmit() {
  const email = DOM.loginEmail.value;
  const password = DOM.loginPassword.value;

  try {
    auth.signIn(email, password);
    alert('로그인 완료! 고려대학교 전용 장터에 오신 것을 환영합니다.');
    DOM.loginForm.reset();
    navigateTo('feed-screen');
  } catch (e) {
    alert(e.message);
  }
}

function handleSendVerificationCode() {
  const email = DOM.signupEmail.value;

  try {
    auth.sendVerificationEmail(email);
    alert('고려대 웹메일로 인증 코드가 발급되었습니다.\n우측 하단의 [샌드박스 테스터]의 수신함에서 확인 후 진행해 주세요.');
    DOM.verificationCodeGroup.classList.remove('hidden');
    DOM.btnVerifyCodeNext.classList.remove('hidden');
    DOM.btnSendCode.innerText = '재전송';
  } catch (e) {
    alert(e.message);
  }
}

function handleVerifyCodeNext() {
  const email = DOM.signupEmail.value;
  const code = DOM.signupCode.value;

  const success = db.verifyCode(email, code);
  if (success) {
    alert('이메일 인증이 완료되었습니다! 닉네임과 패스워드를 지정하세요.');
    db.saveVerificationCode(email, code); // temporary bypass register checks
    DOM.signupStep1.classList.add('hidden');
    DOM.signupStep2.classList.remove('hidden');
  } else {
    alert('인증번호가 일치하지 않거나 만료되었습니다.');
  }
}

function handleSignupComplete() {
  const email = DOM.signupEmail.value;
  const nickname = DOM.signupNickname.value;
  const password = DOM.signupPassword.value;
  const code = DOM.signupCode.value;

  try {
    auth.signUp(email, nickname, password, code);
    alert('고려대 캠퍼스 인증 가입이 완료되었습니다!');
    
    DOM.signupEmail.value = '';
    DOM.signupCode.value = '';
    DOM.signupNickname.value = '';
    DOM.signupPassword.value = '';
    DOM.verificationCodeGroup.classList.add('hidden');
    DOM.btnVerifyCodeNext.classList.add('hidden');
    DOM.signupStep1.classList.remove('hidden');
    DOM.signupStep2.classList.add('hidden');
    
    navigateTo('feed-screen');
  } catch (e) {
    alert(e.message);
  }
}

// --- PRODUCT WRITE / UPLOAD ---

function resetWriteForm() {
  DOM.writeForm.reset();
  state.uploadedImageBase64 = null;
  DOM.writePreviewContainer.innerHTML = '';
}

function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    state.uploadedImageBase64 = evt.target.result;
    DOM.writePreviewContainer.innerHTML = `
      <div class="image-preview">
        <img src="${state.uploadedImageBase64}" alt="Upload preview">
        <button type="button" class="remove-img-btn" id="btn-remove-preview">
          <i data-lucide="x"></i>
        </button>
      </div>
    `;
    
    document.getElementById('btn-remove-preview').addEventListener('click', () => {
      state.uploadedImageBase64 = null;
      DOM.writePreviewContainer.innerHTML = '';
      DOM.writeImagesInput.value = '';
    });
    
    lucide.createIcons();
  };
  reader.readAsDataURL(file);
}

function handleProductSubmit() {
  const currentUser = auth.getCurrentUser();
  if (!currentUser) return;

  const title = DOM.writeTitle.value.trim();
  const category = DOM.writeCategory.value;
  const price = parseInt(DOM.writePrice.value, 10);
  const negotiable = DOM.writeNegotiable.checked;
  const description = DOM.writeDescription.value.trim();

  if (!title || !category || isNaN(price) || !description) {
    alert('모든 입력 필드를 작성해주세요.');
    return;
  }

  const finalImage = state.uploadedImageBase64 || getRandomPlaceholderImage(category);

  const newProduct = {
    title,
    description,
    price,
    category,
    university: '고려대학교',
    sellerEmail: currentUser.email,
    negotiable,
    images: [finalImage]
  };

  const savedProduct = db.addProduct(newProduct);
  alert('중고 거래글이 안전하게 등록되었습니다!');
  
  resetWriteForm();
  navigateTo('feed-screen');

  // Trigger simulated buyer bot inquiry after 10 seconds!
  chat.triggerBuyerBotInquiry(savedProduct.id, currentUser.email);
}

function getRandomPlaceholderImage(category) {
  const maps = {
    textbook: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
    electronics: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600',
    exam: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600',
    lifestyle: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600',
    others: 'https://images.unsplash.com/photo-1588449668338-d1517689bc93?w=600'
  };
  return maps[category] || maps['others'];
}

// --- CHAT ROOMS LIST & ACTIVE ROOM ---

function loadChatRooms() {
  const currentUser = auth.getCurrentUser();
  if (!currentUser) return;

  const rooms = db.getChatRooms(currentUser.email);
  if (rooms.length === 0) {
    DOM.chatRoomsList.innerHTML = `
      <div class="sandbox-empty-state" style="padding: 40px 10px;">
        <p>진행 중인 거래 대화가 없습니다.</p>
      </div>
    `;
    return;
  }

  DOM.chatRoomsList.innerHTML = rooms.map(room => {
    const isBuyer = room.buyerEmail.toLowerCase() === currentUser.email.toLowerCase();
    const partnerEmail = isBuyer ? room.sellerEmail : room.buyerEmail;
    const partner = db.getUser(partnerEmail);
    const unread = room.unreadCount?.[currentUser.email] || 0;
    const timeFormatted = formatTimeAgo(room.lastMessageTime);
    const product = db.getProduct(room.productId);
    const productTitle = product ? product.title : '삭제된 게시글';
    const activeClass = state.activeChatRoomId === room.id ? 'active' : '';

    return `
      <div class="chat-room-item ${activeClass}" data-room-id="${room.id}">
        <img class="chat-room-avatar" src="${partner?.avatar || 'https://api.dicebear.com/7.x/adventurer/svg?seed=bot'}" alt="">
        <div class="chat-room-info">
          <div class="chat-room-top">
            <span class="chat-room-name">${escapeHtml(partner?.nickname || '기타 학우')}</span>
            <span class="chat-room-time">${timeFormatted}</span>
          </div>
          <div style="font-size:0.75rem; color:var(--primary); font-weight:600; margin-bottom:2px;">[${productTitle}]</div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="chat-room-preview">${escapeHtml(room.lastMessage)}</span>
            ${unread > 0 ? `<span class="chat-room-unread">${unread}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.chat-room-item').forEach(item => {
    item.addEventListener('click', () => {
      const roomId = item.getAttribute('data-room-id');
      openChatRoom(roomId);
    });
  });
}

function openChatRoom(roomId) {
  state.activeChatRoomId = roomId;
  db.resetUnread(roomId, auth.getCurrentUser().email);
  
  DOM.chatNoActive.classList.add('hidden');
  DOM.chatActive.classList.remove('hidden');
  DOM.chatPageLayout.classList.add('active-room');

  loadChatRooms();

  const room = db.getChatRoom(roomId);
  const currentUser = auth.getCurrentUser();
  const isBuyer = room.buyerEmail.toLowerCase() === currentUser.email.toLowerCase();
  const partnerEmail = isBuyer ? room.sellerEmail : room.buyerEmail;
  const partner = db.getUser(partnerEmail);
  const product = db.getProduct(room.productId);

  DOM.chatPartnerAvatar.src = partner?.avatar || '';
  DOM.chatPartnerNickname.innerText = partner?.nickname || '학우';
  DOM.chatPartnerUniv.innerText = partner?.university || '고려대학교';

  if (product) {
    DOM.chatProductThumbnail.src = product.images[0] || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600';
    DOM.chatProductName.innerText = product.title;
    DOM.chatProductCost.innerText = product.price === 0 ? '무료나눔' : `${product.price.toLocaleString()}원`;

    if (!isBuyer) {
      DOM.chatSellerControls.classList.remove('hidden');
      DOM.chatBuyerStatusTag.classList.add('hidden');
      DOM.chatProductStatusSelect.value = product.status;
      
      DOM.chatProductStatusSelect.onchange = function(e) {
        const newStatus = e.target.value;
        let finalStatus = newStatus;
        let alertMsg = '';
        let systemMsgText = '';
        
        if (newStatus === 'cancelled') {
          finalStatus = 'selling';
          db.updateProduct(product.id, { status: 'selling', buyerEmail: null });
          alertMsg = '예약이 취소되어 상품 상태가 [판매중]으로 복귀 및 초기화되었습니다.';
          systemMsgText = `[거래 상태 변경] 판매자가 거래 예약을 취소하여 상품이 [판매중] 상태로 초기화되었습니다.`;
        } else if (newStatus === 'sold') {
          db.updateProduct(product.id, { status: 'sold', buyerEmail: room.buyerEmail });
          alertMsg = `거래완료 처리가 되었습니다! 구매자(${partner?.nickname || '학우'})에게 거래 후기 요청을 보냅니다.`;
          systemMsgText = `[거래 상태 변경] 거래가 정상 완료되었습니다. 학우님들의 기분 좋은 거래 완료를 축하합니다!`;
        } else {
          db.updateProduct(product.id, { status: newStatus });
          const statusText = newStatus === 'selling' ? '판매중' : '예약중';
          alertMsg = `상품 상태가 [${statusText}] 상태로 전환되었습니다.`;
          systemMsgText = `[거래 상태 변경] 판매자가 상품 상태를 [${statusText}] 상태로 변경했습니다.`;
        }

        alert(alertMsg);
        chat.sendMessage(roomId, systemMsgText);
        DOM.chatProductStatusSelect.value = finalStatus;
        
        window.dispatchEvent(new CustomEvent('campus-market:product-update', { detail: { productId: product.id } }));
      };
    } else {
      DOM.chatSellerControls.classList.add('hidden');
      DOM.chatBuyerStatusTag.classList.remove('hidden');
      
      let badgeLabel = '판매중';
      let badgeClass = 'selling';
      if (product.status === 'reserved') { badgeLabel = '예약중'; badgeClass = 'reserved'; }
      else if (product.status === 'sold') { badgeLabel = '거래완료'; badgeClass = 'sold'; }
      
      DOM.chatBuyerStatusTag.innerText = badgeLabel;
      DOM.chatBuyerStatusTag.className = `status-badge ${badgeClass}`;
    }

    // Toggle Review Panel
    if (isBuyer && product.status === 'sold') {
      const reviews = db.data.reviews || [];
      const alreadyReviewed = reviews.some(
        r => r.productId === product.id && r.senderEmail.toLowerCase() === currentUser.email.toLowerCase()
      );
      if (!alreadyReviewed) {
        DOM.chatReviewPanel.classList.remove('hidden');
      } else {
        DOM.chatReviewPanel.classList.add('hidden');
      }
    } else {
      DOM.chatReviewPanel.classList.add('hidden');
    }
  } else {
    DOM.chatProductName.innerText = '삭제된 상품글입니다.';
    DOM.chatProductCost.innerText = '';
    DOM.chatSellerControls.classList.add('hidden');
    DOM.chatReviewPanel.classList.add('hidden');
    DOM.chatBuyerStatusTag.classList.add('hidden');
  }

  renderChatMessages(roomId);
}

function renderChatMessages(roomId) {
  const messages = db.getMessages(roomId);
  const currentUser = auth.getCurrentUser();

  DOM.chatMessages.innerHTML = messages.map(msg => {
    const isMe = msg.senderEmail.toLowerCase() === currentUser.email.toLowerCase();
    const isSystemMsg = msg.text.startsWith('[거래 상태 변경]');
    const timeFormatted = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (isSystemMsg) {
      return `
        <div style="align-self:center; font-size:0.75rem; background-color:var(--bg-tertiary); padding:4px 12px; border-radius:var(--radius-sm); color:var(--text-secondary); margin: 6px 0;">
          ${escapeHtml(msg.text)}
        </div>
      `;
    }

    return `
      <div class="chat-bubble-row ${isMe ? 'me' : 'other'}">
        <div class="chat-bubble">
          ${escapeHtml(msg.text)}
        </div>
        <span class="chat-bubble-time">${timeFormatted}</span>
      </div>
    `;
  }).join('');

  DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
}

function handleSendMessage() {
  const text = DOM.chatMessageInput.value.trim();
  if (!text || !state.activeChatRoomId) return;

  try {
    chat.sendMessage(state.activeChatRoomId, text);
    DOM.chatMessageInput.value = '';
    renderChatMessages(state.activeChatRoomId);
    loadChatRooms();
  } catch (e) {
    alert(e.message);
  }
}

// --- MY PAGE PROFILE & USER LISTINGS ---

function renderMyPageProfile() {
  const user = auth.getCurrentUser();
  if (!user) return;

  const userProducts = db.getProducts().filter(p => p.sellerEmail === user.email);
  const likedProductsCount = user.likedProducts?.length || 0;

  DOM.userProfileCard.innerHTML = `
    <img class="profile-avatar-big" src="${user.avatar}" alt="">
    <div class="profile-info">
      <div class="profile-nickname">${escapeHtml(user.nickname)}</div>
      <div class="profile-univ">${user.university} (${escapeHtml(user.email)})</div>
      <div class="profile-stats">
        <span>등록한 물건 <strong>${userProducts.length}개</strong></span>
        <span>관심 등록 <strong>${likedProductsCount}개</strong></span>
        <span>매너 평가 <strong>${user.rating?.toFixed(1) || '5.0'} / 5.0</strong></span>
      </div>
    </div>
  `;

  if (DOM.mypageNicknameInput) {
    DOM.mypageNicknameInput.placeholder = user.nickname;
  }
}

function renderMyPageProducts(filterType) {
  const user = auth.getCurrentUser();
  if (!user) return;

  // Reset styles for all 4 buttons
  const tabButtons = [DOM.btnMypageMyProducts, DOM.btnMypageBuyProducts, DOM.btnMypageLikedProducts, DOM.btnMypageMyReviews];
  tabButtons.forEach(btn => {
    if (btn) {
      btn.style.fontWeight = 'normal';
      btn.style.borderColor = 'var(--border-color)';
      btn.style.backgroundColor = 'var(--bg-tertiary)';
      btn.style.color = 'var(--text-secondary)';
    }
  });

  let activeBtn = null;
  if (filterType === 'my') activeBtn = DOM.btnMypageMyProducts;
  else if (filterType === 'buy') activeBtn = DOM.btnMypageBuyProducts;
  else if (filterType === 'liked') activeBtn = DOM.btnMypageLikedProducts;
  else if (filterType === 'reviews') activeBtn = DOM.btnMypageMyReviews;

  if (activeBtn) {
    activeBtn.style.fontWeight = 'bold';
    activeBtn.style.borderColor = 'var(--primary)';
    activeBtn.style.backgroundColor = 'var(--primary-light)';
    activeBtn.style.color = 'var(--primary)';
  }

  if (filterType === 'reviews') {
    // Render received reviews list
    const reviews = db.getReviewsForUser(user.email);
    if (reviews.length === 0) {
      DOM.mypageProductGrid.innerHTML = `
        <div class="sandbox-empty-state" style="grid-column: 1 / -1; width: 100%;">
          <p>아직 다른 학우에게서 받은 거래 후기가 없습니다.</p>
        </div>
      `;
      return;
    }

    DOM.mypageProductGrid.innerHTML = reviews.map(rev => {
      const sender = db.getUser(rev.senderEmail);
      const product = db.getProduct(rev.productId);
      const dateStr = formatTimeAgo(rev.createdAt);
      const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
      return `
        <div class="review-item-card" style="grid-column: 1 / -1; background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px; display: flex; flex-direction: column; gap: 8px; box-shadow: var(--shadow-sm);">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:8px;">
              <img src="${sender?.avatar || 'https://api.dicebear.com/7.x/adventurer/svg?seed=bot'}" style="width:28px; height:28px; border-radius:50%;" alt="">
              <span style="font-weight:600; font-size:0.9rem;">${escapeHtml(sender?.nickname || '기타 학우')}</span>
            </div>
            <span style="font-size:0.75rem; color:var(--text-muted);">${dateStr}</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px; color:var(--warning); font-size:0.9rem;">
            <span style="font-family: monospace;">${stars}</span>
            <span style="font-weight:bold; font-size:0.85rem; color:var(--text-secondary);">${rev.rating}.0점</span>
          </div>
          <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.4; white-space:pre-wrap;">${escapeHtml(rev.content)}</p>
          ${product ? `
            <div style="font-size:0.75rem; color:var(--primary); font-weight:600; background:var(--primary-light); padding:4px 8px; border-radius:var(--radius-sm); width:fit-content; cursor:pointer;" onclick="window.openProductDetailExternal('${product.id}')">
              거래 물품: ${escapeHtml(product.title)}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
    return;
  }

  // Render products (my, buy, liked)
  let products = [];
  if (filterType === 'my') {
    products = db.getProducts().filter(p => p.sellerEmail === user.email);
  } else if (filterType === 'buy') {
    products = db.getProducts().filter(p => p.buyerEmail?.toLowerCase() === user.email.toLowerCase() && p.status === 'sold');
  } else if (filterType === 'liked') {
    products = db.getProducts().filter(p => user.likedProducts?.includes(p.id));
  }

  if (products.length === 0) {
    DOM.mypageProductGrid.innerHTML = `
      <div class="sandbox-empty-state" style="grid-column: 1 / -1;">
        <p>조회할 상품 목록이 없습니다.</p>
      </div>
    `;
    return;
  }

  DOM.mypageProductGrid.innerHTML = products.map(product => {
    const priceFormatted = product.price === 0 ? '무료나눔' : `${product.price.toLocaleString()}원`;
    
    let statusLabel = '';
    if (product.status === 'reserved') statusLabel = `<span class="product-status-tag reserved" style="padding: 2px 6px; font-size: 0.65rem;">예약중</span>`;
    else if (product.status === 'sold') statusLabel = `<span class="product-status-tag sold" style="padding: 2px 6px; font-size: 0.65rem;">판매완료</span>`;

    return `
      <div class="product-card" data-product-id="${product.id}" style="font-size: 0.85rem;">
        <div class="product-img-wrapper" style="aspect-ratio: 16/10;">
          ${statusLabel}
          <img src="${product.images[0]}" alt="${product.title}">
        </div>
        <div style="padding:10px;">
          <h4 style="font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(product.title)}</h4>
          <div style="font-weight:bold; color:var(--primary); margin-top:4px;">${priceFormatted}</div>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('#mypage-product-grid .product-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-product-id');
      openProductDetail(id);
    });
  });
}

// --- SANDBOX DEVELOPER PANEL SIMULATOR ---

function addMockEmail(detail) {
  state.mockEmails.unshift(detail);
  renderMockInbox();
  
  DOM.btnSandboxToggle.style.animation = 'pulse 1s infinite alternate';
  setTimeout(() => {
    DOM.btnSandboxToggle.style.animation = '';
  }, 4000);
}

function renderMockInbox() {
  if (state.mockEmails.length === 0) {
    DOM.sandboxInbox.innerHTML = `
      <div class="sandbox-empty-state">
        인증 요청된 이메일이 아직 없습니다.
      </div>
    `;
    return;
  }

  DOM.sandboxInbox.innerHTML = state.mockEmails.map((mail, idx) => {
    return `
      <div class="sandbox-mail-item">
        <div class="sandbox-mail-header">
          <span>발신: Campus Mail Auth</span>
          <span>${new Date(mail.sentAt).toLocaleTimeString()}</span>
        </div>
        <div class="sandbox-mail-subject">${mail.subject}</div>
        <div style="font-size:0.8rem; color:var(--text-secondary);">수신처: <strong>${mail.email}</strong></div>
        <div class="sandbox-mail-code-container">
          <span class="sandbox-mail-code">${mail.code}</span>
          <button class="btn-copy-code" data-code="${mail.code}" data-idx="${idx}">인증번호 입력</button>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.btn-copy-code').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-code');
      DOM.signupCode.value = code;
      alert(`인증번호 [ ${code} ]가 가입 양식에 기입되었습니다!`);
    });
  });
}

// --- UTILITY HELPERS ---

function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return '방금 전';
  if (diffMins < 60) return `${diffMins}분 전`;
  if (diffHours < 24) return `${diffHours}시간 전`;
  return `${diffDays}일 전`;
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function openReportModal(type, id, label) {
  state.reportTarget = { type, id, label };
  
  const titleEl = document.getElementById('report-modal-title');
  if (titleEl) {
    if (type === 'product') {
      titleEl.innerText = `게시글 신고: ${label}`;
    } else {
      titleEl.innerText = `학우 신고: ${label}`;
    }
  }
  
  // Reset form
  const reasonSelect = document.getElementById('report-reason-select');
  const detailsTextarea = document.getElementById('report-details-textarea');
  if (reasonSelect) reasonSelect.value = '';
  if (detailsTextarea) detailsTextarea.value = '';
  
  const reportModal = document.getElementById('report-modal');
  if (reportModal) {
    reportModal.classList.add('active');
  }
  lucide.createIcons();
}

function closeReportModal() {
  const reportModal = document.getElementById('report-modal');
  if (reportModal) {
    reportModal.classList.remove('active');
  }
  state.reportTarget = { type: null, id: null, label: null };
}

function handleReportSubmit() {
  const reasonSelect = document.getElementById('report-reason-select');
  const detailsTextarea = document.getElementById('report-details-textarea');
  
  const reason = reasonSelect ? reasonSelect.value : '';
  const details = detailsTextarea ? detailsTextarea.value.trim() : '';
  
  if (!reason || !details) {
    alert('신고 사유와 상세 내용을 입력해주세요.');
    return;
  }
  
  const currentUser = auth.getCurrentUser();
  if (!currentUser) return;
  
  try {
    db.addReport({
      reporterEmail: currentUser.email,
      targetType: state.reportTarget.type,
      targetId: state.reportTarget.id,
      reason: reason,
      details: details
    });
    
    alert('신고가 정상 접수되었습니다. 고대 마켓 관리팀에서 24시간 이내에 조치하겠습니다.');
    closeReportModal();
  } catch (e) {
    alert(e.message);
  }
}

function syncNotifications() {
  const currentUser = auth.getCurrentUser();
  if (!currentUser) {
    DOM.notificationBadge.classList.add('hidden');
    return;
  }
  const count = db.getNotifications(currentUser.email).filter(n => !n.read).length;
  if (count > 0) {
    DOM.notificationBadge.innerText = count;
    DOM.notificationBadge.classList.remove('hidden');
  } else {
    DOM.notificationBadge.classList.add('hidden');
  }
}

// --- BIND ALL EVENT LISTENERS ---

function bindEvents() {
  DOM.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-target');
      navigateTo(target);
    });
  });

  DOM.categoryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      DOM.categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      state.selectedCategory = btn.getAttribute('data-category');
      navigateTo('feed-screen');
    });
  });

  DOM.globalSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (state.currentScreen !== 'feed-screen') {
      navigateTo('feed-screen');
    } else {
      renderProductFeed();
    }
  });

  DOM.sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProductFeed();
  });

  DOM.btnLogo.addEventListener('click', () => {
    state.selectedCategory = 'all';
    state.searchQuery = '';
    DOM.globalSearch.value = '';
    DOM.categoryBtns.forEach(b => {
      if (b.getAttribute('data-category') === 'all') b.classList.add('active');
      else b.classList.remove('active');
    });
    navigateTo('feed-screen');
  });

  DOM.btnThemeToggle.addEventListener('click', toggleTheme);
  DOM.btnHeaderWrite.addEventListener('click', () => navigateTo('write-screen'));

  DOM.btnNotifications.addEventListener('click', () => {
    const user = auth.getCurrentUser();
    if (!user) return;
    const notifs = db.getNotifications(user.email);
    if (notifs.length === 0) {
      alert('최근 알림이 없습니다.');
      return;
    }
    const list = notifs.map(n => `[${n.title}] ${n.text}`).join('\n\n');
    alert(`--- 고대 장터 알림 내역 ---\n\n${list}`);
    db.markNotificationsAsRead(user.email);
    syncNotifications();
  });

  DOM.toggleToSignup.addEventListener('click', () => {
    DOM.loginWrapper.classList.add('hidden');
    DOM.signupWrapper.classList.remove('hidden');
  });
  DOM.toggleToLogin.addEventListener('click', () => {
    DOM.loginWrapper.classList.remove('hidden');
    DOM.signupWrapper.classList.add('hidden');
  });

  DOM.btnLoginSubmit.addEventListener('click', handleLoginSubmit);
  DOM.btnSendCode.addEventListener('click', handleSendVerificationCode);
  DOM.btnVerifyCodeNext.addEventListener('click', handleVerifyCodeNext);
  DOM.btnSignupComplete.addEventListener('click', handleSignupComplete);
  DOM.btnLogout.addEventListener('click', () => {
    if (confirm('로그아웃 하시겠습니까?')) {
      auth.signOut();
      navigateTo('auth-screen');
    }
  });

  DOM.writeImagesInput.addEventListener('change', handleImageUpload);
  DOM.btnWriteSubmit.addEventListener('click', handleProductSubmit);

  DOM.btnSendMessage.addEventListener('click', handleSendMessage);
  DOM.chatMessageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  });

  DOM.btnChatBack.addEventListener('click', () => {
    DOM.chatPageLayout.classList.remove('active-room');
    state.activeChatRoomId = null;
  });

  DOM.btnMypageMyProducts.addEventListener('click', () => renderMyPageProducts('my'));
  DOM.btnMypageBuyProducts.addEventListener('click', () => renderMyPageProducts('buy'));
  DOM.btnMypageLikedProducts.addEventListener('click', () => renderMyPageProducts('liked'));
  DOM.btnMypageMyReviews.addEventListener('click', () => renderMyPageProducts('reviews'));

  DOM.btnMypageSaveNickname.addEventListener('click', () => {
    const user = auth.getCurrentUser();
    if (!user) return;
    const newNickname = DOM.mypageNicknameInput.value.trim();
    if (!newNickname) {
      alert('수정할 닉네임을 입력해 주세요.');
      return;
    }
    try {
      db.updateNickname(user.email, newNickname);
      auth.currentUser = db.getUser(user.email);
      alert('닉네임이 변경되었습니다!');
      renderMyPageProfile();
      updateAuthUI();
      DOM.mypageNicknameInput.value = '';
    } catch (e) {
      alert(e.message);
    }
  });

  window.openProductDetailExternal = function(productId) {
    openProductDetail(productId);
  };

  // Chat Review Star Input Interaction
  let chatSelectedRating = 0;
  const chatStars = document.querySelectorAll('.star-rating-input span');
  const chatRatingValueDisplay = document.getElementById('star-rating-value-display');

  chatStars.forEach(star => {
    star.addEventListener('click', () => {
      chatSelectedRating = parseInt(star.getAttribute('data-value'), 10);
      updateChatStarsDisplay(chatSelectedRating);
    });
    star.addEventListener('mouseenter', () => {
      const val = parseInt(star.getAttribute('data-value'), 10);
      updateChatStarsDisplay(val);
    });
  });

  const starRatingInputContainer = document.querySelector('.star-rating-input');
  if (starRatingInputContainer) {
    starRatingInputContainer.addEventListener('mouseleave', () => {
      updateChatStarsDisplay(chatSelectedRating);
    });
  }

  function updateChatStarsDisplay(rating) {
    chatStars.forEach(star => {
      const val = parseInt(star.getAttribute('data-value'), 10);
      if (val <= rating) {
        star.style.color = 'var(--warning)';
      } else {
        star.style.color = 'var(--text-muted)';
      }
    });

    const labelMap = {
      5: '최고예요!',
      4: '좋아요',
      3: '보통이에요',
      2: '별로예요',
      1: '비추천해요'
    };
    if (rating > 0) {
      chatRatingValueDisplay.innerText = `${rating}.0점 (${labelMap[rating]})`;
    } else {
      chatRatingValueDisplay.innerText = '별점을 선택하세요';
    }
  }

  // Submit Review
  DOM.btnSubmitChatReview.addEventListener('click', () => {
    if (chatSelectedRating === 0) {
      alert('별점을 선택해 주세요.');
      return;
    }
    const content = DOM.chatReviewContent.value.trim();
    if (!content) {
      alert('후기 내용을 작성해 주세요.');
      return;
    }

    const room = db.getChatRoom(state.activeChatRoomId);
    if (!room) return;

    const product = db.getProduct(room.productId);
    if (!product) return;

    try {
      db.addReview({
        targetEmail: product.sellerEmail,
        senderEmail: room.buyerEmail,
        productId: product.id,
        rating: chatSelectedRating,
        content: content
      });

      chat.sendMessage(
        state.activeChatRoomId,
        `[후기 작성 완료] 구매자가 따뜻한 거래 후기(별점 ${chatSelectedRating}점)를 등록했습니다.`
      );

      alert('거래 후기가 등록되었습니다! 소중한 평가 감사드립니다.');
      
      DOM.chatReviewContent.value = '';
      chatSelectedRating = 0;
      updateChatStarsDisplay(0);
      DOM.chatReviewPanel.classList.add('hidden');
      
      // Reload room
      openChatRoom(state.activeChatRoomId);
    } catch (e) {
      alert(e.message);
    }
  });

  DOM.btnModalClose.addEventListener('click', closeProductDetail);
  DOM.detailModal.addEventListener('click', (e) => {
    if (e.target === DOM.detailModal) closeProductDetail();
  });

  DOM.btnChatReport.addEventListener('click', () => {
    const room = db.getChatRoom(state.activeChatRoomId);
    if (!room) return;
    const currentUser = auth.getCurrentUser();
    const isBuyer = room.buyerEmail.toLowerCase() === currentUser.email.toLowerCase();
    const partnerEmail = isBuyer ? room.sellerEmail : room.buyerEmail;
    const partner = db.getUser(partnerEmail);
    openReportModal('user', partnerEmail, partner?.nickname || '상대 학우');
  });

  const btnReportModalClose = document.getElementById('btn-report-modal-close');
  if (btnReportModalClose) {
    btnReportModalClose.addEventListener('click', closeReportModal);
  }

  const btnReportCancel = document.getElementById('btn-report-cancel');
  if (btnReportCancel) {
    btnReportCancel.addEventListener('click', closeReportModal);
  }

  const reportForm = document.getElementById('report-form');
  if (reportForm) {
    reportForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleReportSubmit();
    });
  }

  DOM.btnSandboxToggle.addEventListener('click', () => DOM.sandboxPanel.classList.add('active'));
  DOM.btnSandboxClose.addEventListener('click', () => DOM.sandboxPanel.classList.remove('active'));
  
  DOM.btnSbFillEmail.addEventListener('click', () => {
    const randomSuffix = Math.floor(Math.random() * 1000);
    // Lock to korea.ac.kr
    DOM.signupEmail.value = `korea_student${randomSuffix}@korea.ac.kr`;
    alert('고려대학교 가상 이메일 주소가 회원가입 양식에 기입되었습니다!');
  });
  
  DOM.btnSbReset.addEventListener('click', () => {
    if (confirm('가상 데이터베이스를 초기 목업 상태로 리셋합니까?\n커스텀 상품 및 가입 내역이 모두 소거됩니다.')) {
      localStorage.clear();
      alert('DB 초기화가 완료되었습니다. 페이지를 새로고침합니다.');
      window.location.reload();
    }
  });

  window.addEventListener('campus-market:auth-change', () => {
    updateAuthUI();
    const user = auth.getCurrentUser();
    if (user) {
      navigateTo('feed-screen');
    } else {
      navigateTo('auth-screen');
    }
    syncNotifications();
  });

  window.addEventListener('campus-market:mock-email', (e) => {
    addMockEmail(e.detail);
  });

  window.addEventListener('campus-market:new-message', (e) => {
    const { roomId } = e.detail;
    if (state.activeChatRoomId === roomId) {
      db.resetUnread(roomId, auth.getCurrentUser().email);
      renderChatMessages(roomId);
    }
    loadChatRooms();
    syncNotifications();
  });

  window.addEventListener('campus-market:new-room', () => {
    loadChatRooms();
  });

  window.addEventListener('campus-market:product-update', (e) => {
    const { productId } = e.detail;
    if (state.openProductDetailId === productId) {
      openProductDetail(productId);
    }
    renderProductFeed();
  });

  window.addEventListener('campus-market:notification', () => {
    syncNotifications();
  });
  
  // Listen for resize to adjust bottom nav on the fly
  window.addEventListener('resize', () => {
    navigateTo(state.currentScreen);
  });
}

// --- INIT APP ---

function init() {
  initTheme();
  bindEvents();
  updateAuthUI();
  
  // STAGE 2: MANDATORY AUTH LOCK
  // If user is not logged in, force block all screens and stick to auth-screen on startup
  const currentUser = auth.getCurrentUser();
  if (currentUser) {
    navigateTo('feed-screen');
  } else {
    navigateTo('auth-screen');
  }
  
  syncNotifications();
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { transform: scale(1.03); box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
      100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }
  `;
  document.head.appendChild(style);
}

window.addEventListener('DOMContentLoaded', () => {
  try {
    init();
  } catch (e) {
    console.error('Initialization Error:', e);
    alert('앱 초기화 중 오류가 발생했습니다. 개발자 도구의 콘솔을 확인하거나 다음 메시지를 참고하세요:\n\n' + e.message);
  }
});
