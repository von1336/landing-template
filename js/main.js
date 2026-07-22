// Липкий хедер
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});

// Бургер-меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// Анимации при скролле
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .portfolio-item, .review-card').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Форма
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  const phone = data.get('phone').trim();

  if (!name || !phone) {
    alert('Заполните имя и телефон');
    return;
  }

  // тут обычно fetch на бэкенд, но для демо просто покажем alert
  const btn = form.querySelector('button[type=submit]');
  btn.textContent = 'Отправлено ✓';
  btn.disabled = true;

  setTimeout(() => {
    alert(`Спасибо, ${name}! Мы перезвоним вам в течение 15 минут.`);
    form.reset();
    btn.textContent = 'Отправить заявку';
    btn.disabled = false;
  }, 500);
});

// Маска для телефона — простая, без библиотек
const phoneInput = form.querySelector('input[name=phone]');
phoneInput.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '');
  if (v.startsWith('8')) v = '7' + v.slice(1);
  if (!v.startsWith('7')) v = '7' + v;
  v = v.slice(0, 11);
  const parts = [];
  if (v.length > 0) parts.push('+7');
  if (v.length > 1) parts.push(' (' + v.slice(1, 4));
  if (v.length >= 4) parts[parts.length - 1] += ')';
  if (v.length > 4) parts.push(' ' + v.slice(4, 7));
  if (v.length > 7) parts.push('-' + v.slice(7, 9));
  if (v.length > 9) parts.push('-' + v.slice(9, 11));
  e.target.value = parts.join('');
});
