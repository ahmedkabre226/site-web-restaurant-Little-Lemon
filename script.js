// Smooth scroll pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Mettre à jour la navigation active
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Mise à jour de la navigation active au scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if(scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Little Lemon website loaded successfully!');
    
    // Ajouter un effet de chargement léger
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Gestionnaire d'événement pour les cartes du menu
    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('.card-title').textContent;
            const price = this.querySelector('.card-price').textContent;
            console.log(`Plat sélectionné: ${title} - ${price}`);
            
            // Effet visuel temporaire
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // Gestionnaire pour le bouton de réservation
    const reservationBtn = document.querySelector('a[href="#contact"].btn-secondary');
    if(reservationBtn) {
        reservationBtn.addEventListener('click', function(e) {
            // Logique pour ouvrir un formulaire de réservation
            // (peut être étendu plus tard)
            console.log('Réservation demandée');
        });
    }
});

// Fonction pour formater les prix (si nécessaire)
function formatPrice(price) {
    return price.replace('$', '') + ' USD';
}

// Export des fonctions pour une utilisation future
// (si le projet évolue en module)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatPrice };
}