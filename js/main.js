/* ==========================================================================
   ApexGear E-Commerce - Lógica Compartilhada & Controladores de Página
   ========================================================================== */

const STORAGE_CART = "apexgear_cart";
const STORAGE_USER = "apexgear_user";
const STORAGE_USERS_DB = "apexgear_users_db";
const STORAGE_COUPON = "apexgear_coupon";

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function showToast(message) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

/* ==========================================================================
   Gerenciamento de Sessão (Login / Cadastro)
   ========================================================================== */
function getLoggedUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USER));
  } catch {
    return null;
  }
}

function setLoggedUser(user) {
  localStorage.setItem(STORAGE_USER, JSON.stringify(user));
  renderHeaderUserState();
}

function logoutUser() {
  localStorage.removeItem(STORAGE_USER);
  renderHeaderUserState();
  showToast("Você saiu da sua conta Apex Pro.");
}

function getUsersDB() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_DB)) || [];
  } catch {
    return [];
  }
}

function saveUserToDB(user) {
  const db = getUsersDB();
  db.push(user);
  localStorage.setItem(STORAGE_USERS_DB, JSON.stringify(db));
}

function renderHeaderUserState() {
  const authSlot = document.getElementById("headerAuthSlot");
  if (!authSlot) return;

  const user = getLoggedUser();
  if (user) {
    const initial = (user.name || user.email || "P").charAt(0).toUpperCase();
    const displayName = user.nickname || user.name.split(" ")[0];
    authSlot.innerHTML = `
      <div class="user-pill">
        <span class="user-avatar">${initial}</span>
        <span>${escapeHtml(displayName)}</span>
        <button type="button" class="logout-btn" id="logoutBtn">Sair</button>
      </div>
    `;
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", logoutUser);
  } else {
    authSlot.innerHTML = `
      <a href="login.html" class="btn btn-secondary btn-sm">Entrar</a>
      <a href="cadastro.html" class="btn btn-primary btn-sm">Cadastrar</a>
    `;
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ==========================================================================
   Gerenciamento do Carrinho
   ========================================================================== */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CART)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, qty = 1, variant = null) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenVariant = variant || product.variants[0];
  const cart = getCart();
  const existing = cart.find(
    (item) => item.id === productId && item.variant === chosenVariant
  );

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      variant: chosenVariant,
      qty
    });
  }

  saveCart(cart);
  showToast(`${product.shortName} adicionado ao seu setup!`);
  openCartDrawer();
}

