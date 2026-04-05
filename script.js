/* ============================================
   Helena BELEZA - JavaScript
   Interactions, Animations & Navigation
   ============================================ */

// ===== INITIALIZE AOS =====
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        once: true,
        offset: 80,
        duration: 600,
        easing: 'ease-out-cubic'
    });

    showFeedback(feedbackAtual);
    createFeedbackDots();
    setupNavHighlight();
    setupSmoothScroll();
});

// ===== HEADER SCROLL EFFECT =====
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== MOBILE NAVIGATION =====
const mobileToggle = document.getElementById('mobile-toggle');
const mobileNav = document.getElementById('mobile-nav');
const mobileOverlay = document.getElementById('mobile-nav-overlay');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMobileNav() {
    mobileToggle.classList.toggle('active');
    mobileNav.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
}

mobileToggle.addEventListener('click', toggleMobileNav);
mobileOverlay.addEventListener('click', toggleMobileNav);

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mobileNav.classList.contains('active')) {
            toggleMobileNav();
        }
    });
});

// ===== SMOOTH SCROLL =====
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ACTIVE NAV HIGHLIGHT =====
function setupNavHighlight() {
    const sections = document.querySelectorAll('section[id], .hero[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < bottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
}

// ===== FEEDBACK SLIDER =====
const feedbacks = [
    {
        text: "Melhor salão da região! A Helena é uma profissional incrível, meu cabelo nunca ficou tão bonito. O atendimento é excelente e o ambiente muito aconchegante.",
        author: 'Ana Carolina',
        location: 'Fortaleza - CE'
    },
    {
        text: "Fui fazer mechas e amei o resultado! Profissionais atenciosas e super cuidadosas. Vou voltar com certeza. Recomendo demais para todas as minhas amigas!",
        author: 'Maria da Silva',
        location: 'Fortaleza - CE'
    },
    {
        text: "O tratamento capilar transformou meu cabelo! Estava muito danificado e agora está sedoso e brilhante. O ambiente é lindo e relaxante, me senti uma rainha.",
        author: 'Juliana Santos',
        location: 'Fortaleza - CE'
    },
    {
        text: "Manicure perfeita! As unhas ficaram impecáveis e duradouras. O salão é maravilhoso, muito bem decorado. Atendimento super gentil, já sou cliente fiel.",
        author: 'Camila Oliveira',
        location: 'Fortaleza - CE'
    }
];

let feedbackAtual = 0;
let feedbackInterval;

function showFeedback(index) {
    const feedbackTexto = document.querySelector('.feedback-texto');
    const autorNome = document.querySelector('.autor-nome');
    const autorLocal = document.querySelector('.autor-local');
    const card = document.getElementById('feedback-card');

    // Animate out
    card.style.opacity = '0';
    card.style.transform = 'translateY(10px)';

    setTimeout(() => {
        feedbackTexto.textContent = feedbacks[index].text;
        autorNome.textContent = feedbacks[index].author;
        autorLocal.textContent = feedbacks[index].location;

        // Animate in
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';

        updateDots(index);
    }, 250);
}

function showPrevFeedback() {
    feedbackAtual = (feedbackAtual - 1 + feedbacks.length) % feedbacks.length;
    showFeedback(feedbackAtual);
    resetAutoSlide();
}

function showNextFeedback() {
    feedbackAtual = (feedbackAtual + 1) % feedbacks.length;
    showFeedback(feedbackAtual);
    resetAutoSlide();
}

// ===== FEEDBACK DOTS =====
function createFeedbackDots() {
    const dotsContainer = document.getElementById('feedback-dots');
    if (!dotsContainer) return;

    feedbacks.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `feedback-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            feedbackAtual = i;
            showFeedback(i);
            resetAutoSlide();
        });
        dotsContainer.appendChild(dot);
    });
}

function updateDots(index) {
    const dots = document.querySelectorAll('.feedback-dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Auto-slide feedbacks
function startAutoSlide() {
    feedbackInterval = setInterval(() => {
        feedbackAtual = (feedbackAtual + 1) % feedbacks.length;
        showFeedback(feedbackAtual);
    }, 6000);
}

function resetAutoSlide() {
    clearInterval(feedbackInterval);
    startAutoSlide();
}

startAutoSlide();

// ===== COUNTER ANIMATION (Hero Stats) =====
function animateCounters() {
    const stats = document.querySelectorAll('.stat strong');
    
    stats.forEach(stat => {
        const text = stat.textContent;
        const match = text.match(/(\d+)/);
        if (!match) return;

        const target = parseInt(match[0]);
        const suffix = text.replace(match[0], '');
        let current = 0;
        const increment = Math.ceil(target / 50);
        const duration = 1500;
        const stepTime = duration / (target / increment);

        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(counter);
            }
            stat.textContent = current + suffix;
        }, stepTime);
    });
}

// Observe hero stats and animate when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===== INSTAGRAM ITEMS CLICK =====
document.querySelectorAll('.insta-item').forEach(item => {
    item.addEventListener('click', () => {
        window.open('https://www.instagram.com/Helenacabelo_e_corpo/', '_blank');
    });
});

// ===== FEEDBACK CARD TRANSITION STYLE =====
const feedbackCard = document.getElementById('feedback-card');
if (feedbackCard) {
    feedbackCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
}