// Configuración global
ScrollReveal({
    distance: '50px',
    duration: 1000,
    easing: 'ease-in-out',
    delay: 200,
    reset: true // permite que vuelva a animarse al subir el scroll
});

// Hero
ScrollReveal().reveal('.hero-content', { origin: 'left' });

// Sobre mí
ScrollReveal().reveal('.photo div', { origin: 'left', delay: 300 });
ScrollReveal().reveal('.text-top', { origin: 'bottom', delay: 400 });
ScrollReveal().reveal('.container-text .glass-box', { origin: 'bottom', interval: 200 });

// Proyectos
ScrollReveal().reveal('.project-card', { origin: 'bottom', interval: 200 });

// Footer
ScrollReveal().reveal('.footer', { origin: 'bottom', delay: 400 });