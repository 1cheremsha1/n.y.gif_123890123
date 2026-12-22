document.addEventListener('DOMContentLoaded', () => {
    const TOTAL_GALLERY_PHOTOS = 51;

    // 1. Выпадающее меню справа вверху
    const menuToggle = document.getElementById('menu-toggle');
    const dropdown1 = document.getElementById('dropdown-1');
    const pagesSubmenuBtn = document.getElementById('pages-submenu-btn');
    const dropdown2 = document.getElementById('dropdown-2');

    if (menuToggle && dropdown1) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown1.classList.toggle('open');
            if (!dropdown1.classList.contains('open') && dropdown2) {
                dropdown2.classList.remove('open');
            }
        });
    }

    if (pagesSubmenuBtn && dropdown2) {
        pagesSubmenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown2.classList.toggle('open');
        });
    }

    document.addEventListener('click', () => {
        if (dropdown1) dropdown1.classList.remove('open');
        if (dropdown2) dropdown2.classList.remove('open');
    });

    // 2. Переключение страниц открытки
    const pages = document.querySelectorAll('.postcard-page');
    const navButtons = document.querySelectorAll('[data-target]');

    function showPage(targetId) {
        pages.forEach(page => page.classList.remove('active'));
        const targetPage = document.getElementById(targetId);
        if (targetPage) {
            targetPage.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (dropdown1) dropdown1.classList.remove('open');
        if (dropdown2) dropdown2.classList.remove('open');
    }

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            showPage(target);
        });
    });

    // 3. Открытие текста по нажатию на сердечко
    const heartTriggers = document.querySelectorAll('.heart-trigger');
    const modals = document.querySelectorAll('.letter-modal');
    const closeLetters = document.querySelectorAll('.close-letter');

    heartTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) modal.classList.add('open');
        });
    });

    closeLetters.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.letter-modal');
            if (modal) modal.classList.remove('open');
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('open');
        });
    });

    // 4. Заполнение Галереи
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.getElementById('close-lightbox');

    if (galleryGrid) {
        for (let i = 1; i <= TOTAL_GALLERY_PHOTOS; i++) {
            const thumb = document.createElement('div');
            thumb.className = 'gallery-thumb';

            const img = document.createElement('img');
            img.src = `asset/${i}.jpg`;
            img.alt = `Фото ${i}`;
            img.loading = 'lazy';

            thumb.appendChild(img);
            thumb.addEventListener('click', () => {
                if (lightbox && lightboxImg) {
                    lightboxImg.src = `asset/${i}.jpg`;
                    lightbox.classList.add('active');
                }
            });

            galleryGrid.appendChild(thumb);
        }
    }

    if (closeLightbox && lightbox) {
        closeLightbox.addEventListener('click', () => lightbox.classList.remove('active'));
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.classList.remove('active');
        });
    }

    // 5. Снегопад на фоне
    const snowContainer = document.getElementById('snow');
    if (snowContainer) {
        for (let i = 0; i < 18; i++) {
            const flake = document.createElement('div');
            flake.className = 'snowflake';
            flake.textContent = '❄';
            flake.style.left = `${Math.random() * 100}vw`;
            flake.style.fontSize = `${Math.random() * 10 + 10}px`;
            flake.style.opacity = Math.random() * 0.5 + 0.2;
            flake.style.animationDuration = `${Math.random() * 6 + 6}s`;
            flake.style.animationDelay = `${Math.random() * 5}s`;
            snowContainer.appendChild(flake);
        }
    }
});
