document.addEventListener('DOMContentLoaded', function() {
    const secoes = document.querySelectorAll('.animacao-scroll');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // A seção precisa estar 20% visível para a animação
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aparecer');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    secoes.forEach(secao => {
        observer.observe(secao);
    });
});