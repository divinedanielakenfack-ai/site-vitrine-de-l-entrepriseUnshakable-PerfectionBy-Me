

// Menu burger responsive
function toggleMenu() {
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('show');
}

// Fermer le menu après clic sur un lien
document.querySelectorAll('#mainNav a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mainNav').classList.remove('show');
    });
});

// ===== FONCTIONS D'ADAPTATION AU TYPE DE PEAU =====

// Messages personnalisés selon le type de peau
const skinMessages = {
    dry: "💧 Votre peau sèche manque d'hydratation et de nutriments. Privilégiez des soins riches et nourrissants comme nos crèmes à base d'huiles végétales. Évitez les nettoyants agressifs.",
    oily: "✨ Votre peau grasse produit un excès de sébum. Optez pour des soins légers, matifiants et non comédogènes. Nos gels purifiants sont parfaits pour vous !",
    combination: "⚖️ Votre peau mixte a besoin d'équilibre : zones grasses sur la zone T (front, nez, menton) et zones sèches sur les joues. Nos produits à texture modulable s'adaptent à chaque zone.",
    sensitive: "🌸 Votre peau sensible réagit facilement. Choisissez des produits hypoallergéniques, sans parfum ni alcool. Nos formules douces sont testées sous contrôle dermatologique.",
    mature: "🌟 Votre peau mature mérite des soins anti-âge riches en actifs raffermissants. Nos crèmes à base de collagène végétal aident à lutter contre les rides et la perte d'élasticité."
};

// Fonction pour mettre à jour l'affichage selon la peau sélectionnée
function updateSkinType(skinType) {
    // 1. Mettre à jour le message d'accueil
    const messageDiv = document.getElementById('skinMessage');
    messageDiv.className = `skin-message ${skinType}`;
    messageDiv.innerHTML = skinMessages[skinType];
    
    // 2. Mettre à jour les recommandations produits
    const allRecs = ['recDry', 'recOily', 'recCombination', 'recSensitive', 'recMature'];
    allRecs.forEach(recId => {
        const element = document.getElementById(recId);
        if (element) {
            element.classList.remove('active-rec');
        }
    });
    
    let targetId = '';
    switch(skinType) {
        case 'dry': targetId = 'recDry'; break;
        case 'oily': targetId = 'recOily'; break;
        case 'combination': targetId = 'recCombination'; break;
        case 'sensitive': targetId = 'recSensitive'; break;
        case 'mature': targetId = 'recMature'; break;
        default: targetId = 'recCombination';
    }
    
    const targetRec = document.getElementById(targetId);
    if (targetRec) {
        targetRec.classList.add('active-rec');
    }
    
    // 3. Sauvegarder le choix dans localStorage
    localStorage.setItem('userSkinType', skinType);
    
    // 4. Mettre à jour l'apparence des boutons
    document.querySelectorAll('.skin-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-skin') === skinType) {
            btn.classList.add('active');
        }
    });
}

// Événements des boutons
document.querySelectorAll('.skin-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const skinType = btn.getAttribute('data-skin');
        updateSkinType(skinType);
    });
});

// Charger la préférence sauvegardée (si existante)
const savedSkin = localStorage.getItem('userSkinType');
if (savedSkin && skinMessages[savedSkin]) {
    updateSkinType(savedSkin);
} else {
    // Afficher la recommandation par défaut (peau mixte)
    const defaultRec = document.getElementById('recCombination');
    if (defaultRec) defaultRec.classList.add('active-rec')};