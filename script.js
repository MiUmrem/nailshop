// ============================================================
//  НАСТРОЙКА ОТПРАВКИ ЗАЯВОК В TELEGRAM
// ============================================================
// 1. Создайте бота через @BotFather в Telegram → получите токен
//    (вида 123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx)
// 2. Узнайте свой chat_id через @userinfobot → вам придёт число
//    (например, 123456789; для групп — отрицательное, -100...)
// 3. Вставьте оба значения ниже.
// 4. Напишите своему боту /start (иначе Telegram не даст ему
//    отправлять вам сообщения).
// ============================================================
const TG_BOT_TOKEN = '9057355087:AAHvyEImvx_aS5iN3nPKVOfaD5hqAZarBmA';
const TG_CHAT_ID   = '6161364321';

// ============================================================
//  МОДАЛЬНОЕ ОКНО ЗАКАЗА
// ============================================================
const modal        = document.getElementById('orderModal');
const modalClose   = document.getElementById('modalClose');
const modalOverlay = document.getElementById('modalOverlay');
const orderProduct = document.getElementById('orderProduct');
const productLabel = document.getElementById('productLabel');

// Открытие модалки при клике на «Заказать»
document.querySelectorAll('.card__btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.product;
    orderProduct.value = name;
    productLabel.textContent = 'Товар: ' + name;
    modal.classList.add('modal--open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

// Закрытие модалки
function closeModal() {
  modal.classList.remove('modal--open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ============================================================
//  МОБИЛЬНОЕ МЕНЮ (БУРГЕР)
// ============================================================
const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');

burger.addEventListener('click', () => nav.classList.toggle('nav--open'));
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('nav--open'));
});

// ============================================================
//  ОТПРАВКА В TELEGRAM
// ============================================================

// Человеческие подписи для полей формы
const FIELD_LABELS = {
  name:    '👤 Имя',
  phone:   '📞 Телефон',
  message: '💬 Сообщение',
  product: '💅 Товар'
};

// Формируем красивое текстовое сообщение из данных формы
function buildTelegramMessage(formData, formTitle) {
  const lines = [`🔔 <b>Новая заявка с сайта</b>`, `📋 ${formTitle}`, ''];

  formData.forEach((value, key) => {
    // Пропускаем служебные и пустые поля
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

// Отправка сообщения через Telegram Bot API
async function sendToTelegram(text) {
  const url = `https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TG_CHAT_ID,
      text: text,
      parse_mode: 'HTML',
      disable_web_page_preview: true
    })
  });

  const result = await response.json();
  if (!response.ok || !result.ok) {
    console.error('Telegram API error:', result);
    throw new Error(result.description || 'Telegram API error');
  }
  return result;
}

// Универсальный обработчик формы
async function handleFormSubmit(form, formTitle, successMessage, closeModalAfter = false) {
  const submitBtn   = form.querySelector('button[type="submit"]');
  const originalTxt = submitBtn.textContent;

  // Демо-режим, если токен/chat_id не заполнены
  if (
    !TG_BOT_TOKEN || TG_BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE' ||
    !TG_CHAT_ID   || TG_CHAT_ID   === 'YOUR_CHAT_ID_HERE'
  ) {
    alert(successMessage + '\n\n⚠️ ДЕМО-РЕЖИМ.\nЧтобы получать заявки в Telegram, укажите TG_BOT_TOKEN и TG_CHAT_ID в script.js');
    form.reset();
    if (closeModalAfter) closeModal();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Отправка...';

  try {
    const formData = new FormData(form);
    const text = buildTelegramMessage(formData, formTitle);
    await sendToTelegram(text);

    alert(successMessage);
    form.reset();
    if (closeModalAfter) closeModal();
  } catch (err) {
    alert('Не удалось отправить заявку. Попробуйте позже или позвоните нам.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalTxt;
  }
}

// Форма заказа (модалка)
document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  handleFormSubmit(
    e.target,
    'Оформление заказа',
    'Спасибо! Заявка отправлена — мы свяжемся с вами.',
    true
  );
});

// Форма обратной связи (контакты)
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  handleFormSubmit(
    e.target,
    'Обратная связь',
    'Спасибо! Сообщение отправлено — мы ответим в ближайшее время.'
  );
});