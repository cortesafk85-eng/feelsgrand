const translations = {
    es: {
        nav: {
            home: "Inicio",
            products: "Productos",
            ingredients: "Ingredientes",
            buy: "Comprar"
        },
        hero: {
            new: "Nueva Colección",
            title: "Calma. Elevada.",
            subtitle: "La pureza de las sales del Himalaya combinada con botánica orgánica. Una experiencia que trasciende el baño.",
            buy: "Comprar",
            learn: "Más información >"
        },
        features: {
            title1: "Diseñado para el Descanso",
            desc1: "Reducción de cortisol probada científicamente a través de aromaterapia.",
            title2: "Botánica Pura",
            desc2: "Sin aditivos. Solo manzanilla, caléndula y eucalipto real.",
            title3: "Textura Premium",
            desc3: "Cristales de sal seleccionados a mano para una disolución perfecta."
        },
        ingredients: {
            eucalyptus: { name: "Eucalipto", desc: "Apertura respiratoria y claridad mental." },
            calendula: { name: "Caléndula", desc: "Regeneración celular y suavidad extrema." },
            chamomile: { name: "Manzanilla", desc: "Sedante natural para una paz profunda." },
            salt: { name: "Sales Minerales", desc: "Desintoxicación y recarga de magnesio." }
        },
        footer: {
            text: "Diseñado en California. Hecho con amor."
        }
    },
    en: {
        nav: {
            home: "Home",
            products: "Products",
            ingredients: "Ingredients",
            buy: "Buy"
        },
        hero: {
            new: "New Collection",
            title: "Calm. Elevated.",
            subtitle: "The purity of Himalayan salts combined with organic botanicals. An experience that transcends the bath.",
            buy: "Buy",
            learn: "Learn more >"
        },
        features: {
            title1: "Designed for Rest",
            desc1: "Scientifically proven cortisol reduction through aromatherapy.",
            title2: "Pure Botany",
            desc2: "No additives. Just real chamomile, calendula, and eucalyptus.",
            title3: "Premium Texture",
            desc3: "Hand-selected salt crystals for perfect dissolution."
        },
        ingredients: {
            eucalyptus: { name: "Eucalyptus", desc: "Respiratory opening and mental clarity." },
            calendula: { name: "Calendula", desc: "Cell regeneration and extreme softness." },
            chamomile: { name: "Chamomile", desc: "Natural sedative for deep peace." },
            salt: { name: "Mineral Salts", desc: "Detoxification and magnesium recharge." }
        },
        footer: {
            text: "Designed in California. Made with love."
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {

    // Language Switching Logic
    const langBtns = document.querySelectorAll('.lang-btn');

    function updateLanguage(lang) {
        // Update Buttons
        langBtns.forEach(btn => {
            if (btn.dataset.lang === lang) btn.classList.add('active');
            else btn.classList.remove('active');
        });

        const t = translations[lang];

        // Helper to safely update text
        const setText = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.innerText = text;
        };

        // Nav
        setText('nav-home', t.nav.home);
        setText('nav-prod', t.nav.products);
        setText('nav-ing', t.nav.ingredients);
        setText('nav-buy', t.nav.buy);

        // Hero
        setText('hero-new', t.hero.new);
        setText('hero-title', t.hero.title);
        setText('hero-sub', t.hero.subtitle);
        setText('hero-buy', t.hero.buy);
        setText('hero-learn', t.hero.learn);

        // Features
        setText('feat-t1', t.features.title1);
        setText('feat-d1', t.features.desc1);
        setText('feat-t2', t.features.title2);
        setText('feat-d2', t.features.desc2);
        setText('feat-t3', t.features.title3);
        setText('feat-d3', t.features.desc3);

        // Ingredients
        setText('ing-n1', t.ingredients.eucalyptus.name);
        setText('ing-d1', t.ingredients.eucalyptus.desc);
        setText('ing-n2', t.ingredients.calendula.name);
        setText('ing-d2', t.ingredients.calendula.desc);
        setText('ing-n3', t.ingredients.chamomile.name);
        setText('ing-d3', t.ingredients.chamomile.desc);
        setText('ing-n4', t.ingredients.salt.name);
        setText('ing-d4', t.ingredients.salt.desc);

        // Footer
        setText('footer-text', t.footer.text);
    }

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => updateLanguage(btn.dataset.lang));
    });

    // Scroll Observer for Unveiling Elements
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.grid-item, .ingredient-row, .hero p, .hero h1').forEach(el => {
        // Initial state set in CSS usually, but ensuring here if needed
        observer.observe(el);
    });
});
