// ============================================================
//  НАСТРОЙКА ОТПРАВКИ ЗАЯВОК В TELEGRAM
// ============================================================
const TG_BOT_TOKEN = '9057355087:AAHvyEImvx_aS5iN3nPKVOfaD5hqAZarBmA';
const TG_CHAT_ID   = '6161364321';

// ============================================================
//  КУРС: сколько BYN в 1 ₽ (можно менять)
//  1 BYN ≈ 28.5 ₽ → 1 ₽ ≈ 0.0351 BYN
// ============================================================
const BYN_RATE = 0.0351;

// ============================================================
//  ТОВАРЫ (база данных)
// ============================================================
const PRODUCTS = [
  {
    id: 'gel-pink-quartz',
    name: 'Гель-лак «Розовый кварц»',
    category: 'Гель-лаки',
    price: 590,
    image: 'https://placehold.co/800x800/6D28D9/FACC15?text=Розовый+кварц',
    short: 'Стойкое покрытие до 3 недель, объём 10 мл',
    full: 'Профессиональный гель-лак с плотной пигментацией и бархатной текстурой. Ложится ровно в один слой, не полосит и не требует тщательной растушёвки. Идеален как для салонного, так и для домашнего использования. Стойкость до 3 недель при соблюдении технологии нанесения.',
    specs: [
      ['Объём', '10 мл'],
      ['Тип', 'Гель-лак'],
      ['Оттенок', 'Розовый кварц'],
      ['Стойкость', 'до 21 дня'],
      ['Пигментация', 'Плотная, 1 слой']
    ]
  },
  {
    id: 'gel-gold',
    name: 'Гель-лак «Золото»',
    category: 'Гель-лаки',
    price: 650,
    image: 'https://placehold.co/800x800/FACC15/6D28D9?text=Золото',
    short: 'Металлический шиммер, объём 10 мл',
    full: 'Роскошный гель-лак с металлическим шиммером, который создаёт эффект жидкого золота на ногтях. Отлично смотрится как сольное покрытие и в дизайнах с матовым топом. Мелкий шиммер не «скатывается» и распределяется равномерно.',
    specs: [
      ['Объём', '10 мл'],
      ['Тип', 'Гель-лак с шиммером'],
      ['Оттенок', 'Золотой металлик'],
      ['Стойкость', 'до 21 дня'],
      ['Финиш', 'Глянцевый']
    ]
  },
  {
    id: 'file-crystal',
    name: 'Пилка «Кристалл»',
    category: 'Пилки',
    price: 290,
    image: 'https://placehold.co/800x800/6D28D9/FACC15?text=Пилка+Кристалл',
    short: 'Стеклянная пилка для натуральных ногтей',
    full: 'Стеклянная пилка премиум-класса с мелким напылением. Бережно обрабатывает натуральные ногти, не расслаивает пластину и не оставляет микротрещин. Служит до 2 лет при правильном уходе, легко моется и дезинфицируется.',
    specs: [
      ['Материал', 'Закалённое стекло'],
      ['Зернистость', '240 грит'],
      ['Длина', '13,5 см'],
      ['Назначение', 'Натуральные ногти'],
      ['Многоразовая', 'Да, до 2 лет']
    ]
  },
  {
    id: 'file-buffer-silk',
    name: 'Пилка-баф «Шёлк»',
    category: 'Пилки',
    price: 190,
    image: 'https://placehold.co/800x800/FACC15/6D28D9?text=Пилка-баф',
    short: 'Мягкая шлифовка, 240 грит, многоразовая',
    full: 'Мягкая пилка-баф для финальной шлифовки ногтевой пластины и придания ей гладкости. Идеально подходит для подготовки к нанесению базы. Мягкая основа не травмирует ноготь, а мелкое напыление придаёт естественный блеск.',
    specs: [
      ['Материал', 'Поролон + абразив'],
      ['Зернистость', '240 / 400 грит'],
      ['Размер', '18 × 2,5 см'],
      ['Назначение', 'Шлифовка и полировка'],
      ['Многоразовая', 'Да']
    ]
  },
  {
    id: 'top-no-sticky',
    name: 'Топ без липкого слоя',
    category: 'Топы',
    price: 490,
    image: 'https://placehold.co/800x800/6D28D9/FACC15?text=Топ+без+липкости',
    short: 'Глянцевый финиш, не требует снятия липкости',
    full: 'Инновационный топ с эффектом «без липкого слоя»: после полимеризации в лампе не требует снятия дисперсии. Даёт зеркальный глянец, защищает дизайн от сколов и выцветания. Экономит время мастера и упрощает работу.',
    specs: [
      ['Объём', '10 мл'],
      ['Финиш', 'Глянцевый'],
      ['Липкий слой', 'Отсутствует'],
      ['Стойкость', 'до 4 недель'],
      ['Полимеризация', 'LED 60 сек']
    ]
  },
  {
    id: 'base-rubber',
    name: 'База каучуковая',
    category: 'Базы',
    price: 450,
    image: 'https://placehold.co/800x800/FACC15/6D28D9?text=База+каучук',
    short: 'Прочное сцепление, выравнивает ногтевую пластину',
    full: 'Каучуковая база с идеальной консистенцией: не растекается, легко распределяется и отлично выравнивает ногтевую пластину. Обеспечивает надёжное сцепление гель-лака с ногтем, предотвращает отслойки и продлевает носку покрытия.',
    specs: [
      ['Объём', '10 мл'],
      ['Тип', 'Каучуковая'],
      ['Слой', 'Выравнивающий'],
      ['Стойкость', 'до 4 недель'],
      ['Полимеризация', 'LED 60 сек']
    ]
  }
];

