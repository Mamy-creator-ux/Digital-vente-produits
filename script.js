'use strict';

// Menu mobile toggle avec gestion d'accessibilité
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    nav.classList.toggle('open');
    const isOpen = nav.classList.contains('open');
    this.setAttribute('aria-expanded', isOpen);
    this.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Fermer le menu en cliquant à l'extérieur
document.addEventListener('click', function(e) {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('open');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.setAttribute('aria-expanded', 'false');
    }
});

// Gestion du modal
const modal = document.getElementById('buyModal');
const modalProductName = document.getElementById('modalProductName');
const closeModalBtn = document.querySelector('.close-modal');
const modalCloseBtn = document.getElementById('modalCloseBtn');

// Ouvrir modal avec animation
function openModal(productName) {
    modalProductName.textContent = productName;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Focus sur le modal pour accessibilité
    setTimeout(() => {
        modal.querySelector('.modal-content').focus();
    }, 100);
}

// Fermer modal avec animation
function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = 'auto';
    // Restaurer le focus
    document.activeElement?.blur();
}

// Événements d'achat avec délégation
document.querySelector('.products').addEventListener('click', function(e) {
    const buyBtn = e.target.closest('.btn-buy');
    if (buyBtn) {
        e.preventDefault();
        e.stopPropagation();
        const productName = buyBtn.getAttribute('data-product');
        if (productName) {
            openModal(productName);
        }
    }
});

// Fermeture du modal
closeModalBtn.addEventListener('click', closeModal);
modalCloseBtn.addEventListener('click', closeModal);

// Fermer en cliquant à l'extérieur
modal.addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Fermer avec Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
    }
});

// Smooth scroll amélioré avec gestion du menu mobile
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Fermer le menu mobile
            if (nav.classList.contains('open')) {
                nav.classList.remove('open');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// Intersection Observer pour animations au scroll (amélioré)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            // Optionnel : arrêter d'observer une fois visible
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observer les cartes produits et contact
document.querySelectorAll('.product-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// Gestion du redimensionnement pour les menus
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth > 768 && nav.classList.contains('open')) {
            nav.classList.remove('open');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }, 250);
});

// Prévenir le scroll du body quand le modal est ouvert
document.addEventListener('touchmove', function(e) {
    if (modal.classList.contains('open') && e.target.closest('.modal-content') === null) {
        e.preventDefault();
    }
}, { passive: false });

// Gestion des liens de contact dans le modal pour mobile
document.querySelectorAll('.modal-btn, .contact-card').forEach(link => {
    link.addEventListener('click', function(e) {
        // Si c'est un lien WhatsApp ou téléphone, laisser faire
        // Fermer le modal après un court délai pour permettre la navigation
        if (modal.classList.contains('open')) {
            setTimeout(closeModal, 300);
        }
    });
});