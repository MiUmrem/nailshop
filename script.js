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
//  ОТПРАВКА ФОРМ (Formspree + демо-режим)
// ============================================================
async function handleFormSubmit(form, successMessage, closeModalAfter = false) {
  const submitBtn   = form.querySelector('button[type="submit"]');
  const originalTxt = submitBtn.textContent;
  const action      = form.getAttribute('action') || '';

  submitBtn.disabled = true;
  submitBtn.textContent = 'Отправка...';

  try {
    // Если Formspree ещё не настроен — работаем в демо-режиме
    if (action.includes('YOUR_FORM_ID')) {
      await new Promise(r => setTimeout(r, 700));
      alert(successMessage + '\n\n⚠️ Это демо-режим. Чтобы получать заявки, настройте Formspree (инструкция в README).');
      form.reset();
      if (closeModalAfter) closeModal();
      return;
    }

    // Реальная отправка на Formspree
    const TG_TOKEN = '9057355087:AAHvyEImvx_aS5iN3nPKVOfaD5hqAZarBmA';
const TG_CHAT  = '6161364321';
const text = `Новая заявка!\nИмя: ${formData.get('name')}\nТелефон: ${formData.get('phone')}\nТовар: ${formData.get('product') || '—'}`;
await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ chat_id: TG_CHAT, text })
});
    if (response.ok) {
      alert(successMessage);
      form.reset();
      if (closeModalAfter) closeModal();
    } else {
      alert('Не удалось отправить заявку. Попробуйте позже или позвоните нам.');
    }
  } catch (err) {
    alert('Ошибка сети. Проверьте подключение и попробуйте снова.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalTxt;
  }
}

// Форма заказа (модалка)
document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  handleFormSubmit(e.target, 'Спасибо! Заявка отправлена — мы свяжемся с вами.', true);
});

// Форма обратной связи (контакты)
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  handleFormSubmit(e.target, 'Спасибо! Сообщение отправлено — мы ответим в ближайшее время.');
});
