
document.addEventListener('DOMContentLoaded', function () {

    // Muestra el año actual en el footer
    var yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Smooth scroll: desplazamiento suave al hacer clic en los enlaces del nav
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Google Analytics 4: eventos personalizados
    function track(name, params) {
        if (typeof gtag === 'function') { gtag('event', name, params || {}); }
    }
    var btn = document.querySelector('.btn-primary');
    if (btn) {
        btn.addEventListener('click', function () { track('click_ver_proyectos'); });
    }
    document.querySelectorAll('.nav-links a').forEach(function (link) {
        link.addEventListener('click', function () {
            track('click_menu', { seccion: this.getAttribute('href') });
        });
    });

    console.log('Lab 16 — Portafolio optimizado cargado.');
});

// Efecto visual: el nav cambia de apariencia al hacer scroll
window.addEventListener('scroll', function () {
    var nav = document.getElementById('navbar');
    if (nav) {
        if (window.scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
});
