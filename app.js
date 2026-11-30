// =============================================
// app.js — Script principal del portafolio
//
// ⚠️  LAB 16 — PASO 3:
// Este script se carga en el <head> SIN el
// atributo "defer". El navegador detiene el
// renderizado de la página mientras lo descarga
// y lo ejecuta (bloqueo de render).
//
// Solución en el Lab 16:
//   Cambiar en index.html:
//   <script src="app.js">
//   por:
//   <script src="app.js" defer>
// =============================================

// Espera a que el DOM esté completamente cargado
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

    console.log('Lab 16 — Portafolio base cargado. ¡Hora de optimizar!');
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
