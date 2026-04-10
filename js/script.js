// Funcionalidad de filtrado
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remover clase active de todos los botones
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Agregar clase active al botón clickeado
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        cards.forEach(card => {
            if (filterValue === 'todos') {
                card.style.display = 'block';
            } else if (card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Efecto de scroll suave para los enlaces de navegación (los que comienzan con #)

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Obtener el href del enlace
        const href = this.getAttribute('href');
        
        // Verificar si el enlace es interno (comienza con #)
        if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
        // Si no comienza con #, dejará que el enlace funcione normalmente
        // permitiendo la navegación a otras páginas
    });
});