// ============================================================
//  УТИЛИТЫ
// ============================================================
function toBYN(rub) {
  return (rub * BYN_RATE).toFixed(2);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ============================================================
//  ОТРИСОВКА КАРТОЧЕК ТОВАРА
// ============================================================
function productCardHTML(product) {
  return `
    <article class="card" data-product-id="${product.id}">
      <div class="card__img-wrap">
        <span class="card__category">${escapeHtml(product.category)}</span>
        <img src="${product.image}" alt="${escapeHtml(product.name)}" class="card__img" loading="lazy">
      </div>
      <div class="card__body">
        <h3 class="card__title">${escapeHtml(product.name)}</h3>
        <p class="card__desc">${escapeHtml(product.short)}</p>
        <div class="card__footer">
          <div class="card__price">
            <span class="price-rub">${product.price} ₽</span>
            <span class="price-byn">${toBYN(product.price)} BYN</span>
          </div>
          <button type="button" class="btn btn--primary card__btn js-order" data-product-id="${product.id}">Заказать</button>
        </div>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.slice(0, 3).map(productCardHTML).join('');
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(productCardHTML).join('');
}

// ============================================================
//  СТРАНИЦА ТОВАРА
// ============================================================
function renderProduct(id) {
  const container = document.getElementById('productContainer');
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    container.innerHTML = `
      <p style="text-align:center;padding:40px 0;">Товар не найден.</p>
      <div style="text-align:center;">
        <a href="#/catalog" class="btn btn--primary">← В каталог</a>
      </div>
    `;
    return;
  }

  const byn = toBYN(product.price);

  container.innerHTML = `
    <a href="#/catalog" class="back-link">← Назад в каталог</a>
    <div class="product-detail">
      <div class="product-detail__media">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" class="product-detail__img">
      </div>
      <div class="product-detail__info">
        <span class="product-detail__category">${escapeHtml(product.category)}</span>
        <h1 class="product-detail__title">${escapeHtml(product.name)}</h1>
        <div class="product-detail__price">
          <span class="price-rub">${product.price} ₽</span>
          <span class="price-byn">/ ${byn} BYN</span>
        </div>
        <p class="product-detail__desc">${escapeHtml(product.full)}</p>

        <h3 class="product-detail__subtitle">Характеристики</h3>
        <ul class="specs">
          ${product.specs.map(([k, v]) => `<li><span>${escapeHtml(k)}</span><span>${escapeHtml(v)}</span></li>`).join('')}
        </ul>

        <div class="product-detail__buy">
          <div class="quantity">
            <button type="button" class="qty-btn" data-act="dec" aria-label="Уменьшить">−</button>
            <input type="number" class="qty-input" id="productQty" value="1" min="1" max="99" inputmode="numeric">
            <button type="button" class="qty-btn" data-act="inc" aria-label="Увеличить">+</button>
          </div>
          <button type="button" class="btn btn--primary btn--lg" id="buyBtn">Заказать</button>
        </div>

        <div class="product-detail__total">
          Итого: <strong id="detailTotal">${product.price} ₽ / ${byn} BYN</strong>
        </div>
      </div>
    </div>
  `;

  const qtyInput = document.getElementById('productQty');
  const totalEl = document.getElementById('detailTotal');

  function updateTotal() {
    const q = Math.max(1, Math.min(99, parseInt(qtyInput.value) || 1));
    qtyInput.value = q;
    const tRub = product.price * q;
    totalEl.textContent = `${tRub} ₽ / ${toBYN(tRub)} BYN`;
  }

  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      let v = parseInt(qtyInput.value) || 1;
      v = btn.dataset.act === 'inc' ? v + 1 : Math.max(1, v - 1);
      qtyInput.value = Math.min(99, v);
      updateTotal();
    });
  });

  qtyInput.addEventListener('input', updateTotal);

  document.getElementById('buyBtn').addEventListener('click', () => {
    openOrderModal(product.id, parseInt(qtyInput.value) || 1);
  });
}

// ============================================================
//  РОУТЕР (SPA)
// ============================================================
function router() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#/, '').split('/').filter(Boolean);
  const page = parts[0] || '';
  const id = parts[1] || '';

  document.querySelectorAll('.page').forEach(p => p.classList.remove('page--active'));

  let targetId = 'page-home';
  if (page === 'catalog') targetId = 'page-catalog';
  else if (page === 'about') targetId = 'page-about';
  else if (page === 'delivery') targetId = 'page-delivery';
  else if (page === 'contacts') targetId = 'page-contacts';
  else if (page === 'product' && id) {
    targetId = 'page-product';
    renderProduct(id);
  }

  const target = document.getElementById(targetId);
  if (target) target.classList.add('page--active');

  // Активная ссылка в меню
  document.querySelectorAll('.nav__link').forEach(link => {
    const route = link.dataset.route;
    const isHome = route === '/' && (!page || page === '');
    const isMatch = route === '/' + page;
    link.classList.toggle('active', isHome || isMatch);
  });

  // Закрываем мобильное меню
  document.getElementById('nav').classList.remove('nav--open');

  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ============================================================
//  МОДАЛЬНОЕ ОКНО ЗАКАЗА
// ============================================================
const modal = document.getElementById('orderModal');
const modalClose = document.getElementById('modalClose');
const orderPreview = document.getElementById('orderPreview');

function openOrderModal(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const totalRub = product.price * quantity;
  const totalByn = toBYN(totalRub);

  document.getElementById('orderProduct').value = product.name;
  document.getElementById('orderQuantity').value = quantity;
  document.getElementById('orderTotal').value = `${totalRub} ₽ / ${totalByn} BYN`;

  orderPreview.innerHTML = `
    <div class="order-preview__row"><span>Товар</span><strong>${escapeHtml(product.name)}</strong></div>
    <div class="order-preview__row"><span>Количество</span><strong>${quantity} шт.</strong></div>
    <div class="order-preview__row"><span>Итого</span><strong>${totalRub} ₽ / ${totalByn} BYN</strong></div>
  `;

  modal.classList.add('modal--open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('modal--open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.querySelector('[data-close]').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Делегирование кликов: карточка → страница товара, кнопка «Заказать» → модалка
document.addEventListener('click', e => {
  const orderBtn = e.target.closest('.js-order');
  if (orderBtn) {
    e.stopPropagation();
    openOrderModal(orderBtn.dataset.productId, 1);
    return;
  }
  const card = e.target.closest('.card[data-product-id]');
  if (card) {
    location.hash = '#/product/' + card.dataset.productId;
  }
});

// ============================================================
//  МОБИЛЬНОЕ МЕНЮ
// ============================================================
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('nav--open');
});

// ============================================================
//  ОТПРАВКА В TELEGRAM
// ============================================================
const FIELD_LABELS = {
  name:     '👤 Имя',
  phone:    '📞 Телефон',
  telegram: '✈️ Telegram',
  product:  '📦 Товар',
  quantity: '🔢 Количество',
  total:    '💰 Сумма',
  message:  '💬 Сообщение'
};

function buildTelegramMessage(formData, title) {
  const lines = [`🔔 <b>${title}</b>`, ''];
  formData.forEach((value, key) => {
    if (!value || key === 'access_key') return;
    const label = FIELD_LABELS[key] || key;
    lines.push(`${label}: ${value}`);
  });
  const now = new Date().toLocaleString('ru-RU', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
  lines.push('', `🕐 ${now}`);
  return lines.join('\n');
}

async function sendToTelegram(text) {
  const url = `https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TG_CHAT_ID,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true
    })
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(result.description || 'Telegram API error');
}

