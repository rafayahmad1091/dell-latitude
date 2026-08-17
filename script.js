(function () {
    'use strict';

    /* ── Image Gallery ─────────────────────────────── */
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumb');
    const prevBtn = document.querySelector('.gallery-prev');
    const nextBtn = document.querySelector('.gallery-next');
    let currentIndex = 0;
    const images = Array.from(thumbnails).map(t => ({
        src: t.dataset.image,
        alt: t.dataset.alt
    }));

    function setActiveImage(index) {
        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;
        currentIndex = index;

        mainImage.classList.add('fade-out');
        setTimeout(() => {
            mainImage.src = images[index].src;
            mainImage.alt = images[index].alt;
            mainImage.classList.remove('fade-out');
        }, 200);

        thumbnails.forEach((t, i) => {
            t.classList.toggle('active', i === index);
        });
    }

    thumbnails.forEach((thumb, i) => {
        thumb.addEventListener('click', () => setActiveImage(i));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => setActiveImage(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setActiveImage(currentIndex + 1));

    /* Keyboard navigation */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') setActiveImage(currentIndex - 1);
        if (e.key === 'ArrowRight') setActiveImage(currentIndex + 1);
    });

    /* Touch swipe support */
    let touchStartX = 0;
    const galleryWrapper = document.querySelector('.main-image-wrapper');
    if (galleryWrapper) {
        galleryWrapper.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        galleryWrapper.addEventListener('touchend', (e) => {
            const diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 50) {
                setActiveImage(diff > 0 ? currentIndex + 1 : currentIndex - 1);
            }
        }, { passive: true });
    }

    /* ── Toast Notifications ───────────────────────── */
    const toastEl = document.getElementById('toast');
    let toastTimeout;

    function showToast(message) {
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 2800);
    }

    /* ── Add to Cart ───────────────────────────────── */
    const cartCountEl = document.querySelector('.cart-count');
    let cartCount = 0;

    document.querySelector('.btn-add-cart').addEventListener('click', function () {
        cartCount++;
        cartCountEl.textContent = cartCount;
        this.style.transform = 'scale(0.95)';
        setTimeout(() => this.style.transform = '', 150);
        showToast('Dell Latitude 7455 added to cart');
    });

    /* ── Buy Now ───────────────────────────────────── */
    document.querySelector('.btn-buy-now').addEventListener('click', function () {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => this.style.transform = '', 150);
        showToast('Proceeding to checkout...');
    });

    /* ── Wishlist ──────────────────────────────────── */
    const wishlistBtn = document.querySelector('.btn-wishlist');
    let wishlisted = false;

    wishlistBtn.addEventListener('click', function () {
        wishlisted = !wishlisted;
        this.classList.toggle('active', wishlisted);
        showToast(wishlisted ? 'Added to wishlist' : 'Removed from wishlist');
    });

    /* ── Smooth scroll for anchor links ────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();
