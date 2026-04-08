
// Menu burger : afficher/masquer la navigation sur mobile
function toggleMenu() {
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('show');
}

// Fermer automatiquement le menu quand on clique sur un lien (optionnel mais plus agréable)
document.querySelectorAll('#mainNav a').forEach(link => {
    link.addEventListener('click', () => {
        const nav = document.getElementById('mainNav');
        nav.classList.remove('show');
    });
});



// ===== CONFIGURATION WHATSAPP =====
// À MODIFIER AVEC VOTRE NUMÉRO (indicatif pays sans le +)
const WHATSAPP_NUMBER = "237612345678";  // Remplacez par votre numéro

// Message personnalisé selon le service
function getServiceMessage(serviceName) {
    return `Bonjour Unshakable Perfection, je souhaite obtenir plus d'informations sur le service : *${serviceName}*. Pouvez-vous me renseigner ? Merci !`;
}

// Fonction pour ouvrir WhatsApp
function openWhatsApp(serviceName) {
    const message = getServiceMessage(serviceName);
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(url, '_blank');
}

// Ajouter les événements aux boutons de contact
function initContactButtons() {
    const contactButtons = document.querySelectorAll('.btn-contact-service');
    
    contactButtons.forEach(button => {
        button.addEventListener('click', () => {
            const serviceName = button.getAttribute('data-service');
            openWhatsApp(serviceName);
        });
    });
}

// Initialiser quand la page est chargée
document.addEventListener('DOMContentLoaded', () => {
    initContactButtons();
});