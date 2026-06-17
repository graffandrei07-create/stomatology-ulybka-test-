// Calculator
const calculatorItems = document.querySelectorAll('.calculator__item');
const calculatorResult = document.getElementById('calculatorResult');
const totalPrice = document.getElementById('totalPrice');

const prices = {
    caries: 2900,
    implant: 29000,
    hygiene: 4500,
    braces: 89000
};

let selectedService = null;

calculatorItems.forEach(item => {
    item.addEventListener('click', () => {
        calculatorItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        selectedService = item.dataset.service;
        
        calculatorResult.style.display = 'block';
        totalPrice.textContent = prices[selectedService].toLocaleString('ru-RU');
    });
});

// Prices Tabs
const pricesTabs = document.querySelectorAll('.prices-tab');
const pricesRows = document.querySelectorAll('.prices-table tbody tr');

pricesTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Update active tab
        pricesTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const category = tab.dataset.tab;
        
        // Filter rows
        pricesRows.forEach(row => {
            if (category === 'all' || row.dataset.category === category) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
});

// Doctors Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const doctorCards = document.querySelectorAll('.doctor-card-full');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        // Filter cards
        doctorCards.forEach(card => {
            if (filter === 'all' || card.dataset.specialty === filter) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Reviews Filter
const reviewsFilterBtns = document.querySelectorAll('.reviews-filter .filter-btn');
const reviewCards = document.querySelectorAll('.review-card-full');

reviewsFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        reviewsFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        // Filter cards
        reviewCards.forEach(card => {
            if (filter === 'all' || card.dataset.service === filter) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Mobile Menu
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

if (burger && nav) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
        burger.classList.toggle('active');
    });
}

// "Записаться" buttons → scroll to CTA form
document.querySelectorAll('.btn').forEach(btn => {
    if (btn.textContent.trim() === 'Записаться' || btn.textContent.trim() === 'Записаться к врачу' || btn.textContent.trim() === 'Записаться на приём' || btn.textContent.trim() === 'Записаться по этой цене') {
        btn.addEventListener('click', () => {
            const cta = document.querySelector('.cta');
            if (cta) {
                cta.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
});

// "Рассчитать стоимость" button → scroll to calculator
document.querySelectorAll('.btn').forEach(btn => {
    if (btn.textContent.trim() === 'Рассчитать стоимость') {
        btn.addEventListener('click', () => {
            const calc = document.querySelector('.calculator');
            if (calc) {
                calc.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header Scroll Effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Form Submission
const ctaForm = document.querySelector('.cta__form');

if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = ctaForm.querySelector('input[type="text"]').value;
        const phone = ctaForm.querySelector('input[type="tel"]').value;
        
        if (name && phone) {
            alert('Спасибо! Мы перезвоним вам в ближайшее время.');
            ctaForm.reset();
        }
    });
}

// Lazy Loading Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Reviews Slider (simple auto-scroll)
const reviewsSlider = document.querySelector('.reviews__slider');
if (reviewsSlider) {
    let scrollAmount = 0;
    const scrollStep = 350;
    
    setInterval(() => {
        scrollAmount += scrollStep;
        if (scrollAmount >= reviewsSlider.scrollWidth - reviewsSlider.clientWidth) {
            scrollAmount = 0;
        }
        reviewsSlider.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }, 5000);
}
