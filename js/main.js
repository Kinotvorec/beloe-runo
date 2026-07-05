// ============================================
// СКРИПТЫ САЙТА «БЕЛОЕ РУНО»
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    loadConfig();
    initScrollTop();
    initNavbarScroll();
    initAnimations();
});

// Загрузка данных из config.js
function loadConfig() {
    const cfg = SITE_CONFIG;

    // Бренд
    document.title = cfg.brand.name + ' — ' + cfg.brand.tagline;

    // Контакты
    document.getElementById('contact-phone').textContent = cfg.brand.phone;
    document.getElementById('contact-phone').href = 'tel:' + cfg.brand.phone.replace(/[^\d+]/g, '');
    document.getElementById('contact-email').textContent = cfg.brand.email;
    document.getElementById('contact-email').href = 'mailto:' + cfg.brand.email;
    document.getElementById('contact-address').textContent = cfg.brand.address;

    if (cfg.brand.social.telegram) {
        document.getElementById('contact-telegram').href = cfg.brand.social.telegram;
        document.getElementById('contact-telegram').textContent = cfg.brand.social.telegram.replace('https://t.me/', '@');
    }

    // Услуги
    const servicesGrid = document.getElementById('services-grid');
    servicesGrid.innerHTML = cfg.services.map(s => `
        <div class="service-card">
            <div class="service-icon">${s.icon}</div>
            <h3>${s.title}</h3>
            <p>${s.description}</p>
            <div class="service-price">${s.price}</div>
        </div>
    `).join('');

    // Условия
    function fillTerms(id, items) {
        const el = document.getElementById(id);
        if (el && items && items.length) {
            el.innerHTML = '<ul>' + items.map(i => `<li>${i}</li>`).join('') + '</ul>';
        }
    }
    fillTerms('terms-timing', cfg.terms.timing);
    fillTerms('terms-prepayment', cfg.terms.prepayment);
    fillTerms('terms-delivery', cfg.terms.delivery);
    fillTerms('terms-return', cfg.terms.return);
    fillTerms('terms-care', cfg.terms.care);

    // Реквизиты — карта
    if (cfg.payment.cardNumber) {
        document.getElementById('card-block').style.display = 'block';
        document.getElementById('card-number').textContent = cfg.payment.cardNumber;
        document.getElementById('card-holder').textContent = cfg.payment.cardHolder || '';
        document.getElementById('card-bank').textContent = cfg.payment.cardBank || '';
    }

    // ЮMoney
    if (cfg.payment.yoomoney) {
        document.getElementById('yoomoney-block').style.display = 'block';
        document.getElementById('yoomoney-wallet').textContent = cfg.payment.yoomoney;
    }

    // СБП
    if (cfg.payment.sbpPhone) {
        document.getElementById('sbp-block').style.display = 'block';
        document.getElementById('sbp-phone').textContent = cfg.payment.sbpPhone;
        document.getElementById('sbp-bank').textContent = cfg.payment.sbpBank || '';
    }

    // ИП
    if (cfg.payment.ip) {
        document.getElementById('ip-name').textContent = cfg.payment.ip.name || '';
        document.getElementById('ip-inn').textContent = cfg.payment.ip.inn || '';
        document.getElementById('ip-ogrnip').textContent = cfg.payment.ip.ogrnip || '';
    }

    // Отзывы
    const reviewsSlider = document.getElementById('reviews-slider');
    reviewsSlider.innerHTML = cfg.reviews.map(r => `
        <div class="review-card">
            <div class="review-text">"${r.text}"</div>
            <div class="review-author">${r.name}</div>
            <div class="review-date">${r.date}</div>
        </div>
    `).join('');
}

// Копирование в буфер
function copyToClipboard(elementId) {
    const text = document.getElementById(elementId).textContent;
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.querySelector(`[onclick="copyToClipboard('${elementId}')"]`);
        const original = btn.textContent;
        btn.textContent = '✓';
        btn.classList.add('copied');
        setTimeout(() => {
            btn.textContent = original;
            btn.classList.remove('copied');
        }, 1500);
    }).catch(() => {
        // Fallback для старых браузеров
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    });
}

// Кнопка наверх
function initScrollTop() {
    const btn = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Навбар при скролле
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 2px 20px rgba(61, 41, 20, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

// Мобильное меню
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// Анимации появления
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .term-card, .payment-card, .contact-card, .review-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}
