// Handle mobile navigation toggle
(function () {
    const headerEl = document.querySelector('header');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelectorAll('nav a');

    if (navToggle && headerEl) {
        navToggle.addEventListener('click', function () {
            headerEl.classList.toggle('nav-open');
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (headerEl && headerEl.classList.contains('nav-open')) {
                headerEl.classList.remove('nav-open');
            }
        });
    });
})();