function changeCartQty(index, delta) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function injectCartDrawer() {
  if (document.getElementById("cartDrawer")) return;

  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <div class="cart-backdrop" id="cartBackdrop"></div>
    <aside class="cart-drawer" id="cartDrawer" aria-label="Carrinho de compras">
      <div class="cart-header">
        <div>
          <h3 class="font-display">Seu Setup</h3>
          <small style="color: var(--text-secondary);">Frete expresso grátis acima de R$ 299</small>
        </div>
        <button type="button" class="cart-close" id="cartCloseBtn" aria-label="Fechar carrinho">✕</button>
      </div>
      <div class="cart-items" id="cartItemsList"></div>
      <div class="cart-footer">
        <div class="coupon-row">
          <input type="text" id="couponInput" class="form-control" style="padding: 9px 12px;" placeholder="Cupom (ex: PRO10)" />
          <button type="button" class="btn btn-outline-cyan btn-sm" id="applyCouponBtn">Aplicar</button>
        </div>
        <div class="cart-summary-row">
          <span>Subtotal</span>
          <span id="cartSubtotal">R$ 0,00</span>
        </div>
        <div class="cart-summary-row" id="cartDiscountRow" style="display: none; color: var(--accent-success);">
          <span>Desconto (PRO10)</span>
          <span id="cartDiscount">- R$ 0,00</span>
        </div>
        <div class="cart-summary-row">
          <span>Entrega</span>
          <span id="cartShipping">Grátis</span>
        </div>
        <div class="cart-total-row">
          <span>Total</span>
          <span id="cartTotal">R$ 0,00</span>
        </div>
        <button type="button" class="btn btn-primary btn-block" id="checkoutBtn">Finalizar Pedido</button>
      </div>
    </aside>
  `;
  document.body.appendChild(wrapper);

  document.getElementById("cartBackdrop").addEventListener("click", closeCartDrawer);
  document.getElementById("cartCloseBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("applyCouponBtn").addEventListener("click", () => {
    const code = document.getElementById("couponInput").value.trim().toUpperCase();
    if (code === "PRO10") {
      localStorage.setItem(STORAGE_COUPON, "PRO10");
      updateCartUI();
      showToast("Cupom PRO10 aplicado: 10% de desconto!");
    } else {
      showToast("Cupom inválido. Experimente PRO10.");
    }
  });
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    const cart = getCart();
    if (!cart.length) {
      showToast("Adicione pelo menos um periférico antes de finalizar.");
      return;
    }
    const user = getLoggedUser();
    if (!user) {
      showToast("Faça login para concluir com benefícios Apex Pro!");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 900);
      return;
    }
    localStorage.removeItem(STORAGE_CART);
    updateCartUI();
    closeCartDrawer();
    showToast(`Pedido confirmado para ${user.nickname || user.name}! Bom treino.`);
  });
}

function openCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  if (drawer && backdrop) {
    drawer.classList.add("open");
    backdrop.classList.add("open");
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  if (drawer && backdrop) {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
  }
}

function updateCartUI() {
  const cart = getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.textContent = totalCount;
    badge.style.display = totalCount > 0 ? "grid" : "none";
  }

  const listEl = document.getElementById("cartItemsList");
  if (!listEl) return;

  if (!cart.length) {
    listEl.innerHTML = `
      <div style="text-align:center; padding: 48px 16px; color: var(--text-secondary);">
        <p style="margin-bottom: 14px;">Seu setup ainda está vazio.</p>
        <a href="produtos.html" class="btn btn-outline-cyan btn-sm">Explorar Periféricos</a>
      </div>
    `;
  } else {
    listEl.innerHTML = cart
      .map((item, idx) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        if (!product) return "";
        return `
          <div class="cart-item">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" />
            <div>
              <strong style="font-size: 0.92rem; display:block;">${escapeHtml(product.shortName)}</strong>
              <small style="color: var(--text-secondary);">${escapeHtml(item.variant)}</small>
              <div class="cart-item-controls">
                <div class="cart-qty">
                  <button type="button" data-cart-dec="${idx}" aria-label="Diminuir">-</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${idx}" aria-label="Aumentar">+</button>
                </div>
                <strong style="font-size: 0.92rem;">${formatBRL(product.price * item.qty)}</strong>
              </div>
              <button type="button" data-cart-remove="${idx}" style="background:none;border:none;color:var(--text-muted);font-size:0.75rem;cursor:pointer;margin-top:6px;">Remover</button>
            </div>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-cart-dec]").forEach((btn) =>
      btn.addEventListener("click", () => changeCartQty(Number(btn.dataset.cartDec), -1))
    );
    listEl.querySelectorAll("[data-cart-inc]").forEach((btn) =>
      btn.addEventListener("click", () => changeCartQty(Number(btn.dataset.cartInc), 1))
    );
    listEl.querySelectorAll("[data-cart-remove]").forEach((btn) =>
      btn.addEventListener("click", () => removeFromCart(Number(btn.dataset.cartRemove)))
    );
  }

  const subtotal = cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const hasCoupon = localStorage.getItem(STORAGE_COUPON) === "PRO10" && subtotal > 0;
  const discount = hasCoupon ? subtotal * 0.1 : 0;
  const shipping = subtotal === 0 || subtotal - discount >= 299 ? 0 : 24.9;
  const total = Math.max(0, subtotal - discount + shipping);

  document.getElementById("cartSubtotal").textContent = formatBRL(subtotal);
  const discountRow = document.getElementById("cartDiscountRow");
  if (hasCoupon) {
    discountRow.style.display = "flex";
    document.getElementById("cartDiscount").textContent = `- ${formatBRL(discount)}`;
  } else {
    discountRow.style.display = "none";
  }
  document.getElementById("cartShipping").textContent =
    shipping === 0 ? "Grátis" : formatBRL(shipping);
  document.getElementById("cartTotal").textContent = formatBRL(total);
}