async function handleFormSubmit(form, title, successMessage, closeAfter = false) {
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalTxt = submitBtn.textContent;

  // Проверка обязательных полей (name, phone)
  const formData = new FormData(form);
  const name = (formData.get('name') || '').toString().trim();
  const phone = (formData.get('phone') || '').toString().trim();
  const message = (formData.get('message') || '').toString().trim();

  if (!name) { alert('Пожалуйста, укажите ваше имя.'); return; }
  if (!phone) { alert('Пожалуйста, укажите номер телефона.'); return; }
  if (form.id === 'contactForm' && !message) { alert('Пожалуйста, напишите сообщение.'); return; }

  if (!TG_BOT_TOKEN || TG_BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE' ||
      !TG_CHAT_ID   || TG_CHAT_ID   === 'YOUR_CHAT_ID_HERE') {
    alert(successMessage + '\n\n⚠️ ДЕМО-РЕЖИМ.\nУкажите TG_BOT_TOKEN и TG_CHAT_ID в script.js');
    form.reset();
    if (closeAfter) closeModal();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Отправка...';

  try {
    await sendToTelegram(buildTelegramMessage(formData, title));
    alert(successMessage);
    form.reset();
    if (closeAfter) closeModal();
  } catch (err) {
    console.error(err);
    alert('Не удалось отправить заявку. Попробуйте позже или позвоните нам.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalTxt;
  }
}

// Форма заказа (модалка)
document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  handleFormSubmit(e.target, 'Новый заказ', 'Спасибо! Заявка отправлена — мы свяжемся с вами.', true);
});

// Форма обратной связи (контакты)
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  handleFormSubmit(e.target, 'Обратная связь', 'Спасибо! Сообщение отправлено — мы ответим в ближайшее время.');
});

// ============================================================
//  СТАРТ
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  renderCatalog();
  router();
});
window.addEventListener('hashchange', router);