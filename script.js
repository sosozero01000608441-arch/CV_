document.addEventListener('DOMContentLoaded', () => {

    // --- Language Switcher Logic ---
    const html = document.documentElement;
    const langToggle = document.getElementById('langToggle');

    // Retrieve saved language or default to Arabic
    const currentLang = localStorage.getItem('cv-lang') || 'ar';
    setLanguage(currentLang);

    langToggle.addEventListener('click', () => {
        const newLang = html.getAttribute('lang') === 'ar' ? 'en' : 'ar';
        setLanguage(newLang);
    });

    function setLanguage(lang) {
        if (lang === 'en') {
            html.setAttribute('lang', 'en');
            html.setAttribute('dir', 'ltr');
            html.classList.remove('lang-ar');
            html.classList.add('lang-en');
            localStorage.setItem('cv-lang', 'en');
        } else {
            html.setAttribute('lang', 'ar');
            html.setAttribute('dir', 'rtl');
            html.classList.remove('lang-en');
            html.classList.add('lang-ar');
            localStorage.setItem('cv-lang', 'ar');
        }
    }

    // --- Print / PDF Functionality ---
    const printBtn = document.getElementById('printBtn');
    const downloadBtn = document.getElementById('downloadBtn');

    [printBtn, downloadBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                window.print();
            });
        }
    });

    // --- Smooth Scrolling for Anchors ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Scroll Reveal Animations (Subtle) ---
    const revealElements = document.querySelectorAll('.card, .section-title, .hero-content');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        revealObserver.observe(el);
    });
});