/* ==========================================================================
   Renderização Reutilizável de Cards de Produto
   ========================================================================== */
function createProductCardHTML(product) {
  return `
    <article class="product-card">
      <a href="produto.html?id=${product.id}" class="product-media">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
        <span class="product-badge">${escapeHtml(product.badge)}</span>
        <div class="product-skill-chip">
          <span>${escapeHtml(product.skillTag)}</span>
          <strong>${escapeHtml(product.skillMetric)}</strong>
        </div>
      </a>
      <div class="product-body">
        <div class="product-meta">
          <span>${escapeHtml(product.categoryLabel)}</span>
          <span class="product-rating">★ ${product.rating.toFixed(1)} (${product.reviewsCount})</span>
        </div>
        <h3 class="product-title">
          <a href="produto.html?id=${product.id}">${escapeHtml(product.name)}</a>
        </h3>
        <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
        <div class="product-footer">
          <div class="price-block">
            <span class="price-old">${formatBRL(product.oldPrice)}</span>
            <span class="price-current">${formatBRL(product.price)}</span>
          </div>
          <div class="product-actions">
            <a href="produto.html?id=${product.id}" class="btn btn-secondary btn-sm">Detalhes</a>
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${product.id}">+ Setup</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function bindAddToCartButtons(scope = document) {
  scope.querySelectorAll("[data-add-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(btn.dataset.addCart, 1);
    });
  });
}

/* ==========================================================================
   Inicialização por Página
   ========================================================================== */
function initHomePage() {
  const grid = document.getElementById("homeProductsGrid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(createProductCardHTML).join("");
  bindAddToCartButtons(grid);
}

function initCatalogPage() {
  const grid = document.getElementById("catalogProductsGrid");
  if (!grid) return;

  const filtersWrap = document.getElementById("categoryFilters");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const resultsCount = document.getElementById("resultsCount");

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("cat") || "todos";
  let searchQuery = "";
  let sortMode = "featured";

  filtersWrap.innerHTML = CATEGORIES.map(
    (cat) => `
      <button type="button" class="filter-pill ${cat.id === activeCategory ? "active" : ""}" data-cat="${cat.id}">
        ${escapeHtml(cat.label)}
      </button>
    `
  ).join("");

  function renderCatalog() {
    let items = [...PRODUCTS];

    if (activeCategory !== "todos") {
      items = items.filter((p) => p.category === activeCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.skillTag.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      );
    }

    if (sortMode === "price-asc") items.sort((a, b) => a.price - b.price);
    else if (sortMode === "price-desc") items.sort((a, b) => b.price - a.price);
    else if (sortMode === "rating") items.sort((a, b) => b.rating - a.rating);

    resultsCount.textContent = `${items.length} ${items.length === 1 ? "periférico encontrado" : "periféricos encontrados"}`;

    if (!items.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3 style="margin-bottom:8px;">Nenhum periférico encontrado</h3>
          <p style="color:var(--text-secondary);margin-bottom:18px;">Tente limpar a busca ou selecionar outra categoria.</p>
          <button type="button" class="btn btn-outline-cyan btn-sm" id="resetFiltersBtn">Mostrar todos os produtos</button>
        </div>
      `;
      document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        activeCategory = "todos";
        searchQuery = "";
        searchInput.value = "";
        filtersWrap.querySelectorAll(".filter-pill").forEach((b) =>
          b.classList.toggle("active", b.dataset.cat === "todos")
        );
        renderCatalog();
      });
      return;
    }

    grid.innerHTML = items.map(createProductCardHTML).join("");
    bindAddToCartButtons(grid);
  }

  filtersWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    filtersWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCatalog();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderCatalog();
  });

  sortSelect.addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderCatalog();
  });

  renderCatalog();
}

