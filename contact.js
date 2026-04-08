
// ========== MENU HAMBURGER POUR MOBILE ==========
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('show');
        
        // Animation du bouton hamburger
        const spans = menuToggle.querySelectorAll('span');
        if (mainNav.classList.contains('show')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Fermer le menu en cliquant sur un lien (mobile)
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768 && mainNav.classList.contains('show')) {
            mainNav.classList.remove('show');
            if (menuToggle) {
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    });
});

// Fermer le menu si on clique à l'extérieur (mobile)
document.addEventListener('click', function(event) {
    if (window.innerWidth <= 768) {
        const isClickInsideNav = mainNav && mainNav.contains(event.target);
        const isClickOnToggle = menuToggle && menuToggle.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnToggle && mainNav && mainNav.classList.contains('show')) {
            mainNav.classList.remove('show');
            if (menuToggle) {
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    }
});

// ========== VOTRE SCRIPT ORIGINAL (NON MODIFIÉ) ==========
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

function validateField(field, errorElement, validationFn, errorMessage) {
    const value = field.value.trim();
    if (!validationFn(value)) {
        errorElement.textContent = errorMessage;
        field.classList.add('error');
        return false;
    }
    errorElement.textContent = '';
    field.classList.remove('error');
    return true;
}

const validators = {
    fullname: (value) => value.length >= 2 && /^[a-zA-ZÀ-ÿ\s-]+$/.test(value),
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    sujet: (value) => value.length >= 3,
    message: (value) => value.length >= 10
};

const errorMessages = {
    fullname: 'Veuillez entrer un nom valide (minimum 2 caractères)',
    email: 'Veuillez entrer une adresse email valide',
    sujet: 'Veuillez entrer un sujet (minimum 3 caractères)',
    message: 'Veuillez entrer un message (minimum 10 caractères)'
};

if (form) {
    const fullname = document.getElementById('fullname');
    const email = document.getElementById('email');
    const sujet = document.getElementById('sujet');
    const message = document.getElementById('message');

    const fields = [
        { field: fullname, error: 'error-fullname', type: 'fullname' },
        { field: email, error: 'error-email', type: 'email' },
        { field: sujet, error: 'error-sujet', type: 'sujet' },
        { field: message, error: 'error-message', type: 'message' }
    ];

    fields.forEach(item => {
        if (item.field) {
            item.field.addEventListener('input', () => {
                validateField(
                    item.field,
                    document.getElementById(item.error),
                    validators[item.type],
                    errorMessages[item.type]
                );
            });
        }
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        let isValid = true;
        fields.forEach(item => {
            if (!validateField(
                item.field,
                document.getElementById(item.error),
                validators[item.type],
                errorMessages[item.type]
            )) {
                isValid = false;
            }
        });
        
        if (!isValid) return;
        
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                showNotification('Message envoyé avec succès ! Nous vous répondrons sous 24h.', 'success');
                form.reset();
            } else {
                throw new Error('Erreur lors de l\'envoi');
            }
        } catch (error) {
            showNotification('Erreur lors de l\'envoi. Veuillez réessayer.', 'error');
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        left: 20px;
        max-width: 350px;
        margin: 0 auto;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 2000;
        text-align: center;
        animation: slideIn 0.3s ease;
        font-size: 0.9rem;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Styles pour les animations de notification
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}