// ========== ÉLÉMENTS DU DOM ==========
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const mySidenav = document.getElementById("mySidenav");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// ========== OUVRIR LE MENU ==========
openBtn.addEventListener("click", function(e) {
    e.preventDefault();
    mySidenav.classList.add("active");
    document.body.style.overflow = "hidden";
});

// ========== FERMER LE MENU ==========
closeBtn.addEventListener("click", function(e) {
    e.preventDefault();
    mySidenav.classList.remove("active");
    document.body.style.overflow = "auto";
});

// ========== FERMER LE MENU AU CLIC SUR UN LIEN ==========
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mySidenav.classList.remove("active");
        document.body.style.overflow = "auto";
    });
});

// ========== FERMER LE MENU AVEC ÉCHAP ==========
window.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && mySidenav.classList.contains("active")) {
        mySidenav.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});

// ========== FERMER LE MENU EN CLIQUANT EN DEHORS ==========
mySidenav.addEventListener("click", function(e) {
    if (e.target === mySidenav) {
        mySidenav.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});

// ========== TOGGLE THÈME (WINTER IS COMING) ==========
themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("winter-is-coming");
    
    if(document.body.classList.contains("winter-is-coming")) {
        themeIcon.className = "fas fa-snowflake";
    } else {
        themeIcon.className = "fas fa-sun";
    }
});

// ========== SMOOTH SCROLL POUR LES ANCRES ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Ne pas empêcher le comportement par défaut pour le bouton de fermeture
        if (href === '#' && this.id === 'closeBtn') {
            return;
        }
        
        if (href !== '#' && href !== '#openBtn') {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========== ANIMATION AU SCROLL ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les sections pour les animations
document.querySelectorAll('.skill-item, .experience-card, .project-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

console.log("⚔️ Portfolio de Loïs Clerc - Code is Coming ⚔️");