function initProductDetailPage() {
  const container = document.getElementById("productDetailContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || PRODUCTS[0].id;
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  document.title = `${product.name} | ApexGear`;
  const breadcrumbName = document.getElementById("breadcrumbProductName");
  if (breadcrumbName) breadcrumbName.textContent = product.shortName;

  let selectedVariant = product.variants[0];
  let quantity = 1;

  const specsRows = Object.entries(product.specs)
    .map(
      ([k, v]) => `
        <tr>
          <th>${escapeHtml(k)}</th>
          <td>${escapeHtml(v)}</td>
        </tr>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="detail-gallery">
      <img src="${product.image}" alt="${escapeHtml(product.name)}" />
      <div class="detail-gallery-footer">
        <span>Garantia Oficial Apex Pro: <strong>24 meses</strong></span>
        <span style="color: var(--accent-cyan);">Em estoque • Envio imediato</span>
      </div>
    </div>

    <div class="detail-info">
      <div class="detail-badges">
        <span class="badge-chip">${escapeHtml(product.badge)}</span>
        <span class="badge-chip badge-chip-indigo">${escapeHtml(product.skillTag)}</span>
      </div>

      <h1>${escapeHtml(product.name)}</h1>

      <div class="detail-rating-row">
        <span class="product-rating">★ ${product.rating.toFixed(1)}</span>
        <span>${product.reviewsCount} avaliações verificadas de jogadores</span>
      </div>

      <div class="detail-price-box">
        <span class="price-old">${formatBRL(product.oldPrice)}</span>
        <div class="detail-price-main">${formatBRL(product.price)}</div>
        <div class="detail-installments">
          Em até 12x de ${formatBRL(product.price / 12)} sem juros • ou 10% OFF com cupom PRO10
        </div>
      </div>

      <p class="detail-desc">${escapeHtml(product.fullDesc)}</p>

      <div class="skill-boost-box">
        <h3>Como este periférico eleva seu nível (${escapeHtml(product.skillMetric)})</h3>
        <ul class="skill-boost-list">
          ${product.skillBenefits.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      </div>

      <div class="variant-group">
        <label>Edição / Acabamento:</label>
        <div class="variant-options" id="variantOptions">
          ${product.variants
            .map(
              (v, idx) =>
                `<button type="button" class="variant-btn ${idx === 0 ? "active" : ""}" data-variant="${escapeHtml(v)}">${escapeHtml(v)}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="detail-buy-row">
        <div class="qty-selector">
          <button type="button" id="qtyDecBtn" aria-label="Diminuir quantidade">-</button>
          <span id="qtyValue">1</span>
          <button type="button" id="qtyIncBtn" aria-label="Aumentar quantidade">+</button>
        </div>
        <button type="button" class="btn btn-primary btn-lg" id="detailAddCartBtn" style="flex:1;">
          Adicionar ao Setup
        </button>
        <button type="button" class="btn btn-outline-cyan btn-lg" id="detailBuyNowBtn">
          Comprar Agora
        </button>
      </div>

      <div class="specs-card">
        <h3>Especificações Técnicas</h3>
        <table class="specs-table">
          <tbody>${specsRows}</tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("variantOptions").addEventListener("click", (e) => {
    const btn = e.target.closest(".variant-btn");
    if (!btn) return;
    selectedVariant = btn.dataset.variant;
    document.querySelectorAll(".variant-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });

  const qtyValue = document.getElementById("qtyValue");
  document.getElementById("qtyDecBtn").addEventListener("click", () => {
    if (quantity > 1) {
      quantity -= 1;
      qtyValue.textContent = quantity;
    }
  });
  document.getElementById("qtyIncBtn").addEventListener("click", () => {
    quantity += 1;
    qtyValue.textContent = quantity;
  });

  document.getElementById("detailAddCartBtn").addEventListener("click", () => {
    addToCart(product.id, quantity, selectedVariant);
  });

  document.getElementById("detailBuyNowBtn").addEventListener("click", () => {
    addToCart(product.id, quantity, selectedVariant);
  });

  const relatedGrid = document.getElementById("relatedProductsGrid");
  if (relatedGrid) {
    const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
    relatedGrid.innerHTML = related.map(createProductCardHTML).join("");
    bindAddToCartButtons(relatedGrid);
  }
}

function initAuthPages() {
  // Toggle mostrar/ocultar senha em qualquer formulário
  document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.togglePassword);
      if (!target) return;
      const isPass = target.type === "password";
      target.type = isPass ? "text" : "password";
      btn.textContent = isPass ? "Ocultar" : "Mostrar";
    });
  });

  // Botões de login social rápido (simulação interativa)
  document.querySelectorAll("[data-social-provider]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const provider = btn.dataset.socialProvider;
      setLoggedUser({
        name: `Player ${provider}`,
        nickname: `Apex_${provider}`,
        email: `player@${provider.toLowerCase()}.gg`
      });
      localStorage.setItem(STORAGE_COUPON, "PRO10");
      showToast(`Conectado via ${provider}! Cupom PRO10 desbloqueado.`);
      setTimeout(() => {
        window.location.href = "index.html";
      }, 950);
    });
  });

  // Formulário de Login
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const feedback = document.getElementById("loginFeedback");
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Informe um e-mail válido e uma senha com pelo menos 6 caracteres.";
        return;
      }

      const db = getUsersDB();
      const found = db.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (found && found.password !== password) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Senha incorreta para este e-mail. Tente novamente.";
        return;
      }

      const userPayload = found || {
        name: email.split("@")[0],
        nickname: email.split("@")[0],
        email
      };

      setLoggedUser(userPayload);
      feedback.className = "form-feedback success";
      feedback.textContent = "Login realizado! Carregando seu painel Apex Pro...";
      setTimeout(() => {
        window.location.href = "index.html";
      }, 850);
    });

    const forgotLink = document.getElementById("forgotPasswordLink");
    if (forgotLink) {
      forgotLink.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Enviamos um link de redefinição para o seu e-mail cadastrado.");
      });
    }
  }

  // Formulário de Cadastro
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const feedback = document.getElementById("registerFeedback");
    const passInput = document.getElementById("registerPassword");
    const strengthBars = document.querySelectorAll(".strength-bar");
    const strengthText = document.getElementById("strengthText");

    if (passInput) {
      passInput.addEventListener("input", () => {
        const val = passInput.value;
        let score = 0;
        if (val.length >= 6) score++;
        if (/[A-Z]/.test(val)) score++;
        if (/[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val) || val.length >= 10) score++;

        const colors = ["#ef4444", "#f59e0b", "#3b82f6", "#10b981"];
        const labels = ["Fraca", "Média", "Boa", "Forte"];

        strengthBars.forEach((bar, i) => {
          bar.style.background =
            i < score ? colors[Math.max(0, score - 1)] : "rgba(255,255,255,0.1)";
        });
        strengthText.textContent = val ? labels[Math.max(0, score - 1)] : "Senha";
      });
    }

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("registerName").value.trim();
      const nickname = document.getElementById("registerNickname").value.trim();
      const email = document.getElementById("registerEmail").value.trim();
      const mainGame = document.getElementById("registerGame").value;
      const password = document.getElementById("registerPassword").value;
      const confirm = document.getElementById("registerConfirmPassword").value;
      const terms = document.getElementById("registerTerms").checked;

      if (name.length < 3) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Digite seu nome completo para continuar.";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Informe um endereço de e-mail válido.";
        return;
      }
      if (password.length < 6) {
        feedback.className = "form-feedback error";
        feedback.textContent = "A senha precisa ter no mínimo 6 caracteres.";
        return;
      }
      if (password !== confirm) {
        feedback.className = "form-feedback error";
        feedback.textContent = "As senhas não coincidem.";
        return;
      }
      if (!terms) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Aceite os termos do Clube Apex Pro para criar sua conta.";
        return;
      }

      const newUser = { name, nickname: nickname || name.split(" ")[0], email, mainGame, password };
      saveUserToDB(newUser);
      setLoggedUser(newUser);
      localStorage.setItem(STORAGE_COUPON, "PRO10");

      feedback.className = "form-feedback success";
      feedback.textContent = "Conta criada com sucesso! Cupom PRO10 (10% OFF) ativado no seu carrinho.";
      setTimeout(() => {
        window.location.href = "produtos.html";
      }, 1100);
    });
  }
}

/* ==========================================================================
   Bootstrap Global
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  injectCartDrawer();
  renderHeaderUserState();
  updateCartUI();

  const cartTrigger = document.getElementById("cartTriggerBtn");
  if (cartTrigger) {
    cartTrigger.addEventListener("click", openCartDrawer);
  }

  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("mainNavLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  initHomePage();
  initCatalogPage();
  initProductDetailPage();
  initAuthPages();
});
