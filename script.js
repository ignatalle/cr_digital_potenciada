const defaultDB = {
    // Nombre de la marca (texto)
    brand: "CR Digital",

    // NUEVO: URL del logo (imagen PNG / JPG / SVG en internet)
    // Si lo dejás vacío, se verá el circulito con "CR"
    logoUrl: "./img/Logo.png",

    // Barra de anuncio superior
    announcement: {
        text: "🎉 Consulta Gratis",
        linkText: "Agenda ahora",
        visible: true
    },

    // Botón de presupuesto del header
    headerButton: {
        text: "Presupuesto Gratis",
        link: ""
    },

    // NUEVO: Herramientas con las que trabajamos
    tools: [
        { 
            name: "Google", 
            iconUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png" 
        },
        { 
            name: "Meta", 
            iconUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Meta_Platforms_Inc._logo_icon.svg/500px-Meta_Platforms_Inc._logo_icon.svg.png" 
        },
        { 
            name: "WordPress", 
            iconUrl: "https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg" 
        },
        { 
            name: "Shopify", 
            iconUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg" 
        },
        { 
            name: "ChatGPT", 
            iconUrl: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" 
        },
        { 
            name: "Zapier", 
            iconUrl: "https://cdn.worldvectorlogo.com/logos/zapier-icon.svg" 
        },
        { 
            name: "Mailchimp", 
            iconUrl: "https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg" 
        },
        { 
            name: "HubSpot", 
            iconUrl: "https://cdn.worldvectorlogo.com/logos/hubspot-1.svg" 
        }
    ],

    // Sección "Por qué elegirnos"
    whyUs: [
        { icon: "trending-up", title: "Resultados medibles", description: "No solo creamos campañas, generamos ROI comprobable con métricas claras y reportes detallados." },
        { icon: "cpu", title: "Tecnología de punta", description: "Implementamos las últimas herramientas de IA y automatización para optimizar tus procesos." },
        { icon: "sparkles", title: "Diseño premium", description: "Creamos experiencias visuales atractivas y profesionales que reflejan la esencia de tu marca." },
        { icon: "zap", title: "Entrega rápida", description: "Trabajamos con metodologías ágiles para garantizar proyectos de calidad en tiempo récord." }
    ],

    // Sección Blog
    blog: {
        visible: true
    },

    // Garantía de satisfacción
    guarantee: {
        title: "Garantía de satisfacción",
        description: "Si no estás satisfecho con nuestros servicios durante los primeros 15 días, te devolvemos tu dinero.",
        visible: true
    },

    // Testimonios - Promedio
    testimonialsRating: {
        value: "4.9/5",
        googleLink: ""
    },

    hero: {
        // Banner superior (arriba del título)
        topBannerType: "none", // "none", "image", "video"
        topBannerUrl: "", // URL del video o imagen
        topBannerStyle: {
            width: "100%",
            height: "300px",
            objectFit: "cover",
            objectPosition: "center"
        },
        title: "Impulsamos tu negocio en el mundo",
        subtitle: "soluciones digitales",
        title2: "que generan resultados reales",
        description: "Diseño web, automatización con IA, marketing digital y más. Todo en un solo lugar.",
        cta1: "Quiero mi presupuesto gratuito",
        cta2: "Ver casos de éxito",
        rightContentType: "hub", // "video", "image", "hub"
        rightMediaUrl: "", // URL del video o imagen
        rightMediaStyle: {
            width: "100%", // Ancho (ej: "100%", "500px", "80%")
            height: "auto", // Alto (ej: "auto", "400px", "100%")
            objectFit: "cover", // cover, contain, fill, none, scale-down
            objectPosition: "center" // center, top, bottom, left, right, o valores como "center top", "20% 30%"
        },
        // Configuración del Hub Interactivo
        hubConfig: {
            centerIcon: "fa-layer-group",
            centerText: "CR\ Digital",
            items: [
                { icon: "fa-magnifying-glass-chart", label: "SEO", title: "SEO & Visibilidad", description: "Dominamos los algoritmos de búsqueda para posicionar tu marca donde tus clientes realmente miran." },
                { icon: "fa-hashtag", label: "Social Media", title: "Social Media Mastery", description: "Estrategias de engagement que convierten seguidores en defensores de marca leales." },
                { icon: "fa-pen-fancy", label: "Content", title: "Marketing de Contenidos", description: "Storytelling de alto impacto que educa, entretiene y vende sin ser intrusivo." },
                { icon: "fa-paper-plane", label: "Email Mkt", title: "Email Automation", description: "Secuencias automatizadas inteligentes que nutren leads mientras duermes." },
                { icon: "fa-chart-pie", label: "Analytics", title: "Data & Insights", description: "Transformamos datos crudos en decisiones estratégicas rentables." },
                { icon: "fa-bullhorn", label: "Ads", title: "Paid Media", description: "Campañas de alto ROI en Meta, Google y TikTok con segmentación láser." },
                { icon: "fa-wand-magic-sparkles", label: "Branding", title: "Identidad Visual", description: "Creamos universos visuales que hacen que tu marca sea inolvidable." },
                { icon: "fa-code", label: "Web Dev", title: "Desarrollo Web", description: "Experiencias digitales rápidas, seguras y diseñadas para convertir visitas en clientes." }
            ],
            defaultTitle: "Selecciona una Estrategia",
            defaultDescription: "Explora cada nodo del sistema para descubrir cómo potenciamos tu marca."
        },
        stats: [
            { value: "+50", label: "Clientes Satisfechos" },
            { value: "+150%", label: "ROI Promedio" }
        ]
    },
    // Estadísticas de los contadores
    stats: ["50", "30", "98", "24"],

    // Imágenes del portafolio (podés poner URLs de tus propios trabajos)
    portfolioImages: [
        "https://picsum.photos/id/10/800/600", // FitLife
        "https://picsum.photos/id/20/800/600", // TechPro
        "https://picsum.photos/id/30/800/600", // Café
        "https://picsum.photos/id/40/800/600", // LegalFirm
        "https://picsum.photos/id/50/800/600", // EcoStore
        "https://picsum.photos/id/60/800/600"  // ConsultBiz
    ],

    // Estos servicios / testimonios / planes hoy solo se ven en el Modo Jefe
    // (la sección pública de servicios sigue fija en el HTML)
    services: [
        { title: "Diseño Web Profesional", description: "Landing pages de alta conversión, sitios corporativos y e-commerce completos." },
        { title: "Automatización con IA", description: "Chatbots inteligentes, automatización de WhatsApp y flujos de trabajo." },
        { title: "Gestión de Redes Sociales", description: "Estrategia de contenido, diseño de posts y community management." },
        { title: "Publicidad Digital", description: "Campañas en Meta Ads, Google Ads y remarketing inteligente." },
        { title: "Branding e Identidad Visual", description: "Diseño de logotipo profesional y manual de marca completo." },
        { title: "Producción Audiovisual", description: "Edición de videos profesionales, reels y contenido viral." }
    ],
    testimonials: [
        { name: "Carlos Mendoza", company: "Bodega Los Viñedos", text: "La rapidez con la que desarrollaron nuestro sitio web fue impresionante. En menos de 2 semanas teníamos nuestra tienda online funcionando. El diseño quedó espectacular y refleja perfectamente la esencia de nuestra bodega familiar.", imageUrl: "https://ui-avatars.com/api/?name=Carlos+Mendoza&background=8B4513&color=fff&size=200&bold=true" },
        { name: "Ana Martínez", company: "Boutique Elegancia", text: "Necesitábamos renovar nuestra presencia digital urgentemente. CR Digital no solo fue súper rápido, sino que el diseño que crearon para nuestra tienda de ropa es simplemente hermoso. Las ventas online se triplicaron desde el primer mes.", imageUrl: "https://ui-avatars.com/api/?name=Ana+Martinez&background=E91E63&color=fff&size=200&bold=true" },
        { name: "Dr. Fernando Ruiz", company: "Clínica Dental Ruiz", text: "Como profesional de la salud, valoraba mucho la rapidez y el diseño profesional. CR Digital entregó nuestro sitio web en tiempo récord y con un diseño tan elegante que nuestros pacientes quedaron impresionados. La experiencia de usuario es impecable.", imageUrl: "https://ui-avatars.com/api/?name=Fernando+Ruiz&background=00BCD4&color=fff&size=200&bold=true" }
    ],
    plans: [
        { 
            name: "EMPRENDEDOR",  
            price: "Consultar", 
            subtitle: "Ideal para freelancers y pequeños negocios",
            features: [
                "Landing page profesional",
                "Optimización SEO básica",
                "Formulario de contacto",
                "Responsive design",
                "1 mes de soporte"
            ],
            extras: "Extras opcionales: Logo, redes sociales",
            buttonText: "Comenzar ahora",
            isPopular: false,
            buttonColor: "gray"
        },
        { 
            name: "PROFESIONAL",  
            price: "Consultar", 
            subtitle: "Ideal para PYMES en crecimiento",
            features: [
                "Sitio web completo (hasta 6 páginas)",
                "SEO avanzado",
                "Blog integrado",
                "Chatbot con IA",
                "3 meses de soporte",
                "Capacitación básica"
            ],
            extras: "Extras opcionales: E-commerce, publicidad",
            buttonText: "Solicitar propuesta",
            isPopular: true,
            buttonColor: "blue"
        },
        { 
            name: "ENTERPRISE",   
            price: "Consultar", 
            subtitle: "Ideal para empresas establecidas",
            features: [
                "Sitio web a medida (ilimitado)",
                "E-commerce avanzado",
                "Automatización completa",
                "Gestión de redes (3 meses)",
                "Campañas publicitarias",
                "Dashboard de métricas",
                "Soporte prioritario 24/7",
                "Account manager dedicado"
            ],
            extras: "",
            buttonText: "Agendar reunión estratégica",
            isPopular: false,
            buttonColor: "blue"
        }
    ],
    
    // Portfolio de proyectos (versión editable desde admin)
    portfolio: [
        { 
            imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop", 
            title: "Plataforma E-commerce", 
            description: "Tienda online completa con sistema de pagos integrado", 
            category: "Desarrollo Web" 
        },
        { 
            imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop", 
            title: "App Móvil Fintech", 
            description: "Aplicación de gestión financiera con IA integrada", 
            category: "App Development" 
        },
        { 
            imageUrl: "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=800&h=600&fit=crop", 
            title: "E-commerce Fashion", 
            description: "Tienda online premium con experiencia de usuario inmersiva", 
            category: "E-commerce" 
        },
        { 
            imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop", 
            title: "Marketing Automation", 
            description: "Sistema de automatización de email marketing y CRM", 
            category: "Automatización" 
        },
        { 
            imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop", 
            title: "Corporate Branding", 
            description: "Rediseño completo de identidad visual corporativa", 
            category: "Branding" 
        },
        { 
            imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop", 
            title: "Social Media Strategy", 
            description: "Campaña integral de redes sociales con contenido viral", 
            category: "Social Media" 
        }
    ],
    
    team: [
        { name: "Ignacio Jesús Casado", role: "Director & Fundador", imageUrl: "./img/ignacio.jpg", linkedin: "", twitter: "" },
        { name: "Sofía L.", role: "Head of Design", imageUrl: "https://ui-avatars.com/api/?name=Sofia+L&background=00D9FF&color=fff&size=200&bold=true", linkedin: "", twitter: "" },
        { name: "Marc T.", role: "Especialista en IA & Automation", imageUrl: "https://ui-avatars.com/api/?name=Marc+T&background=9333EA&color=fff&size=200&bold=true", linkedin: "", twitter: "" },
        { name: "Julián R.", role: "Media Buyer (Ads Expert)", imageUrl: "https://ui-avatars.com/api/?name=Julian+R&background=F59E0B&color=fff&size=200&bold=true", linkedin: "", twitter: "" }
    ],
    contact: {
        whatsapp: "+54 9 3804 56-1541",
        whatsappLink: "https://wa.me/5493804561541",
        calendlyLink: "https://calendly.com/disewebtalle",
        email: "disewebtalle@gmail.com",
        address: "Ciudad, País",
        googleMapsLink: "",
        formLink: ""
    },
    steps: [
        { number: "1", title: "Consulta inicial", description: "Entendemos tu negocio, objetivos y desafíos para crear una estrategia personalizada." },
        { number: "2", title: "Estrategia personalizada", description: "Diseñamos un plan detallado con objetivos claros, KPIs y cronograma de implementación." },
        { number: "3", title: "Ejecución", description: "Implementamos las soluciones con el mejor equipo y tecnología para garantizar calidad." }
    ]
};

// Cargar DB guardada o usar la default
let db = JSON.parse(localStorage.getItem('cr_digital_db')) || JSON.parse(JSON.stringify(defaultDB));
// Si la DB guardada es vieja y no tiene campos nuevos, los inicializamos
if (typeof db.logoUrl === 'undefined') {
    db.logoUrl = "";
}
if (!db.announcement) {
    db.announcement = defaultDB.announcement;
}
if (!db.headerButton) {
    db.headerButton = defaultDB.headerButton;
}
if (db.headerButton && !db.headerButton.hasOwnProperty('link')) {
    db.headerButton.link = "";
}
if (!db.tools) {
    db.tools = defaultDB.tools;
}
if (!db.whyUs) {
    db.whyUs = defaultDB.whyUs;
}
if (!db.blog) {
    db.blog = defaultDB.blog;
}
if (!db.portfolio) {
    db.portfolio = defaultDB.portfolio;
}
if (!db.guarantee) {
    db.guarantee = defaultDB.guarantee;
}
if (!db.testimonialsRating) {
    db.testimonialsRating = defaultDB.testimonialsRating;
}
if (!db.team) {
    db.team = defaultDB.team;
}
if (!db.steps) {
    db.steps = defaultDB.steps;
}
if (!db.contact) {
    db.contact = defaultDB.contact;
}
if (!db.contact.whatsappLink) {
    db.contact.whatsappLink = "";
}
if (!db.contact.googleMapsLink) {
    db.contact.googleMapsLink = "";
}
if (!db.contact.formLink) {
    db.contact.formLink = "";
}
if (!db.contact.calendlyLink) {
    db.contact.calendlyLink = "";
}
// Migrar testimonios antiguos para incluir imageUrl
if (db.testimonials && db.testimonials.length > 0) {
    db.testimonials = db.testimonials.map(t => {
        if (!t.imageUrl) {
            return { ...t, imageUrl: "" };
        }
        return t;
    });
}
// Migrar hero para incluir rightContentType y rightMediaUrl
if (!db.hero.rightContentType) {
    db.hero.rightContentType = "hub";
}
if (!db.hero.rightMediaUrl) {
    db.hero.rightMediaUrl = "";
}
// Migrar hero para incluir stats
if (!db.hero.stats) {
    db.hero.stats = [
        { value: "+50", label: "Clientes Satisfechos" },
        { value: "+150%", label: "ROI Promedio" }
    ];
}
// Migrar hero para incluir rightMediaStyle
if (!db.hero.rightMediaStyle) {
    db.hero.rightMediaStyle = {
        width: "100%",
        height: "auto",
        objectFit: "cover",
        objectPosition: "center"
    };
}
// Migrar hero para incluir topBanner (banner superior)
if (!db.hero.topBannerType) {
    db.hero.topBannerType = "none";
}
if (!db.hero.topBannerUrl) {
    db.hero.topBannerUrl = "";
}
if (!db.hero.topBannerStyle) {
    db.hero.topBannerStyle = {
        width: "100%",
        height: "300px",
        objectFit: "cover",
        objectPosition: "center"
    };
}
// Migrar hero para incluir hubConfig
if (!db.hero.hubConfig) {
    db.hero.hubConfig = defaultDB.hero.hubConfig;
}

// Guardar DB en localStorage
function saveDB() {
    localStorage.setItem('cr_digital_db', JSON.stringify(db));
}


// ============================================
// 2) FUNCIONES DE LA WEB (FRONT NORMAL)
// ============================================

// ---- Contadores ----
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const speed = 200;

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;

        function update() {
            if (count < target) {
                const increment = target / speed;
                count = Math.ceil(count + increment);
                counter.innerText = count;
                requestAnimationFrame(update);
            } else {
                counter.innerText = target;
            }
        }

        counter.innerText = "0";
        update();
    });
}

function setupCountersObserver() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.disconnect();
            }
        });
    });

    counters.forEach(counter => observer.observe(counter));
}


// ---- Pinta todos los textos desde la DB ----
function renderContent() {
    // Announcement Bar
    const announcementBar = document.getElementById('announcementBar');
    if (announcementBar && db.announcement) {
        const announcementText = announcementBar.querySelector('p');
        if (announcementText) {
            const escapedText = (db.announcement.text || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const escapedLinkText = (db.announcement.linkText || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            announcementText.innerHTML = `${escapedText} - <a href="#contacto" class="underline font-bold">${escapedLinkText}</a>`;
        }
        announcementBar.style.display = db.announcement.visible !== false ? 'block' : 'none';
    }
    
    // Botón Header
    const headerButton = document.querySelector('.header-cta-button');
    if (headerButton && db.headerButton) {
        headerButton.textContent = db.headerButton.text;
        if (db.headerButton.link && db.headerButton.link.trim() !== '') {
            headerButton.href = db.headerButton.link;
            headerButton.target = "_blank";
        } else {
            headerButton.href = "#contacto";
            headerButton.target = "";
        }
    }
    
    // Marca (header y footer)
    const navBrand    = document.getElementById('nav-brand');
    const footerBrand = document.getElementById('footer-brand');
    if (navBrand)    navBrand.textContent    = db.brand;
    if (footerBrand) footerBrand.textContent = db.brand;

    // ===== LOGO EN HEADER Y FOOTER =====
    const navLogoImg         = document.getElementById('nav-logo-img');
    const navLogoFallback    = document.getElementById('nav-logo-fallback');
    const footerLogoImg      = document.getElementById('footer-logo-img');
    const footerLogoFallback = document.getElementById('footer-logo-fallback');

    // Hay logo si el campo no está vacío
    const hasLogo = db.logoUrl && db.logoUrl.trim() !== "";

    // Header
    if (navLogoImg && navLogoFallback) {
        if (hasLogo) {
            navLogoImg.src = db.logoUrl;
            navLogoImg.classList.remove('hidden');
            navLogoFallback.classList.add('hidden');
        } else {
            navLogoImg.classList.add('hidden');
            navLogoFallback.classList.remove('hidden');
        }
    }

    // Footer
    if (footerLogoImg && footerLogoFallback) {
        if (hasLogo) {
            footerLogoImg.src = db.logoUrl;
            footerLogoImg.classList.remove('hidden');
            footerLogoFallback.classList.add('hidden');
        } else {
            footerLogoImg.classList.add('hidden');
            footerLogoFallback.classList.remove('hidden');
        }
    }
    // ===== FIN LOGO =====

    // Hero principal
    const heroTitle       = document.getElementById('hero-title');
    const heroSubtitle    = document.getElementById('hero-subtitle');
    const heroTitle2      = document.getElementById('hero-title-2');
    const heroDescription = document.getElementById('hero-description');
    const heroCta1        = document.getElementById('hero-cta-1');
    const heroCta2        = document.getElementById('hero-cta-2');

    if (heroTitle)       heroTitle.textContent       = db.hero.title;
    if (heroSubtitle)    heroSubtitle.textContent    = db.hero.subtitle;
    if (heroTitle2)      heroTitle2.textContent      = db.hero.title2;
    if (heroDescription)  heroDescription.textContent = db.hero.description;
    if (heroCta1)        heroCta1.textContent        = db.hero.cta1;
    if (heroCta2)        heroCta2.textContent        = db.hero.cta2;
    
    // Estadísticas rápidas del hero
    if (db.hero.stats && db.hero.stats.length >= 2) {
        const stat1Value = document.getElementById('hero-stat-1');
        const stat1Label = document.getElementById('hero-stat-1-label');
        const stat2Value = document.getElementById('hero-stat-2');
        const stat2Label = document.getElementById('hero-stat-2-label');
        
        if (stat1Value) stat1Value.textContent = db.hero.stats[0].value || "+50";
        if (stat1Label) stat1Label.textContent = db.hero.stats[0].label || "Clientes Satisfechos";
        if (stat2Value) stat2Value.textContent = db.hero.stats[1].value || "+150%";
        if (stat2Label) stat2Label.textContent = db.hero.stats[1].label || "ROI Promedio";
    }

    // Estadísticas
    const statCounters = document.querySelectorAll('.counter');
    if (statCounters.length >= 4) {
        statCounters[0].setAttribute('data-target', db.stats[0]);
        statCounters[1].setAttribute('data-target', db.stats[1]);
        statCounters[2].setAttribute('data-target', db.stats[2]);
        statCounters[3].setAttribute('data-target', db.stats[3]);
    }

    // Imágenes del portafolio
    // Usar portfolio si existe, sino usar portfolioImages como fallback
    const portfolioSource = db.portfolio || db.portfolioImages || [];
    
    if (db.portfolio && db.portfolio.length > 0) {
        db.portfolio.forEach((item, index) => {
            const img = document.getElementById(`portfolio-img-${index}`);
            if (img) img.src = item.imageUrl || item;
        });
    } else if (db.portfolioImages && db.portfolioImages.length > 0) {
        db.portfolioImages.forEach((url, index) => {
            const img = document.getElementById(`portfolio-img-${index}`);
            if (img) img.src = url;
        });
    }

    // Renderizar planes dinámicamente
    renderPlans();

    // Renderizar testimonios dinámicamente
    renderTestimonials();

    // Renderizar equipo dinámicamente
    renderTeam();

    // Renderizar pasos dinámicamente
    renderSteps();

    // Actualizar enlaces de contacto
    updateContactLinks();

    // Renderizar herramientas dinámicamente
    renderTools();
    
    // Renderizar "Por qué elegirnos"
    renderWhyUs();
    
    // Mostrar/ocultar Blog
    toggleBlogSection();
    
    // Renderizar garantía
    renderGuarantee();
    
    // Renderizar rating de testimonios
    renderTestimonialsRating();

    // Renderizar contenido derecho del hero (video/imagen/hub)
    renderHeroRightContent();
    
    // Renderizar banner superior del hero (imagen/video arriba del título)
    renderHeroTopBanner();

    // Si el hub está activo, arreglar las posiciones después de un pequeño delay
    if (db.hero.rightContentType === "hub") {
        setTimeout(() => {
            arrangeHubItems();
        }, 300);
    }

    // Re-configurar observador de contadores
    setupCountersObserver();

    // Volver a dibujar íconos
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Refrescar AOS después de renderizar contenido dinámico
    if (typeof AOS !== 'undefined') {
        setTimeout(() => {
            AOS.refresh();
        }, 300);
    }
}

// Renderizar planes dinámicamente
function renderPlans() {
    const plansContainer = document.getElementById('plans-container');
    if (!plansContainer || !db.plans || db.plans.length === 0) return;

    plansContainer.innerHTML = '';
    db.plans.forEach((plan, index) => {
        const isPopular = plan.isPopular || false;
        const planCard = document.createElement('div');
        planCard.className = `bg-white/5 backdrop-blur-md border border-white/5 text-white rounded-2xl shadow-md p-8 plan-card relative ${isPopular ? 'popular-plan shadow-xl border-electric-blue/30' : ''}`;
        planCard.setAttribute('data-aos', 'fade-up');
        planCard.setAttribute('data-aos-delay', (200 + index * 100).toString());
        
        // Escapar HTML para prevenir XSS
        const escapedName = (plan.name || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const escapedPrice = (plan.price || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const escapedSubtitle = (plan.subtitle || plan.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const escapedExtras = (plan.extras || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const escapedButtonText = (plan.buttonText || 'Comenzar ahora').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        
        // Badge de popular
        const popularBadge = isPopular ? `
            <div class="popular-badge">
                ✨ MÁS POPULAR
            </div>
        ` : '';
        
        // Features list
        let featuresHTML = '';
        if (plan.features && Array.isArray(plan.features) && plan.features.length > 0) {
            featuresHTML = '<ul class="space-y-3 mb-6">';
            plan.features.forEach(feature => {
                const escapedFeature = (feature || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                featuresHTML += `
                    <li class="flex items-start text-gray-300">
                        <svg class="w-5 h-5 text-electric-blue mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span>${escapedFeature}</span>
                    </li>
                `;
            });
            featuresHTML += '</ul>';
        }
        
        // Extras section
        const extrasHTML = escapedExtras ? `
            <p class="text-sm text-gray-400 mb-6 italic">${escapedExtras}</p>
        ` : '';
        
        // Button color
        let buttonClass = '';
        if (plan.buttonColor === 'blue' || isPopular) {
            buttonClass = 'btn-primary';
        } else if (plan.buttonColor === 'gray') {
            buttonClass = 'bg-white/10 text-white hover:bg-white/20 border border-white/10';
        } else {
            buttonClass = 'bg-white/10 text-white hover:bg-white/20 border border-white/10';
        }
        
        planCard.innerHTML = `
            ${popularBadge}
            <h3 class="text-2xl font-bold mb-2 text-white">${escapedName}</h3>
            <p class="text-gray-400 text-sm mb-4">${escapedSubtitle}</p>
            <div class="text-3xl font-bold mb-6 gradient-text">${escapedPrice}</div>
            ${featuresHTML}
            ${extrasHTML}
            <a href="#contacto" class="block w-full ${buttonClass} text-center py-3 rounded-lg font-medium transition hover:scale-105 transform">${escapedButtonText}</a>
        `;
        plansContainer.appendChild(planCard);
    });
    
    // Reiniciar iconos después de renderizar
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Renderizar testimonios dinámicamente
function renderTestimonials() {
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (!testimonialsContainer || !db.testimonials || db.testimonials.length === 0) return;

    testimonialsContainer.innerHTML = '';
    db.testimonials.forEach((test, index) => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'bg-white/5 backdrop-blur-md border border-white/5 text-white rounded-2xl shadow-md p-6 testimonial-card';
        testimonialCard.setAttribute('data-aos', 'fade-up');
        testimonialCard.setAttribute('data-aos-delay', (200 + index * 100).toString());
        
        const imageHtml = test.imageUrl && test.imageUrl.trim() !== '' 
            ? `<img src="${test.imageUrl}" alt="${test.name}" class="w-16 h-16 rounded-full object-cover mr-4 team-photo-blend">`
            : `<div class="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mr-4">
                <i data-lucide="user" class="w-8 h-8 text-gray-400"></i>
            </div>`;
        
        // Escapar HTML para prevenir XSS
        const escapedName = (test.name || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        const escapedCompany = (test.company || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        const escapedText = (test.text || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        
        testimonialCard.innerHTML = `
            <div class="flex items-center mb-4">
                ${imageHtml}
                <div>
                    <h4 class="font-bold text-white">${escapedName}</h4>
                    <p class="text-gray-300 text-sm">${escapedCompany}</p>
                </div>
            </div>
            <div class="flex mb-4">
                <i data-lucide="star" class="text-yellow-400 w-5 h-5 fill-current"></i>
                <i data-lucide="star" class="text-yellow-400 w-5 h-5 fill-current"></i>
                <i data-lucide="star" class="text-yellow-400 w-5 h-5 fill-current"></i>
                <i data-lucide="star" class="text-yellow-400 w-5 h-5 fill-current"></i>
                <i data-lucide="star" class="text-yellow-400 w-5 h-5 fill-current"></i>
            </div>
            <p class="text-gray-300 mb-4">"${escapedText}"</p>
        `;
        testimonialsContainer.appendChild(testimonialCard);
    });
    
    // Reiniciar iconos después de renderizar
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Renderizar equipo dinámicamente
function renderTeam() {
    const teamContainer = document.getElementById('team-container');
    if (!teamContainer || !db.team || db.team.length === 0) return;

    teamContainer.innerHTML = '';
    db.team.forEach((member, index) => {
        const memberCard = document.createElement('div');
        memberCard.className = 'text-center';
        memberCard.setAttribute('data-aos', 'fade-up');
        memberCard.setAttribute('data-aos-delay', (200 + index * 100).toString());
        
        // Escapar HTML para prevenir XSS (primero)
        const escapedName = (member.name || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        const escapedRole = (member.role || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        const safeImageUrl = member.imageUrl ? member.imageUrl.replace(/"/g, '&quot;').replace(/'/g, '&#39;') : '';
        const safeLinkedin = member.linkedin ? member.linkedin.replace(/"/g, '&quot;').replace(/'/g, '&#39;') : '';
        const safeTwitter = member.twitter ? member.twitter.replace(/"/g, '&quot;').replace(/'/g, '&#39;') : '';
        
        const imageHtml = safeImageUrl && safeImageUrl.trim() !== ''
            ? `<img src="${safeImageUrl}" alt="${escapedName}" class="w-32 h-32 rounded-full object-cover mx-auto mb-4">`
            : `<div class="w-32 h-32 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center text-gray-600">
                <i data-lucide="user" class="w-16 h-16"></i>
            </div>`;
        
        const linkedinLink = safeLinkedin && safeLinkedin.trim() !== '' 
            ? `<a href="${safeLinkedin}" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-electric-blue">
                <i data-lucide="linkedin"></i>
            </a>` : '';
        
        const twitterLink = safeTwitter && safeTwitter.trim() !== ''
            ? `<a href="${safeTwitter}" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-electric-blue">
                <i data-lucide="twitter"></i>
            </a>` : '';
        
        memberCard.innerHTML = `
            ${imageHtml}
            <h4 class="font-bold mb-1">${escapedName}</h4>
            <p class="text-gray-600 mb-2">${escapedRole}</p>
            <div class="flex justify-center space-x-2">
                ${linkedinLink}
                ${twitterLink}
            </div>
        `;
        teamContainer.appendChild(memberCard);
    });
    
    // Reiniciar iconos después de renderizar
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Renderizar pasos dinámicamente
function renderSteps() {
    const stepsContainer = document.getElementById('steps-container');
    if (!stepsContainer || !db.steps || db.steps.length === 0) return;

    stepsContainer.innerHTML = '';
    db.steps.forEach((step, index) => {
        const stepCard = document.createElement('div');
        stepCard.className = 'workflow-step';
        stepCard.setAttribute('data-aos', 'fade-up');
        stepCard.setAttribute('data-aos-delay', (200 + index * 150).toString());
        stepCard.setAttribute('data-step-index', index);
        
        // Escapar HTML para prevenir XSS
        const escapedNumber = (step.number || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        const escapedTitle = (step.title || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const escapedDesc = (step.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        
        // Colores gradientes para cada tarjeta
        const gradients = [
            { from: '#00D9FF', to: '#0EA5E9', accent: '#38BDF8', name: 'blue' }, // Azul cyan
            { from: '#9333EA', to: '#C026D3', accent: '#D946EF', name: 'purple' }, // Púrpura
            { from: '#F59E0B', to: '#F97316', accent: '#FB923C', name: 'gold' }, // Naranja/Oro
            { from: '#10B981', to: '#14B8A6', accent: '#2DD4BF', name: 'green' }  // Verde/Teal
        ];
        const gradient = gradients[index % gradients.length];
        
        // Iconos representativos para cada paso
        const icons = ['lightbulb', 'target', 'rocket', 'trophy', 'star', 'zap'];
        const icon = icons[index % icons.length];
        
        stepCard.innerHTML = `
            <div class="workflow-step-inner" style="--step-color-from: ${gradient.from}; --step-color-to: ${gradient.to}; --step-color-accent: ${gradient.accent};">
                <!-- Holograma de fondo -->
                <div class="workflow-step-hologram">
                    <div class="hologram-grid"></div>
                    <div class="hologram-scan"></div>
                </div>
                
                <!-- Anillos orbitantes -->
                <div class="workflow-step-orbits">
                    <div class="orbit orbit-1"></div>
                    <div class="orbit orbit-2"></div>
                    <div class="orbit orbit-3"></div>
                </div>
                
                <!-- Partículas energéticas -->
                <div class="workflow-step-energy">
                    <div class="energy-particle" style="--angle: 0deg;"></div>
                    <div class="energy-particle" style="--angle: 72deg;"></div>
                    <div class="energy-particle" style="--angle: 144deg;"></div>
                    <div class="energy-particle" style="--angle: 216deg;"></div>
                    <div class="energy-particle" style="--angle: 288deg;"></div>
                </div>
                
                <!-- Número 3D flotante -->
                <div class="workflow-step-number-wrapper">
                    <div class="workflow-step-number-glow"></div>
                    <div class="workflow-step-number">
                        <div class="number-face number-front">${escapedNumber}</div>
                        <div class="number-face number-back">${escapedNumber}</div>
                        <div class="number-face number-right">${escapedNumber}</div>
                        <div class="number-face number-left">${escapedNumber}</div>
                        <div class="number-face number-top">${escapedNumber}</div>
                        <div class="number-face number-bottom">${escapedNumber}</div>
                    </div>
                    <!-- Icono flotante -->
                    <div class="workflow-step-icon">
                        <i data-lucide="${icon}"></i>
                    </div>
                </div>
                
                <!-- Línea de conexión al siguiente paso -->
                ${index < db.steps.length - 1 ? `
                <div class="workflow-step-connector">
                    <svg class="connector-svg" width="100%" height="100%">
                        <defs>
                            <linearGradient id="connectorGradient${index}" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style="stop-color:${gradient.accent};stop-opacity:1" />
                                <stop offset="100%" style="stop-color:${gradients[(index + 1) % gradients.length].accent};stop-opacity:1" />
                            </linearGradient>
                        </defs>
                        <line class="connector-line" x1="0" y1="50%" x2="100%" y2="50%" stroke="url(#connectorGradient${index})" stroke-width="3" stroke-dasharray="10,5"/>
                    </svg>
                    <div class="connector-pulse"></div>
                </div>
                ` : ''}
                
                <!-- Contenido -->
                <div class="workflow-step-content">
                    <h3 class="workflow-step-title">
                        <span class="title-text">${escapedTitle}</span>
                        <div class="title-underline"></div>
                    </h3>
                    <p class="workflow-step-description">${escapedDesc}</p>
                    
                    <!-- Indicador de progreso -->
                    <div class="workflow-step-progress">
                        <div class="progress-bar"></div>
                        <div class="progress-glow"></div>
                    </div>
                    
                    <!-- Badge con efecto glitch -->
                    <div class="workflow-step-badge" data-text="PASO ${escapedNumber}">
                        <span class="badge-text">PASO ${escapedNumber}</span>
                    </div>
                </div>
                
                <!-- Efecto de cristal roto en hover -->
                <div class="workflow-step-glass">
                    <div class="glass-shard" style="--shard-delay: 0s;"></div>
                    <div class="glass-shard" style="--shard-delay: 0.1s;"></div>
                    <div class="glass-shard" style="--shard-delay: 0.2s;"></div>
                </div>
                
                <!-- Rayos de luz -->
                <div class="workflow-step-rays">
                    <div class="light-ray" style="--ray-angle: 0deg;"></div>
                    <div class="light-ray" style="--ray-angle: 45deg;"></div>
                    <div class="light-ray" style="--ray-angle: 90deg;"></div>
                    <div class="light-ray" style="--ray-angle: 135deg;"></div>
                </div>
            </div>
        `;
        stepsContainer.appendChild(stepCard);
    });
    
    // Reiniciar iconos después de renderizar
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Animar progreso de las barras
    setTimeout(() => {
        document.querySelectorAll('.workflow-step .progress-bar').forEach((bar, idx) => {
            bar.style.width = '100%';
        });
    }, 500);
}

// Renderizar herramientas dinámicamente
function renderTools() {
    const toolsContainer = document.getElementById('tools-container');
    if (!toolsContainer || !db.tools || db.tools.length === 0) return;

    toolsContainer.innerHTML = '';
    db.tools.forEach((tool, index) => {
        const toolCard = document.createElement('div');
        toolCard.className = 'tool-card glass-card rounded-xl flex flex-col items-center justify-center transition cursor-pointer p-6';
        toolCard.setAttribute('data-aos', 'zoom-in');
        toolCard.setAttribute('data-aos-delay', (index * 100).toString());
        
        // Si hay URL de logo, mostrar imagen
        if (tool.iconUrl && tool.iconUrl.trim() !== '') {
            const escapedUrl = tool.iconUrl.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            const escapedName = (tool.name || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            toolCard.innerHTML = `
                <img src="${escapedUrl}" alt="${escapedName}" class="w-16 h-16 object-contain mb-2">
                <span class="tool-name text-sm font-semibold text-white">${escapedName}</span>
            `;
        } else {
            // Si no hay logo, mostrar diseño mejorado con nombre
            const escapedName = (tool.name || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            
            // Iconos y colores específicos para cada herramienta
            const toolStyles = {
                'Google': { icon: '🔍', gradient: 'from-blue-500 to-red-500', bg: 'bg-gradient-to-br from-blue-500/20 to-red-500/20' },
                'Meta': { icon: '👁️', gradient: 'from-blue-600 to-blue-400', bg: 'bg-gradient-to-br from-blue-600/20 to-blue-400/20' },
                'WordPress': { icon: 'W', gradient: 'from-blue-500 to-cyan-400', bg: 'bg-gradient-to-br from-blue-500/20 to-cyan-400/20' },
                'Shopify': { icon: '🛍️', gradient: 'from-green-500 to-emerald-400', bg: 'bg-gradient-to-br from-green-500/20 to-emerald-400/20' },
                'AI': { icon: '🤖', gradient: 'from-purple-500 to-pink-500', bg: 'bg-gradient-to-br from-purple-500/20 to-pink-500/20' },
                'OpenAI': { icon: '✨', gradient: 'from-emerald-400 to-cyan-400', bg: 'bg-gradient-to-br from-emerald-400/20 to-cyan-400/20' },
                'Zapier': { icon: '⚡', gradient: 'from-orange-500 to-red-500', bg: 'bg-gradient-to-br from-orange-500/20 to-red-500/20' }
            };
            
            const style = toolStyles[escapedName] || { icon: '🔧', gradient: 'from-gray-500 to-gray-400', bg: 'bg-gradient-to-br from-gray-500/20 to-gray-400/20' };
            
            toolCard.innerHTML = `
                <div class="tool-icon-wrapper ${style.bg} w-16 h-16 rounded-xl flex items-center justify-center mb-2 text-3xl">
                    ${style.icon}
                </div>
                <span class="tool-name text-sm font-bold bg-gradient-to-r ${style.gradient} bg-clip-text text-transparent">${escapedName}</span>
            `;
        }
        
        toolsContainer.appendChild(toolCard);
    });
}

// Renderizar "Por qué elegirnos"
function renderWhyUs() {
    const whyUsGrid = document.getElementById('whyus-grid');
    if (!whyUsGrid || !db.whyUs || db.whyUs.length === 0) return;
    
    whyUsGrid.innerHTML = '';
    db.whyUs.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'whyus-card glass-card p-6 rounded-2xl';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', (200 + index * 100).toString());
        
        const escapedIcon = (item.icon || 'star').replace(/"/g, '&quot;');
        const escapedTitle = (item.title || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const escapedDesc = (item.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        
        // Colores para las burbujas (diferentes para cada tarjeta)
        const bubbleColors = ['#00D9FF', '#9333EA', '#F59E0B', '#10B981'];
        const color1 = bubbleColors[index % bubbleColors.length];
        const color2 = bubbleColors[(index + 1) % bubbleColors.length];
        
        card.innerHTML = `
            <div class="whyus-card-inner">
                <div class="whyus-bubbles">
                    <div class="whyus-bubble" style="--bubble-color: ${color1};"></div>
                    <div class="whyus-bubble" style="--bubble-color: ${color2};"></div>
                    <div class="whyus-bubble" style="--bubble-color: ${color1};"></div>
                </div>
                <div class="whyus-icon-wrapper">
                    <div class="whyus-icon-glow"></div>
                    <div class="whyus-icon">
                        <i data-lucide="${escapedIcon}" class="text-white"></i>
                    </div>
                </div>
                <h3 class="text-xl font-bold mb-3 whyus-title">${escapedTitle}</h3>
                <p class="text-gray-300 whyus-description">${escapedDesc}</p>
            </div>
        `;
        whyUsGrid.appendChild(card);
    });
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Mostrar/ocultar sección Blog
function toggleBlogSection() {
    const blogSection = document.getElementById('blog');
    if (!blogSection) return;
    
    if (db.blog && db.blog.visible === false) {
        blogSection.style.display = 'none';
    } else {
        blogSection.style.display = 'block';
    }
}

// Renderizar garantía de satisfacción
function renderGuarantee() {
    const guaranteeSection = document.getElementById('guarantee-section');
    if (!guaranteeSection || !db.guarantee) return;
    
    if (db.guarantee.visible === false) {
        guaranteeSection.style.display = 'none';
        return;
    }
    
    guaranteeSection.style.display = 'block';
    const titleEl = guaranteeSection.querySelector('h3');
    const descEl = guaranteeSection.querySelector('p');
    
    if (titleEl) titleEl.textContent = db.guarantee.title || 'Garantía de satisfacción';
    if (descEl) descEl.textContent = db.guarantee.description || 'Si no estás satisfecho con nuestros servicios durante los primeros 15 días, te devolvemos tu dinero.';
}

// Renderizar rating de testimonios
function renderTestimonialsRating() {
    const ratingSection = document.getElementById('testimonials-rating-section');
    if (!ratingSection || !db.testimonialsRating) return;
    
    const ratingValue = ratingSection.querySelector('.text-electric-blue');
    const googleLink = ratingSection.querySelector('a');
    
    if (ratingValue) ratingValue.textContent = db.testimonialsRating.value || '4.9/5';
    if (googleLink && db.testimonialsRating.googleLink && db.testimonialsRating.googleLink.trim() !== '') {
        googleLink.href = db.testimonialsRating.googleLink;
    }
}

// Renderizar contenido derecho del hero (Video/Imagen/Hub)
function renderHeroRightContent() {
    const videoContainer = document.getElementById('hero-right-video');
    const imageContainer = document.getElementById('hero-right-image');
    const hubContainer = document.getElementById('hero-right-hub');
    const videoElement = document.getElementById('hero-right-video-element');
    const videoSource = document.getElementById('hero-right-video-source');
    const imageElement = document.getElementById('hero-right-image-element');
    
    // Inicializar campos si no existen
    if (!db.hero.rightContentType) {
        db.hero.rightContentType = "hub";
    }
    if (!db.hero.rightMediaUrl) {
        db.hero.rightMediaUrl = "";
    }
    
    const contentType = db.hero.rightContentType || "hub";
    const mediaUrl = db.hero.rightMediaUrl || "";
    
    // Ocultar todos los contenedores
    if (videoContainer) videoContainer.classList.add('hidden');
    if (imageContainer) imageContainer.classList.add('hidden');
    if (hubContainer) hubContainer.classList.add('hidden');
    
    // Mostrar el contenedor correspondiente
    if (contentType === "video" && mediaUrl) {
        if (videoContainer) {
            videoContainer.classList.remove('hidden');
            if (videoSource) {
                videoSource.src = mediaUrl;
                if (videoElement) {
                    videoElement.load();
                    // Aplicar estilos de tamaño y encuadre
                    applyMediaStyles(videoElement);
                }
            }
        }
    } else if (contentType === "image" && mediaUrl) {
        if (imageContainer) {
            imageContainer.classList.remove('hidden');
            if (imageElement) {
                imageElement.src = mediaUrl;
                // Aplicar estilos de tamaño y encuadre
                applyMediaStyles(imageElement);
            }
        }
    } else if (contentType === "hub") {
        if (hubContainer) {
            hubContainer.classList.remove('hidden');
            renderHeroHub();
        }
    } else {
        // Por defecto mostrar hub
        if (hubContainer) {
            hubContainer.classList.remove('hidden');
            renderHeroHub();
        }
    }
}

// Aplicar estilos de tamaño y encuadre a imagen/video
function applyMediaStyles(element) {
    if (!element || !db.hero.rightMediaStyle) return;
    
    const style = db.hero.rightMediaStyle;
    
    if (style.width) {
        element.style.width = style.width;
    }
    if (style.height) {
        element.style.height = style.height;
    }
    if (style.objectFit) {
        element.style.objectFit = style.objectFit;
    }
    if (style.objectPosition) {
        element.style.objectPosition = style.objectPosition;
    }
}

// Renderizar banner superior del hero (arriba del título)
function renderHeroTopBanner() {
    const bannerContainer = document.getElementById('hero-top-banner-container');
    const videoContainer = document.getElementById('hero-top-banner-video');
    const imageContainer = document.getElementById('hero-top-banner-image');
    const videoElement = document.getElementById('hero-top-banner-video-element');
    const videoSource = document.getElementById('hero-top-banner-video-source');
    const imageElement = document.getElementById('hero-top-banner-image-element');
    
    if (!bannerContainer) return;
    
    // Inicializar campos si no existen
    if (!db.hero.topBannerType) {
        db.hero.topBannerType = "none";
    }
    if (!db.hero.topBannerUrl) {
        db.hero.topBannerUrl = "";
    }
    if (!db.hero.topBannerStyle) {
        db.hero.topBannerStyle = {
            width: "100%",
            height: "300px",
            objectFit: "cover",
            objectPosition: "center"
        };
    }
    
    const bannerType = db.hero.topBannerType || "none";
    const bannerUrl = db.hero.topBannerUrl || "";
    
    // Ocultar todo por defecto
    bannerContainer.classList.add('hidden');
    if (videoContainer) videoContainer.classList.add('hidden');
    if (imageContainer) imageContainer.classList.add('hidden');
    
    // Si no hay banner o no hay URL, no mostrar nada
    if (bannerType === "none" || !bannerUrl || bannerUrl.trim() === "") {
        return;
    }
    
    // Mostrar el contenedor
    bannerContainer.classList.remove('hidden');
    
    // Mostrar el tipo de banner correspondiente
    if (bannerType === "video" && videoContainer && videoSource && videoElement) {
        videoContainer.classList.remove('hidden');
        videoSource.src = bannerUrl;
        videoElement.load();
        // Aplicar estilos
        applyTopBannerStyles(videoElement);
    } else if (bannerType === "image" && imageContainer && imageElement) {
        imageContainer.classList.remove('hidden');
        imageElement.src = bannerUrl;
        // Aplicar estilos
        applyTopBannerStyles(imageElement);
    }
}

// Aplicar estilos al banner superior
function applyTopBannerStyles(element) {
    if (!element || !db.hero.topBannerStyle) return;
    
    const style = db.hero.topBannerStyle;
    
    if (style.width) {
        element.style.width = style.width;
    }
    if (style.height) {
        element.style.height = style.height;
    }
    if (style.objectFit) {
        element.style.objectFit = style.objectFit;
    }
    if (style.objectPosition) {
        element.style.objectPosition = style.objectPosition;
    }
}

// Renderizar Hub Interactivo
function renderHeroHub() {
    if (!db.hero.hubConfig) {
        db.hero.hubConfig = defaultDB.hero.hubConfig;
    }
    
    const config = db.hero.hubConfig;
    const centerIconEl = document.getElementById('hero-hub-center-icon');
    const centerTextEl = document.getElementById('hero-hub-center-text');
    const itemsContainer = document.getElementById('hero-hub-items-container');
    const infoTitleEl = document.getElementById('hero-hub-info-title');
    const infoDescEl = document.getElementById('hero-hub-info-description');
    
    // Actualizar centro
    if (centerIconEl && config.centerIcon) {
        centerIconEl.innerHTML = `<i class="fa-solid ${config.centerIcon}"></i>`;
    }
    if (centerTextEl && config.centerText) {
        centerTextEl.textContent = config.centerText.replace('\\n', '\n');
    }
    
    // Actualizar panel de información
    if (infoTitleEl) {
        infoTitleEl.textContent = config.defaultTitle || "Selecciona una Estrategia";
    }
    if (infoDescEl) {
        infoDescEl.textContent = config.defaultDescription || "Explora cada nodo del sistema para descubrir cómo potenciamos tu marca.";
    }
    
    // Renderizar items orbitales
    if (itemsContainer && config.items && config.items.length > 0) {
        itemsContainer.innerHTML = '';
        config.items.forEach((item, index) => {
            const orbitItem = document.createElement('div');
            orbitItem.className = 'hero-hub-orbit-item';
            orbitItem.setAttribute('data-index', index);
            
            const escapedIcon = (item.icon || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            const escapedLabel = (item.label || '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            
            orbitItem.innerHTML = `
                <div class="hero-hub-orbit-icon"><i class="fa-solid ${escapedIcon}"></i></div>
                <div class="hero-hub-orbit-label">${escapedLabel}</div>
            `;
            
            // Guardar datos en el elemento
            orbitItem.hubItemData = {
                title: item.title || item.label,
                description: item.description || ""
            };
            
            // Event listener para click
            orbitItem.addEventListener('click', function() {
                // Remover active de todos
                document.querySelectorAll('.hero-hub-orbit-item').forEach(i => i.classList.remove('active'));
                // Agregar active al seleccionado
                this.classList.add('active');
                
                // Actualizar panel de información
                const infoPanel = document.getElementById('hero-hub-info-panel');
                if (infoPanel) {
                    infoPanel.style.transform = "scale(0.98)";
                    infoPanel.style.opacity = "0.8";
                }
                
                setTimeout(() => {
                    if (infoTitleEl) infoTitleEl.textContent = this.hubItemData.title;
                    if (infoDescEl) infoDescEl.textContent = this.hubItemData.description;
                    if (infoPanel) {
                        infoPanel.style.transform = "scale(1)";
                        infoPanel.style.opacity = "1";
                    }
                }, 150);
            });
            
            itemsContainer.appendChild(orbitItem);
        });
        
        // Arreglar posición de los items
        arrangeHubItems();
    }
}

// Arreglar posición de los items orbitales del hub
function arrangeHubItems() {
    const wrapper = document.getElementById('hero-hub-wrapper');
    const items = document.querySelectorAll('.hero-hub-orbit-item');
    const svg = document.getElementById('hero-hub-connections-svg');
    
    if (!wrapper || !items.length) return;
    
    // Limpiar SVG
    if (svg) svg.innerHTML = '';
    
    // En móvil/tablet pequeño, limpiar estilos de posición y dejar que CSS grid maneje
    if (window.innerWidth <= 768) {
        items.forEach(item => {
            item.style.left = '';
            item.style.top = '';
        });
        return;
    }
    
    // Ajustar radios según el tamaño de la pantalla
    let radiusX = 320;
    let radiusY = 220;
    
    if (window.innerWidth <= 1024) {
        radiusX = 250;
        radiusY = 180;
    }
    
    const total = items.length;
    const centerX = wrapper.offsetWidth / 2;
    const centerY = wrapper.offsetHeight / 2;
    
    items.forEach((item, index) => {
        const angle = (index / total) * 2 * Math.PI;
        const x = centerX + radiusX * Math.cos(angle) - (item.offsetWidth / 2);
        const y = centerY + radiusY * Math.sin(angle) - (item.offsetHeight / 2);
        
        item.style.left = `${x}px`;
        item.style.top = `${y}px`;
        
        // Líneas conectoras solo en desktop
        if (svg && window.innerWidth > 768) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', centerX);
            line.setAttribute('y1', centerY);
            line.setAttribute('x2', x + item.offsetWidth / 2);
            line.setAttribute('y2', y + item.offsetHeight / 2);
            line.setAttribute('class', 'hero-hub-connection-line');
            svg.appendChild(line);
        }
    });
}

// Llamar a arrangeHubItems cuando cambie el tamaño de la ventana
let hubResizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(hubResizeTimeout);
    hubResizeTimeout = setTimeout(() => {
        if (db.hero.rightContentType === "hub") {
            arrangeHubItems();
        }
    }, 250);
});

// Actualizar enlaces de contacto
function updateContactLinks() {
    // WhatsApp
    const whatsappLinks = document.querySelectorAll('.whatsapp-link, .whatsapp-float');
    whatsappLinks.forEach(link => {
        if (db.contact.whatsappLink && db.contact.whatsappLink.trim() !== '') {
            link.href = db.contact.whatsappLink;
        } else if (db.contact.whatsapp) {
            const phone = db.contact.whatsapp.replace(/[\s\+]/g, '');
            link.href = `https://wa.me/${phone}`;
        }
    });

    // Google Maps - Enlaces
    const mapsLinks = document.querySelectorAll('.maps-link');
    mapsLinks.forEach(link => {
        if (db.contact.googleMapsLink && db.contact.googleMapsLink.trim() !== '') {
            link.href = db.contact.googleMapsLink;
        }
    });

    // Google Maps - Mapa embebido
    const mapsContainer = document.getElementById('maps-container');
    if (mapsContainer) {
        if (db.contact.googleMapsLink && db.contact.googleMapsLink.trim() !== '') {
            let embedUrl = db.contact.googleMapsLink.trim();
            
            // Si el usuario pegó código HTML de iframe, extraer el src
            if (embedUrl.includes('<iframe')) {
                const srcMatch = embedUrl.match(/src=["']([^"']+)["']/);
                if (srcMatch) {
                    embedUrl = srcMatch[1];
                }
            }
            
            // Si ya es un enlace embed, usarlo directamente
            if (embedUrl.includes('/embed') || embedUrl.includes('embed?')) {
                // Escapar URL para prevenir XSS
                const safeUrl = embedUrl.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
                
                mapsContainer.innerHTML = `
                    <iframe 
                        src="${safeUrl}" 
                        width="100%" 
                        height="100%" 
                        style="border:0;" 
                        allowfullscreen="" 
                        loading="lazy" 
                        referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                `;
            }
            // Si es un enlace de Google Maps, convertirlo a embed
            else if (embedUrl.includes('maps.google.com') || embedUrl.includes('goo.gl/maps') || embedUrl.includes('maps.app.goo.gl')) {
                // Intentar convertir a formato embed usando diferentes métodos
                let finalEmbedUrl = '';
                
                // Método 1: Extraer coordenadas si están en formato @lat,lng
                const coordsMatch = embedUrl.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/);
                if (coordsMatch) {
                    const lat = coordsMatch[1];
                    const lng = coordsMatch[2];
                    // Usar formato embed simple con coordenadas
                    finalEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzEzLjMiUyA1OMKwMjInNTMuOCJX!5e0!3m2!1ses!2sar!4v1234567890`;
                }
                // Método 2: Extraer place ID si está en formato /place/...
                else if (embedUrl.includes('/place/')) {
                    const placeMatch = embedUrl.match(/\/place\/([^\/\?]+)/);
                    if (placeMatch) {
                        const placeName = placeMatch[1].replace(/\+/g, ' ');
                        // Usar la búsqueda del lugar en formato embed
                        finalEmbedUrl = `https://www.google.com/maps/embed/v1/place?q=${encodeURIComponent(placeName)}`;
                    }
                }
                // Método 3: Si tiene parámetros de búsqueda (q=)
                else if (embedUrl.includes('q=')) {
                    const qMatch = embedUrl.match(/[?&]q=([^&]+)/);
                    if (qMatch) {
                        const query = decodeURIComponent(qMatch[1]);
                        finalEmbedUrl = `https://www.google.com/maps/embed/v1/place?q=${encodeURIComponent(query)}`;
                    }
                }
                // Método 4: Intentar extraer cualquier texto después de /maps/
                else {
                    // Intentar usar el enlace completo pero reemplazando para embed
                    // Esto funciona para algunos casos
                    finalEmbedUrl = embedUrl.replace('/maps/', '/maps/embed?pb=');
                    if (finalEmbedUrl === embedUrl) {
                        finalEmbedUrl = embedUrl.replace('www.google.com/maps/', 'www.google.com/maps/embed?pb=');
                    }
                }
                
                // Si aún no tenemos una URL válida, usar el enlace original
                // Google Maps a veces acepta enlaces normales en iframes
                if (!finalEmbedUrl || finalEmbedUrl === embedUrl) {
                    finalEmbedUrl = embedUrl;
                }
                
                // Escapar URL para prevenir XSS
                const safeUrl = finalEmbedUrl.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
                
                // Mostrar el iframe con el embed
                mapsContainer.innerHTML = `
                    <iframe 
                        src="${safeUrl}" 
                        width="100%" 
                        height="100%" 
                        style="border:0;" 
                        allowfullscreen="" 
                        loading="lazy" 
                        referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                `;
            }
            // Si es cualquier otro tipo de enlace, intentar mostrarlo como iframe
            else {
                // Escapar URL para prevenir XSS
                const safeUrl = embedUrl.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
                
                mapsContainer.innerHTML = `
                    <iframe 
                        src="${safeUrl}" 
                        width="100%" 
                        height="100%" 
                        style="border:0;" 
                        allowfullscreen="" 
                        loading="lazy" 
                        referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                `;
            }
        } else {
            // Si no hay enlace, mostrar placeholder
            mapsContainer.innerHTML = `
                <div class="h-full w-full flex items-center justify-center bg-gray-100 rounded-lg">
                    <div class="text-center px-4">
                        <i data-lucide="map-pin" class="w-12 h-12 text-gray-400 mx-auto mb-3"></i>
                        <p class="text-gray-500 font-medium mb-1">No hay mapa configurado</p>
                        <p class="text-gray-400 text-sm">Configura un enlace de Google Maps en el código</p>
                    </div>
                </div>
            `;
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }
    }

    // Dirección de texto
    const addressElement = document.getElementById('contact-address');
    if (addressElement && db.contact.address) {
        addressElement.textContent = db.contact.address;
    }

    // Formulario
    const formLinks = document.querySelectorAll('.form-link');
    formLinks.forEach(link => {
        if (db.contact.formLink && db.contact.formLink.trim() !== '') {
            link.href = db.contact.formLink;
        }
    });
    
    // Calendly - Agendar videollamada
    const calendlyLinks = document.querySelectorAll('a[href*="calendly"]');
    calendlyLinks.forEach(link => {
        if (db.contact.calendlyLink && db.contact.calendlyLink.trim() !== '') {
            link.href = db.contact.calendlyLink;
        }
    });
}


// ============================================
// 3) PANEL ADMIN (MODO JEFE) - ELIMINADO
// ============================================

// Funciones globales para el admin - ELIMINADAS (solo se mantienen las funciones de renderizado de contenido)

async function downloadFinalHTML() {
    // Verificar si JSZip está disponible
    if (typeof JSZip === 'undefined') {
        alert('Error: JSZip no está cargado. Por favor, recarga la página.');
        return;
    }

    try {
        // Mostrar mensaje de carga
        alert('Generando archivo ZIP con todo el codigo del proyecto...\n\nPor favor espera unos segundos mientras se preparan los archivos.');

        // Crear instancia de JSZip
        const zip = new JSZip();

        // 1. Crear HTML limpio (sin elementos de edición)
        const cleanDoc = document.documentElement.cloneNode(true);
        
        // Eliminar elementos solo de edición
        cleanDoc.querySelector('#adminPanel')?.remove();
        cleanDoc.querySelector('#bossModeButton')?.remove();
        cleanDoc.querySelector('.theme-switcher')?.remove();

        // Eliminar referencia al script.js (ya que lo incluiremos en el ZIP)
        cleanDoc.querySelector('script[src="script.js"]')?.remove();

        const htmlContent = "<!DOCTYPE html>\n" + cleanDoc.outerHTML;
        zip.file("index.html", htmlContent);
        console.log('✓ index.html agregado al ZIP');

        // 2. Leer archivos críticos (CSS y JS) - estos SIEMPRE deben incluirse
        console.log('Leyendo archivos principales...');
        
        // Función auxiliar para leer archivos con múltiples métodos
        const readFileContent = async (filename) => {
            // Método 1: Intentar con fetch (funciona con servidor web)
            try {
                const response = await fetch(filename, { cache: 'no-cache' });
                if (response.ok) {
                    const content = await response.text();
                    if (content && content.length > 100) { // Verificar que tiene contenido real
                        return content;
                    }
                }
            } catch (e) {
                console.log(`Fetch falló para ${filename}, intentando método alternativo...`);
            }
            
            // Método 2: Intentar leer desde el DOM si está disponible
            try {
                if (filename === 'style.css') {
                    const styleEl = document.querySelector('link[href="style.css"]');
                    if (styleEl && styleEl.sheet) {
                        // Intentar leer desde el sheet
                        return null; // No podemos leer CSS desde sheet, continuar
                    }
                }
            } catch (e) {
                console.log(`Método DOM falló para ${filename}`);
            }
            
            // Método 3: Retornar null si no se pudo leer
            return null;
        };
        
        // Leer style.css con múltiples intentos
        let styleCssContent = null;
        const cssPaths = ['style.css', './style.css', window.location.pathname.replace(/\/[^/]*$/, '/style.css')];
        
        for (const cssPath of cssPaths) {
            try {
                styleCssContent = await readFileContent(cssPath);
                if (styleCssContent && styleCssContent.length > 100) {
                    break;
                }
            } catch (e) {
                console.log(`Error al leer ${cssPath}, intentando siguiente...`);
            }
        }

        if (styleCssContent && styleCssContent.length > 100) {
            zip.file("style.css", styleCssContent);
            console.log('✓ style.css agregado al ZIP');
        } else {
            console.warn('⚠ No se pudo leer style.css, continuando sin él...');
        }

        // Generar y descargar el ZIP
        const blob = await zip.generateAsync({ type: "blob" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sitio-web-completo.zip';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        alert('✅ Archivo ZIP generado y descargado exitosamente!');
        
    } catch (error) {
        console.error('❌ Error al generar el ZIP:', error);
        alert('❌ Error al generar el archivo ZIP: ' + error.message);
    }
}

// Funciones globales para el admin - ELIMINADAS (ya no se necesitan sin el panel)

async function downloadFinalHTML() {
    // Verificar si JSZip está disponible
    if (typeof JSZip === 'undefined') {
        alert('Error: JSZip no está cargado. Por favor, recarga la página.');
        return;
    }

    try {
        // Mostrar mensaje de carga
        alert('Generando archivo ZIP con todo el codigo del proyecto...\n\nPor favor espera unos segundos mientras se preparan los archivos.');

        // Crear instancia de JSZip
        const zip = new JSZip();

        // 1. Crear HTML limpio (sin elementos de edición)
        const cleanDoc = document.documentElement.cloneNode(true);
        
        // Eliminar elementos solo de edición
        cleanDoc.querySelector('#adminPanel')?.remove();
        cleanDoc.querySelector('#bossModeButton')?.remove();
        cleanDoc.querySelector('.theme-switcher')?.remove();

        // Eliminar referencia al script.js (ya que lo incluiremos en el ZIP)
        cleanDoc.querySelector('script[src="script.js"]')?.remove();

        const htmlContent = "<!DOCTYPE html>\n" + cleanDoc.outerHTML;
        zip.file("index.html", htmlContent);
        console.log('✓ index.html agregado al ZIP');

        // 2. Leer archivos críticos (CSS y JS) - estos SIEMPRE deben incluirse
        console.log('Leyendo archivos principales...');
        
        // Función auxiliar para leer archivos con múltiples métodos
        const readFileContent = async (filename) => {
            // Método 1: Intentar con fetch (funciona con servidor web)
            try {
                const response = await fetch(filename, { cache: 'no-cache' });
                if (response.ok) {
                    const content = await response.text();
                    if (content && content.length > 100) { // Verificar que tiene contenido real
                        return content;
                    }
                }
            } catch (e) {
                console.log(`Fetch falló para ${filename}, intentando XMLHttpRequest...`);
            }
            
            // Método 2: Intentar con XMLHttpRequest sincrónico (funciona mejor con file://)
            try {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', filename, false); // Sincrónico para file://
                xhr.overrideMimeType('text/plain; charset=utf-8');
                
                try {
                    xhr.send(null);
                    
                    if (xhr.status === 200 || xhr.status === 0) {
                        const content = xhr.responseText;
                        if (content && content.length > 100) {
                            return content;
                        } else {
                            throw new Error('Contenido vacío o muy corto');
                        }
                    } else {
                        throw new Error(`HTTP ${xhr.status}`);
                    }
                } catch (sendError) {
                    throw new Error(`Error al enviar petición: ${sendError.message}`);
                }
            } catch (e) {
                throw new Error(`XMLHttpRequest falló: ${e.message}`);
            }
        };
        
        // Leer style.css con múltiples intentos
        let styleCssContent = null;
        const cssPaths = ['style.css', './style.css', window.location.pathname.replace(/\/[^/]*$/, '/style.css')];
        
        for (const cssPath of cssPaths) {
            try {
                styleCssContent = await readFileContent(cssPath);
                if (styleCssContent && styleCssContent.length > 100) {
                    break;
                }
            } catch (e) {
                console.log(`No se pudo leer desde ${cssPath}:`, e.message);
            }
        }
        
        // Si no se pudo leer, intentar extraer desde document.styleSheets
        if (!styleCssContent || styleCssContent.length < 100) {
            try {
                console.log('Intentando extraer CSS desde document.styleSheets...');
                let extractedCss = '';
                const sheets = Array.from(document.styleSheets);
                for (const sheet of sheets) {
                    try {
                        if (sheet.href && (sheet.href.includes('style.css') || !sheet.href.startsWith('http'))) {
                            const rules = sheet.cssRules || sheet.rules || [];
                            for (const rule of rules) {
                                extractedCss += rule.cssText + '\n';
                            }
                        }
                    } catch (e) {
                        // Ignorar errores de CORS en hojas de estilo externas
                    }
                }
                if (extractedCss && extractedCss.length > 100) {
                    styleCssContent = extractedCss;
                    console.log('✓ CSS extraído desde DOM');
                }
            } catch (e) {
                console.warn('No se pudo extraer CSS del DOM:', e);
            }
        }
        
        // Agregar style.css (con contenido o placeholder)
        if (styleCssContent && styleCssContent.length > 100) {
            zip.file("style.css", styleCssContent);
            console.log('✓ style.css agregado al ZIP (' + (styleCssContent.length / 1024).toFixed(2) + ' KB)');
        } else {
            console.warn('⚠ No se pudo leer style.css - creando archivo con instrucciones');
            zip.file("style.css", "/*\n * INSTRUCCIONES:\n * Este archivo no se pudo leer automaticamente.\n * Por favor, copia el contenido completo de style.css desde tu proyecto.\n *\n * Ubicacion: " + window.location.href.replace(/\/[^/]*$/, '/style.css') + "\n */");
        }

        // Leer script.js con múltiples intentos
        let scriptJsContent = null;
        const jsPaths = ['script.js', './script.js'];
        
        // Si estamos en file://, construir la ruta completa
        if (window.location.protocol === 'file:') {
            const currentPath = window.location.pathname;
            const basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
            jsPaths.unshift(basePath + 'script.js');
        }
        
        for (const jsPath of jsPaths) {
            try {
                scriptJsContent = await readFileContent(jsPath);
                if (scriptJsContent && scriptJsContent.length > 100) {
                    break;
                }
            } catch (e) {
                console.log(`No se pudo leer desde ${jsPath}:`, e.message);
            }
        }
        
        // Si no se pudo leer, intentar desde el script tag
        if (!scriptJsContent || scriptJsContent.length < 100) {
            try {
                console.log('Intentando leer script.js desde el script tag...');
                const scriptTag = document.querySelector('script[src*="script.js"]');
                if (scriptTag && scriptTag.src) {
                    try {
                        const response = await fetch(scriptTag.src, { cache: 'no-cache' });
                        if (response.ok) {
                            scriptJsContent = await response.text();
                        }
                    } catch (e) {
                        console.log('No se pudo leer desde script.src:', e.message);
                    }
                }
            } catch (e) {
                console.warn('No se pudo leer desde script tag:', e);
            }
        }
        
        // Agregar script.js (con contenido o placeholder)
        if (scriptJsContent && scriptJsContent.length > 100) {
            zip.file("script.js", scriptJsContent);
            console.log('✓ script.js agregado al ZIP (' + (scriptJsContent.length / 1024).toFixed(2) + ' KB)');
        } else {
            console.warn('⚠ No se pudo leer script.js - creando archivo con instrucciones');
            zip.file("script.js", "/*\n * INSTRUCCIONES:\n * Este archivo no se pudo leer automaticamente.\n * Por favor, copia el contenido completo de script.js desde tu proyecto.\n *\n * Ubicacion: " + window.location.href.replace(/\/[^/]*$/, '/script.js') + "\n */");
        }

        // 3. Intentar leer archivos de imágenes y videos (opcionales)
        console.log('Intentando leer archivos multimedia (opcionales)...');
        
        const optionalFiles = [
            { path: 'img/Logo.png', name: 'img/Logo.png', type: 'blob' },
            { path: 'img/ignacio.jpg', name: 'img/ignacio.jpg', type: 'blob' },
            { path: 'video/video.mp4', name: 'video/video.mp4', type: 'blob' }
        ];

        let optionalAdded = 0;
        for (const file of optionalFiles) {
            try {
                const response = await fetch(file.path);
                if (response.ok) {
                    const blob = await response.blob();
                    zip.file(file.name, blob);
                    optionalAdded++;
                    console.log(`✓ ${file.name} agregado al ZIP (${(blob.size / 1024).toFixed(2)} KB)`);
                }
            } catch (error) {
                console.log(`ℹ ${file.name} no disponible (se puede agregar manualmente después)`);
            }
        }

        // Crear carpetas vacías si no se agregaron archivos
        if (optionalAdded === 0) {
            // Crear archivos placeholder para mantener la estructura
            zip.file("img/.gitkeep", "# Carpeta de imagenes\n# Agregar archivos manualmente: Logo.png, ignacio.jpg, etc.");
            zip.file("video/.gitkeep", "# Carpeta de videos\n# Agregar archivos manualmente: video.mp4, etc.");
            console.log('✓ Carpetas img/ y video/ creadas (vacias)');
        }

        // 6. Crear archivo README con instrucciones
        const readmeContent = `# CR Digital Marketing - Sitio Web Completo

## Archivos incluidos en este ZIP:

- **index.html** - Pagina principal del sitio web
- **style.css** - Estilos principales y personalizaciones (incluye estilos de Swiper)
- **script.js** - Todas las funcionalidades JavaScript del sitio
- **img/Logo.png** - Logo de la empresa
- **img/ignacio.jpg** - Imagen del equipo
- **video/video.mp4** - Video de fondo o contenido multimedia

## Instrucciones de uso:

1. Descomprime todos los archivos en una carpeta de tu servidor web
2. Asegurate de mantener la estructura de carpetas:
   - img/ (para imagenes)
   - video/ (para videos)
3. Abre index.html en tu navegador o sube los archivos a tu servidor
4. El sitio esta listo para usar

## Requisitos:

- **Conexion a internet**: Los recursos externos (CDN) se cargan automaticamente:
  - Tailwind CSS
  - Lucide Icons
  - AOS (Animate On Scroll)
  - Swiper.js
  - Google Fonts
  - Font Awesome

## Personalizacion:

Puedes editar directamente los archivos:
- **style.css** - Para cambiar colores, fuentes, espaciados, etc.
- **script.js** - Para modificar funcionalidades y comportamientos
- **index.html** - Para cambiar el contenido y estructura

## Estructura de carpetas recomendada:

tu-proyecto/
├── index.html
├── style.css
├── script.js
├── img/
│   ├── Logo.png
│   └── ignacio.jpg
└── video/
    └── video.mp4

## Configuracion:

El sitio incluye un "Modo Jefe" para edicion en vivo. Para desactivarlo en produccion, 
simplemente elimina o comenta las referencias al panel de administracion en el codigo.

---
Generado el: ${new Date().toLocaleString('es-ES')}
CR Digital Marketing
`;
        zip.file("README.txt", readmeContent);

        // 4. Verificar que se agregaron los archivos principales
        const filesInZip = Object.keys(zip.files);
        console.log('Archivos en el ZIP:', filesInZip);
        
        // Verificar archivos críticos (siempre deben estar)
        const criticalFiles = ['index.html', 'style.css', 'script.js'];
        const missingFiles = criticalFiles.filter(f => !filesInZip.includes(f));
        
        if (missingFiles.length > 0) {
            console.warn('Advertencia: Algunos archivos no se pudieron leer:', missingFiles);
            // No lanzar error, continuar con los archivos disponibles
        }

        // 5. Generar el ZIP y descargarlo
        // Usar compresión para archivos grandes
        console.log('Generando archivo ZIP...');
        const zipBlob = await zip.generateAsync({ 
            type: "blob",
            compression: "DEFLATE",
            compressionOptions: { level: 6 }
        });
        console.log('ZIP generado, tamaño:', (zipBlob.size / 1024).toFixed(2), 'KB');
        
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cr-digital-marketing-completo.zip';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        const filesCount = filesInZip.length;
        const hasImages = filesInZip.some(f => f.startsWith('img/') && !f.endsWith('.gitkeep'));
        const hasVideos = filesInZip.some(f => f.startsWith('video/') && !f.endsWith('.gitkeep'));
        
        let message = '¡Archivo ZIP descargado exitosamente!\n\n';
        message += 'Archivos incluidos: ' + filesCount + '\n\n';
        message += 'Archivos principales:\n';
        message += '✓ index.html\n';
        message += '✓ style.css\n';
        message += '✓ script.js\n';
        message += '✓ README.txt\n\n';
        
        if (hasImages || hasVideos) {
            message += 'Archivos multimedia:\n';
            if (hasImages) message += '✓ Imagenes (img/)\n';
            if (hasVideos) message += '✓ Videos (video/)\n';
        } else {
            message += 'Nota: Las carpetas img/ y video/ estan vacias.\n';
            message += 'Puedes agregar los archivos manualmente después.\n';
        }
        
        message += '\nRevisa la consola para detalles completos.';
        
        alert(message);
    } catch (error) {
        console.error('Error al generar el ZIP:', error);
        console.error('Stack trace:', error.stack);
        
        let errorMsg = 'Error al generar el archivo ZIP.\n\n';
        errorMsg += 'Detalles: ' + error.message + '\n\n';
        
        if (window.location.protocol === 'file:') {
            errorMsg += 'SOLUCION RECOMENDADA:\n';
            errorMsg += 'Ejecuta el sitio desde un servidor web local:\n\n';
            errorMsg += '1. Abre una terminal en la carpeta del proyecto\n';
            errorMsg += '2. Ejecuta: python -m http.server 8000\n';
            errorMsg += '3. Abre en el navegador: http://localhost:8000\n';
            errorMsg += '4. Intenta descargar el ZIP nuevamente\n\n';
        } else {
            errorMsg += 'Verifica la consola del navegador (F12) para más detalles.\n';
            errorMsg += 'Asegúrate de que todos los archivos existan en la ubicación correcta.';
        }
        
        alert(errorMsg);
    }
}

// ============================================
// FUNCIÓN ALTERNATIVA PARA NETLIFY/PRODUCCIÓN
// ============================================

async function publishSiteSimple() {
    // Versión simplificada que funciona en Netlify
    if (typeof JSZip === 'undefined') {
        alert('❌ Error: JSZip no está cargado.\n\nRecarga la página (F5) e intenta nuevamente.');
        return;
    }
    
    const confirmPublish = confirm('🚀 Generar ZIP simplificado?\n\n' +
                                   'Esta versión incluye solo el HTML actualizado.\n' +
                                   'Los archivos CSS y JS deberás actualizarlos manualmente.\n\n' +
                                   '¿Continuar?');
    if (!confirmPublish) return;
    
    try {
        const zip = new JSZip();
        
        // Crear HTML limpio
        const cleanDoc = document.documentElement.cloneNode(true);
        cleanDoc.querySelector('#adminPanel')?.remove();
        cleanDoc.querySelector('#bossModeButton')?.remove();
        
        const htmlContent = "<!DOCTYPE html>\n" + cleanDoc.outerHTML;
        zip.file("index.html", htmlContent);
        
        // Crear nota
        const note = `NOTA IMPORTANTE:
        
Este ZIP solo contiene el HTML actualizado.

Para una versión completa con CSS y JS:
1. Descarga el proyecto desde tu repositorio
2. Edita localmente
3. Usa el botón "Publicar" en local
4. O descarga los archivos manualmente desde Netlify

Fecha: ${new Date().toLocaleString('es-ES')}
`;
        zip.file("LEEME.txt", note);
        
        const zipBlob = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cr-digital-solo-html.zip';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert('✅ HTML descargado!\n\nRecuerda: Solo contiene el HTML.\nPara CSS y JS, edita localmente.');
        
    } catch (error) {
        console.error('Error:', error);
        alert('❌ Error: ' + error.message);
    }
}

// ============================================
// FUNCIÓN DE PUBLICACIÓN PARA PRODUCCIÓN
// ============================================

async function publishSite() {
    // Verificar si JSZip está disponible
    if (typeof JSZip === 'undefined') {
        alert('❌ Error: JSZip no está cargado.\n\n' +
              'Solución:\n' +
              '1. Verifica tu conexión a internet\n' +
              '2. Recarga la página (F5)\n' +
              '3. Si el problema persiste, verifica que no haya bloqueadores de scripts');
        return;
    }

    // Confirmar publicación
    const confirmPublish = confirm('🚀 ¿Publicar sitio para producción?\n\n' +
                                   'Esto generará un ZIP con:\n' +
                                   '✓ HTML limpio (sin Modo Jefe)\n' +
                                   '✓ CSS y JS optimizados\n' +
                                   '✓ Todo listo para subir a tu servidor\n\n' +
                                   '¿Continuar?');
    if (!confirmPublish) return;

    try {
        console.log('🚀 Iniciando proceso de publicación...');

        const zip = new JSZip();

        // 1. Crear HTML completamente limpio para producción
        const cleanDoc = document.documentElement.cloneNode(true);
        
        // Eliminar TODOS los elementos de desarrollo/edición
        cleanDoc.querySelector('#adminPanel')?.remove();
        cleanDoc.querySelector('#bossModeButton')?.remove();
        cleanDoc.querySelector('.theme-switcher')?.remove();
        cleanDoc.querySelector('.whatsapp-float')?.remove(); // Opcional: descomentar si no quieres el float
        
        // Eliminar scripts de desarrollo
        const scriptsToRemove = cleanDoc.querySelectorAll('script');
        scriptsToRemove.forEach(script => {
            if (script.src && script.src.includes('script.js')) {
                script.remove();
            }
        });

        // Agregar script.js limpio al final del body
        const body = cleanDoc.querySelector('body');
        if (body) {
            const productionScript = cleanDoc.createElement('script');
            productionScript.src = 'script.js';
            productionScript.defer = true;
            body.appendChild(productionScript);
        }

        const htmlContent = "<!DOCTYPE html>\n" + cleanDoc.outerHTML;
        zip.file("index.html", htmlContent);
        console.log('✓ index.html de producción creado');

        // 2. Crear script.js limpio (sin funciones de admin)
        let scriptJsContent = '';
        console.log('📄 Intentando leer script.js...');
        try {
            const scriptResponse = await fetch('script.js', { 
                cache: 'no-cache',
                mode: 'same-origin'
            });
            if (scriptResponse.ok) {
                scriptJsContent = await scriptResponse.text();
                console.log('✓ script.js leído correctamente');
            } else {
                console.warn('⚠ Fetch falló, intentando con XMLHttpRequest...');
                // Intentar con XMLHttpRequest
                const xhr = new XMLHttpRequest();
                xhr.open('GET', 'script.js', false);
                xhr.send(null);
                if (xhr.status === 200 || xhr.status === 0) {
                    scriptJsContent = xhr.responseText;
                    console.log('✓ script.js leído con XMLHttpRequest');
                }
            }
        } catch (e) {
            console.error('❌ Error al leer script.js:', e);
            console.log('⚠ Continuando sin script.js...');
        }

        if (scriptJsContent && scriptJsContent.length > 100) {
            // Limpiar script.js: eliminar funciones de admin y modo jefe
            let cleanScript = scriptJsContent;
            
            // Eliminar función renderAdminPanel
            cleanScript = cleanScript.replace(/function\s+renderAdminPanel\(\)[\s\S]*?^}/gm, '');
            
            // Eliminar función downloadFinalHTML
            cleanScript = cleanScript.replace(/async\s+function\s+downloadFinalHTML\(\)[\s\S]*?^}/gm, '');
            
            // Eliminar función publishSite
            cleanScript = cleanScript.replace(/async\s+function\s+publishSite\(\)[\s\S]*?^}/gm, '');
            
            // Eliminar función toggleBossMode
            cleanScript = cleanScript.replace(/function\s+toggleBossMode\(\)[\s\S]*?^}/gm, '');
            
            // Eliminar event listeners de admin
            cleanScript = cleanScript.replace(/document\.getElementById\(['"]downloadHtmlBtn['"]\)[\s\S]*?;/g, '');
            cleanScript = cleanScript.replace(/document\.getElementById\(['"]publishBtn['"]\)[\s\S]*?;/g, '');
            cleanScript = cleanScript.replace(/document\.getElementById\(['"]bossModeButton['"]\)[\s\S]*?;/g, '');
            cleanScript = cleanScript.replace(/document\.getElementById\(['"]closeAdminPanel['"]\)[\s\S]*?;/g, '');
            
            // Eliminar comentarios de sección admin
            cleanScript = cleanScript.replace(/\/\/\s*PANEL ADMIN[\s\S]*?\/\/\s*FIN PANEL ADMIN/gm, '');
            cleanScript = cleanScript.replace(/\/\/\s*MODO JEFE[\s\S]*?\/\/\s*FIN MODO JEFE/gm, '');
            
            zip.file("script.js", cleanScript);
            console.log('✓ script.js de producción creado (limpiado)');
        } else {
            console.warn('⚠ No se pudo leer script.js completo');
            zip.file("script.js", scriptJsContent || "// Script.js - Agregar contenido manualmente");
        }

        // 3. Leer style.css
        let styleCssContent = '';
        console.log('🎨 Intentando leer style.css...');
        try {
            const styleResponse = await fetch('style.css', { 
                cache: 'no-cache',
                mode: 'same-origin'
            });
            if (styleResponse.ok) {
                styleCssContent = await styleResponse.text();
                console.log('✓ style.css leído correctamente');
            } else {
                console.warn('⚠ Fetch falló, intentando con XMLHttpRequest...');
                const xhr = new XMLHttpRequest();
                xhr.open('GET', 'style.css', false);
                xhr.send(null);
                if (xhr.status === 200 || xhr.status === 0) {
                    styleCssContent = xhr.responseText;
                    console.log('✓ style.css leído con XMLHttpRequest');
                }
            }
        } catch (e) {
            console.error('❌ Error al leer style.css:', e);
            console.log('⚠ Continuando sin style.css...');
        }

        if (styleCssContent && styleCssContent.length > 100) {
            zip.file("style.css", styleCssContent);
            console.log('✓ style.css agregado');
        } else {
            zip.file("style.css", styleCssContent || "/* style.css - Agregar contenido manualmente */");
        }

        // 4. Intentar agregar imágenes y videos (opcionales)
        const mediaFiles = [
            { path: 'img/Logo.png', name: 'img/Logo.png' },
            { path: 'img/ignacio.jpg', name: 'img/ignacio.jpg' },
            { path: 'video/video.mp4', name: 'video/video.mp4' }
        ];

        let mediaAdded = 0;
        for (const file of mediaFiles) {
            try {
                const response = await fetch(file.path);
                if (response.ok) {
                    const blob = await response.blob();
                    zip.file(file.name, blob);
                    mediaAdded++;
                    console.log(`✓ ${file.name} agregado`);
                }
            } catch (e) {
                // Crear carpeta vacía
                const folderPath = file.name.substring(0, file.name.lastIndexOf('/'));
                zip.file(folderPath + "/.gitkeep", "# Carpeta " + folderPath);
            }
        }

        // 5. Crear README de producción
        const readmeContent = `# CR Digital Marketing - Sitio Web de Producción

## 🚀 Sitio listo para publicar

Este ZIP contiene todos los archivos necesarios para publicar tu sitio web.

## 📦 Archivos incluidos:

- **index.html** - Página principal (limpia, sin Modo Jefe)
- **style.css** - Estilos completos
- **script.js** - JavaScript optimizado (sin funciones de desarrollo)
- **img/** - Imágenes (si están disponibles)
- **video/** - Videos (si están disponibles)

## 📤 Instrucciones de publicación:

1. **Descomprime** todos los archivos en tu servidor web
2. **Sube** todos los archivos manteniendo la estructura de carpetas
3. **Verifica** que las rutas de imágenes y videos sean correctas
4. **Listo!** Tu sitio estará en línea

## ⚙️ Configuración:

- El sitio NO incluye el "Modo Jefe" (ya fue removido)
- Todos los elementos de desarrollo fueron eliminados
- El código está optimizado para producción

## 📝 Notas:

- Asegúrate de tener conexión a internet (los CDN se cargan automáticamente)
- Las imágenes y videos deben estar en las carpetas correspondientes
- Si faltan archivos multimedia, agrégalos manualmente después

---
Publicado el: ${new Date().toLocaleString('es-ES')}
CR Digital Marketing
`;
        zip.file("README.txt", readmeContent);

        // 6. Generar ZIP
        const filesInZip = Object.keys(zip.files);
        console.log('Archivos en ZIP de producción:', filesInZip);

        const zipBlob = await zip.generateAsync({ 
            type: "blob",
            compression: "DEFLATE",
            compressionOptions: { level: 6 }
        });

        // 7. Descargar
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cr-digital-marketing-produccion.zip';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        alert('✅ ¡Sitio publicado exitosamente!\n\n' +
              'El archivo "cr-digital-marketing-produccion.zip" contiene:\n' +
              '✓ HTML limpio (sin Modo Jefe)\n' +
              '✓ JavaScript optimizado\n' +
              '✓ CSS completo\n' +
              '✓ Archivos multimedia\n' +
              '✓ README con instrucciones\n\n' +
              'Listo para subir a tu servidor web. 🚀');

    } catch (error) {
        console.error('❌ Error al publicar:', error);
        
        let errorMsg = '❌ Error al generar el archivo ZIP\n\n';
        errorMsg += 'Detalles: ' + error.message + '\n\n';
        
        // Detectar si está en Netlify u otro host
        const isNetlify = window.location.hostname.includes('netlify');
        const isProduction = window.location.protocol === 'https:' || isNetlify;
        
        if (isProduction) {
            errorMsg += '⚠️ DETECTADO: Sitio en producción (Netlify u otro hosting)\n\n';
            errorMsg += '💡 SOLUCIÓN RECOMENDADA:\n';
            errorMsg += '1. Abre la consola del navegador (F12)\n';
            errorMsg += '2. Revisa los errores en la pestaña "Console"\n';
            errorMsg += '3. Si hay errores de CORS o fetch, prueba:\n';
            errorMsg += '   - Usa el botón "Descargar ZIP" en su lugar\n';
            errorMsg += '   - O descarga el proyecto localmente para editarlo\n\n';
            errorMsg += '📝 NOTA: El Modo Jefe está diseñado para trabajar\n';
            errorMsg += 'localmente. Para editar en producción, considera:\n';
            errorMsg += '   - Clonar el sitio desde Netlify\n';
            errorMsg += '   - Editar localmente\n';
            errorMsg += '   - Subir los cambios nuevamente\n';
        } else {
            errorMsg += '💡 SOLUCIONES:\n';
            errorMsg += '1. Verifica que JSZip esté cargado (recarga la página)\n';
            errorMsg += '2. Verifica tu conexión a internet\n';
            errorMsg += '3. Revisa la consola del navegador (F12)\n';
            errorMsg += '4. Intenta con el botón "Descargar ZIP"\n';
        }
        
        alert(errorMsg);
    }
}


// ============================================
// 4) EVENTOS Y LÓGICA GENERAL DE LA PÁGINA
// ============================================

window.addEventListener('load', function () {
    // Renderizar contenido inicial
    renderContent();
    
    // Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }

    // Menú móvil mejorado
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
    
    function openMobileMenu() {
        if (mobileMenu) {
            mobileMenu.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevenir scroll del body
            // Actualizar iconos
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }
    }
    
    function closeMobileMenu() {
        if (mobileMenu) {
            mobileMenu.classList.add('hidden');
            document.body.style.overflow = ''; // Restaurar scroll
        }
    }
    
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function (e) {
            e.stopPropagation();
            openMobileMenu();
        });
    }
    
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', function (e) {
            e.stopPropagation();
            closeMobileMenu();
        });
    }
    
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', function () {
            closeMobileMenu();
        });
    }
    
    // Cerrar menú al hacer clic en un link
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function () {
            closeMobileMenu();
        });
    });
    
    // Cerrar menú al hacer scroll (opcional)
    let lastScrollTop = 0;
    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (Math.abs(scrollTop - lastScrollTop) > 50 && !mobileMenu.classList.contains('hidden')) {
            closeMobileMenu();
        }
        lastScrollTop = scrollTop;
    }, false);
    
    // Cerrar menú con tecla Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileMenu && !mobileMenu.classList.contains('hidden')) {
            closeMobileMenu();
        }
    });

    // Cerrar barra de anuncio
    const closeAnnouncement = document.getElementById('closeAnnouncement');
    const announcementBar   = document.getElementById('announcementBar');
    if (closeAnnouncement && announcementBar) {
        closeAnnouncement.addEventListener('click', function () {
            announcementBar.style.display = 'none';
        });
    }

    // Filtros de portafolio
    const filterButtons  = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-electric-blue', 'text-white');
                btn.classList.add('bg-white', 'text-gray-700');
            });
            button.classList.remove('bg-white', 'text-gray-700');
            button.classList.add('bg-electric-blue', 'text-white');

            const filterValue = button.getAttribute('data-filter');
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category').includes(filterValue)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // FAQs
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon   = question.querySelector('i');
            if (!answer) return;
            answer.classList.toggle('hidden');
            if (icon) {
                icon.style.transform = answer.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        });
    });

    // Botón test de planes - Abre el chatbot
    const planTestButton = document.getElementById('planTestButton');
    if (planTestButton) {
        planTestButton.addEventListener('click', () => {
            openChatbot();
        });
    }

    // Inicializar chatbot
    initChatbot();

    // Formulario de contacto - Redirige a WhatsApp
    // ============================================
    // CONFIGURACIÓN: Número de WhatsApp (editar aquí)
    const WHATSAPP_NUMBER = "5493804561541"; // Número completo sin + ni espacios
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const formData = new FormData(contactForm);
            const name = formData.get('name') || contactForm.querySelector('#name')?.value || '';
            const company = formData.get('company') || contactForm.querySelector('#company')?.value || '';
            const service = formData.get('service') || contactForm.querySelector('#service')?.value || '';
            const email = formData.get('email') || contactForm.querySelector('#email')?.value || '';
            const whatsapp = formData.get('whatsapp') || contactForm.querySelector('#whatsapp')?.value || '';
            const message = formData.get('message') || contactForm.querySelector('#message')?.value || '';
            const budget = formData.get('budget') || contactForm.querySelector('#budget')?.value || '';
            
            // Mapear código de servicio a nombre completo
            const serviceNames = {
                'web': 'Diseño Web Profesional',
                'ia': 'Automatización con IA',
                'redes': 'Gestión de Redes Sociales',
                'publicidad': 'Publicidad Digital',
                'branding': 'Branding e Identidad Visual',
                'video': 'Producción Audiovisual',
                'consultoria': 'Consultoría Digital'
            };
            
            const serviceName = serviceNames[service] || service || 'No especificado';
            
            // Crear mensaje profesional para WhatsApp
            let whatsappMessage = `¡Hola! Me interesa contratar sus servicios.\n\n`;
            whatsappMessage += `📋 *Información del Cliente:*\n`;
            whatsappMessage += `• Nombre: ${name}\n`;
            whatsappMessage += `• Empresa/Negocio: ${company}\n`;
            whatsappMessage += `• Email: ${email}\n`;
            whatsappMessage += `• WhatsApp: ${whatsapp}\n\n`;
            whatsappMessage += `🎯 *Servicio de Interés:*\n`;
            whatsappMessage += `${serviceName}\n\n`;
            
            if (budget) {
                whatsappMessage += `💰 *Presupuesto aproximado:* ${budget}\n\n`;
            }
            
            if (message) {
                whatsappMessage += `💬 *Mensaje adicional:*\n${message}\n\n`;
            }
            
            whatsappMessage += `_Este mensaje fue enviado desde el formulario de contacto de CR Digital._`;
            
            // Codificar mensaje para URL
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // Redirigir a WhatsApp
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    // Modo oscuro - DESHABILITADO
    // const themeSwitcher = document.getElementById('themeSwitcher');
    // const themeIcon     = document.getElementById('themeIcon');
    // if (themeSwitcher && themeIcon) {
    //     themeSwitcher.addEventListener('click', () => {
    //         document.body.classList.toggle('dark-mode');
    //         themeIcon.setAttribute('data-lucide', document.body.classList.contains('dark-mode') ? 'sun' : 'moon');
    //         if (typeof lucide !== 'undefined') {
    //             lucide.createIcons();
    //         }
    //     });
    // }

    // Scroll suave para links con "#"
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });

            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });

    // Pintar contenido inicial
    renderContent();

    // Inicializar Swiper para el carrusel de servicios
    setTimeout(() => {
        if (typeof Swiper !== 'undefined') {
            const servicesSwiper = new Swiper('.services-swiper', {
                slidesPerView: 1,
                spaceBetween: 24,
                loop: true,
                centeredSlides: false,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                    dynamicBullets: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 24,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                    },
                    1280: {
                        slidesPerView: 3,
                        spaceBetween: 32,
                    },
                },
                on: {
                    init: function () {
                        // Refrescar iconos de Lucide al inicializar
                        if (typeof lucide !== 'undefined') {
                            setTimeout(() => {
                                lucide.createIcons();
                            }, 100);
                        }
                    },
                    slideChange: function () {
                        // Refrescar iconos de Lucide al cambiar de slide
                        if (typeof lucide !== 'undefined') {
                            setTimeout(() => {
                                lucide.createIcons();
                            }, 100);
                        }
                    }
                }
            });
        }
    }, 500);

    // Guardar DB cada 2 segundos por seguridad
    setInterval(saveDB, 2000);
});

// Eventos específicos del panel admin (cuando el DOM está listo)
document.addEventListener('DOMContentLoaded', () => {
    // Botones del panel
    document.getElementById('add-whyus-btn')?.addEventListener('click', addWhyUs);
    document.getElementById('add-tool-btn')?.addEventListener('click', addTool);
    // Event listeners del admin panel - ELIMINADOS (ya no existe el panel)

    // Inputs que se actualizan en vivo (marca, hero, stats, contacto)
    const simpleBind = (id, updater) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', function () {
            updater(this.value);
            renderContent();
            saveDB();
        });
    };

    simpleBind('input-brand',        val => db.brand = val);
    simpleBind('input-logo-url',     val => db.logoUrl = val);
    simpleBind('input-announcement-text', val => {
        if (!db.announcement) db.announcement = {};
        db.announcement.text = val;
    });
    simpleBind('input-announcement-link', val => {
        if (!db.announcement) db.announcement = {};
        db.announcement.linkText = val;
    });
    
    const announcementVisibleEl = document.getElementById('input-announcement-visible');
    if (announcementVisibleEl) {
        announcementVisibleEl.addEventListener('change', function() {
            if (!db.announcement) db.announcement = {};
            db.announcement.visible = this.checked;
            renderContent();
            saveDB();
        });
    }
    
    simpleBind('input-header-button', val => {
        if (!db.headerButton) db.headerButton = {};
        db.headerButton.text = val;
    });
    
    simpleBind('input-header-button-link', val => {
        if (!db.headerButton) db.headerButton = {};
        db.headerButton.link = val;
    });
    
    simpleBind('input-hero-title',   val => db.hero.title = val);
    simpleBind('input-hero-subtitle',val => db.hero.subtitle = val);
    simpleBind('input-hero-title-2', val => db.hero.title2 = val);
    simpleBind('input-hero-description', val => db.hero.description = val);
    simpleBind('input-hero-cta-1',   val => db.hero.cta1 = val);
    simpleBind('input-hero-cta-2',   val => db.hero.cta2 = val);
    
    // NUEVO: Bind para contenido derecho del hero
    const heroRightTypeEl = document.getElementById('input-hero-right-type');
    const heroMediaStyleControls = document.getElementById('hero-media-style-controls');
    
    if (heroRightTypeEl) {
        heroRightTypeEl.addEventListener('change', function() {
            db.hero.rightContentType = this.value;
            // Mostrar/ocultar controles de estilo según el tipo
            if (heroMediaStyleControls) {
                if (this.value === "video" || this.value === "image") {
                    heroMediaStyleControls.classList.remove('hidden');
                } else {
                    heroMediaStyleControls.classList.add('hidden');
                }
            }
            renderContent();
            saveDB();
        });
    }
    
    simpleBind('input-hero-right-media-url', val => {
        db.hero.rightMediaUrl = val;
        renderContent();
        saveDB();
    });
    
    // NUEVO: Bind para estilos de media (tamaño y encuadre)
    if (!db.hero.rightMediaStyle) {
        db.hero.rightMediaStyle = {
            width: "100%",
            height: "auto",
            objectFit: "cover",
            objectPosition: "center"
        };
    }
    
    simpleBind('input-hero-media-width', val => {
        if (!db.hero.rightMediaStyle) db.hero.rightMediaStyle = {};
        db.hero.rightMediaStyle.width = val || "100%";
        renderContent();
        saveDB();
    });
    
    simpleBind('input-hero-media-height', val => {
        if (!db.hero.rightMediaStyle) db.hero.rightMediaStyle = {};
        db.hero.rightMediaStyle.height = val || "auto";
        renderContent();
        saveDB();
    });
    
    const heroMediaObjectFitEl = document.getElementById('input-hero-media-object-fit');
    if (heroMediaObjectFitEl) {
        heroMediaObjectFitEl.addEventListener('change', function() {
            if (!db.hero.rightMediaStyle) db.hero.rightMediaStyle = {};
            db.hero.rightMediaStyle.objectFit = this.value;
            renderContent();
            saveDB();
        });
    }
    
    simpleBind('input-hero-media-object-position', val => {
        if (!db.hero.rightMediaStyle) db.hero.rightMediaStyle = {};
        db.hero.rightMediaStyle.objectPosition = val || "center";
        renderContent();
        saveDB();
    });
    
    // NUEVO: Bind para banner superior (arriba del título)
    if (!db.hero.topBannerType) {
        db.hero.topBannerType = "none";
    }
    if (!db.hero.topBannerUrl) {
        db.hero.topBannerUrl = "";
    }
    if (!db.hero.topBannerStyle) {
        db.hero.topBannerStyle = {
            width: "100%",
            height: "300px",
            objectFit: "cover",
            objectPosition: "center"
        };
    }
    
    const heroTopBannerTypeEl = document.getElementById('input-hero-top-banner-type');
    const heroTopBannerStyleControls = document.getElementById('hero-top-banner-style-controls');
    
    if (heroTopBannerTypeEl) {
        heroTopBannerTypeEl.addEventListener('change', function() {
            db.hero.topBannerType = this.value;
            // Mostrar/ocultar controles de estilo según el tipo
            if (heroTopBannerStyleControls) {
                if (this.value === "video" || this.value === "image") {
                    heroTopBannerStyleControls.classList.remove('hidden');
                } else {
                    heroTopBannerStyleControls.classList.add('hidden');
                }
            }
            renderContent();
            saveDB();
        });
    }
    
    simpleBind('input-hero-top-banner-url', val => {
        db.hero.topBannerUrl = val;
        renderContent();
        saveDB();
    });
    
    simpleBind('input-hero-top-banner-width', val => {
        if (!db.hero.topBannerStyle) db.hero.topBannerStyle = {};
        db.hero.topBannerStyle.width = val || "100%";
        renderContent();
        saveDB();
    });
    
    simpleBind('input-hero-top-banner-height', val => {
        if (!db.hero.topBannerStyle) db.hero.topBannerStyle = {};
        db.hero.topBannerStyle.height = val || "300px";
        renderContent();
        saveDB();
    });
    
    const heroTopBannerObjectFitEl = document.getElementById('input-hero-top-banner-object-fit');
    if (heroTopBannerObjectFitEl) {
        heroTopBannerObjectFitEl.addEventListener('change', function() {
            if (!db.hero.topBannerStyle) db.hero.topBannerStyle = {};
            db.hero.topBannerStyle.objectFit = this.value;
            renderContent();
            saveDB();
        });
    }
    
    simpleBind('input-hero-top-banner-object-position', val => {
        if (!db.hero.topBannerStyle) db.hero.topBannerStyle = {};
        db.hero.topBannerStyle.objectPosition = val || "center";
        renderContent();
        saveDB();
    });
    
    // NUEVO: Bind para estadísticas del hero
    if (!db.hero.stats) {
        db.hero.stats = [
            { value: "+50", label: "Clientes Satisfechos" },
            { value: "+150%", label: "ROI Promedio" }
        ];
    }
    
    simpleBind('input-hero-stat-1-value', val => {
        if (!db.hero.stats[0]) db.hero.stats[0] = {};
        db.hero.stats[0].value = val;
        renderContent();
        saveDB();
    });
    
    simpleBind('input-hero-stat-1-label', val => {
        if (!db.hero.stats[0]) db.hero.stats[0] = {};
        db.hero.stats[0].label = val;
        renderContent();
        saveDB();
    });
    
    simpleBind('input-hero-stat-2-value', val => {
        if (!db.hero.stats[1]) db.hero.stats[1] = {};
        db.hero.stats[1].value = val;
        renderContent();
        saveDB();
    });
    
    simpleBind('input-hero-stat-2-label', val => {
        if (!db.hero.stats[1]) db.hero.stats[1] = {};
        db.hero.stats[1].label = val;
        renderContent();
        saveDB();
    });

    simpleBind('input-stat-1', val => db.stats[0] = val);
    simpleBind('input-stat-2', val => db.stats[1] = val);
    simpleBind('input-stat-3', val => db.stats[2] = val);
    simpleBind('input-stat-4', val => db.stats[3] = val);

    simpleBind('input-whatsapp', val => {
        db.contact.whatsapp = val;
        updateContactLinks();
    });
    simpleBind('input-email',    val => db.contact.email    = val);
    simpleBind('input-address',  val => db.contact.address  = val);
    simpleBind('input-whatsapp-link', val => {
        db.contact.whatsappLink = val;
        updateContactLinks();
    });
    simpleBind('input-maps-link', val => {
        db.contact.googleMapsLink = val;
        updateContactLinks();
    });
    simpleBind('input-calendly-link', val => {
        db.contact.calendlyLink = val;
        updateContactLinks();
    });
    simpleBind('input-form-link', val => {
        db.contact.formLink = val;
        updateContactLinks();
    });
    
    // Blog toggle
    const blogVisibleEl = document.getElementById('input-blog-visible');
    if (blogVisibleEl) {
        blogVisibleEl.addEventListener('change', function() {
            if (!db.blog) db.blog = {};
            db.blog.visible = this.checked;
            toggleBlogSection();
            saveDB();
        });
    }
    
    // Guarantee
    const guaranteeVisibleEl = document.getElementById('input-guarantee-visible');
    if (guaranteeVisibleEl) {
        guaranteeVisibleEl.addEventListener('change', function() {
            if (!db.guarantee) db.guarantee = {};
            db.guarantee.visible = this.checked;
            renderGuarantee();
            saveDB();
        });
    }
    
    simpleBind('input-guarantee-title', val => {
        if (!db.guarantee) db.guarantee = {};
        db.guarantee.title = val;
        renderGuarantee();
    });
    
    simpleBind('input-guarantee-description', val => {
        if (!db.guarantee) db.guarantee = {};
        db.guarantee.description = val;
        renderGuarantee();
    });
    
    // Testimonials rating
    simpleBind('input-testimonials-rating', val => {
        if (!db.testimonialsRating) db.testimonialsRating = {};
        db.testimonialsRating.value = val;
        renderTestimonialsRating();
    });
    
    simpleBind('input-testimonials-google-link', val => {
        if (!db.testimonialsRating) db.testimonialsRating = {};
        db.testimonialsRating.googleLink = val;
        renderTestimonialsRating();
    });
});

// ============================================
// CHATBOT ASESOR IA
// ============================================

let chatbotState = {
    currentStep: 0,
    answers: {
        objetivo: null,
        presupuesto: null,
        etapa: null
    }
};

const chatbotQuestions = [
    {
        question: "¿Cuál es tu principal objetivo con nuestra agencia?",
        options: [
            { text: "Aumentar ventas y conversiones", value: "ventas" },
            { text: "Mejorar imagen de marca", value: "imagen" },
            { text: "Ahorrar tiempo con automatización", value: "ahorro" }
        ]
    },
    {
        question: "¿Cuál es tu presupuesto disponible?",
        options: [
            { text: "Inversión fuerte y continua", value: "fuerte" },
            { text: "Presupuesto limitado", value: "limitado" },
            { text: "Pago único para proyecto", value: "unico" }
        ]
    },
    {
        question: "¿En qué etapa está tu negocio?",
        options: [
            { text: "Idea o emprendimiento nuevo", value: "idea" },
            { text: "En crecimiento", value: "crecimiento" },
            { text: "Empresa consolidada", value: "consolidado" }
        ]
    }
];

function initChatbot() {
    const closeBtn = document.getElementById('closeChatbot');
    const overlay = document.querySelector('.chatbot-overlay');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeChatbot);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeChatbot);
    }
    
    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('chatbotModal');
            if (modal && !modal.classList.contains('hidden')) {
                closeChatbot();
            }
        }
    });
}

function openChatbot() {
    const modal = document.getElementById('chatbotModal');
    if (!modal) return;
    
    // Reiniciar estado
    chatbotState = {
        currentStep: 0,
        answers: {
            objetivo: null,
            presupuesto: null,
            etapa: null
        }
    };
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Iniciar conversación
    setTimeout(() => {
        showWelcomeMessage();
    }, 300);
}

function closeChatbot() {
    const modal = document.getElementById('chatbotModal');
    if (!modal) return;
    
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    
    // Limpiar mensajes
    const messagesContainer = document.getElementById('chatbotMessages');
    const optionsContainer = document.getElementById('chatbotOptions');
    if (messagesContainer) messagesContainer.innerHTML = '';
    if (optionsContainer) optionsContainer.innerHTML = '';
}

function showWelcomeMessage() {
    addBotMessage("¡Hola! 👋 Soy tu Asesor IA. Te ayudo a encontrar el plan perfecto para tu negocio. ¿Empezamos?");
    
    setTimeout(() => {
        showQuestion(0);
    }, 1500);
}

function showQuestion(stepIndex) {
    if (stepIndex >= chatbotQuestions.length) {
        showRecommendation();
        return;
    }
    
    const question = chatbotQuestions[stepIndex];
    addBotMessage(question.question);
    
    setTimeout(() => {
        showOptions(question.options, stepIndex);
    }, 1000);
}

function showOptions(options, stepIndex) {
    const optionsContainer = document.getElementById('chatbotOptions');
    if (!optionsContainer) return;
    
    optionsContainer.innerHTML = '';
    
    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'chatbot-option-btn';
        btn.textContent = option.text;
        btn.addEventListener('click', () => {
            selectOption(option.value, stepIndex);
        });
        optionsContainer.appendChild(btn);
    });
}

function selectOption(value, stepIndex) {
    const stepKeys = ['objetivo', 'presupuesto', 'etapa'];
    if (stepIndex >= 0 && stepIndex < stepKeys.length) {
        chatbotState.answers[stepKeys[stepIndex]] = value;
    }
    
    // Mostrar respuesta del usuario
    const optionText = chatbotQuestions[stepIndex]?.options?.find(opt => opt.value === value)?.text || 'Opción seleccionada';
    addUserMessage(optionText);
    
    // Ocultar opciones
    const optionsContainer = document.getElementById('chatbotOptions');
    if (optionsContainer) optionsContainer.innerHTML = '';
    
    // Mostrar "escribiendo..."
    showTyping();
    
    // Siguiente pregunta después de un delay
    setTimeout(() => {
        hideTyping();
        chatbotState.currentStep = stepIndex + 1;
        showQuestion(chatbotState.currentStep);
    }, 1500);
}

function showRecommendation() {
    const plan = calculatePlan();
    
    if (!plan || !plan.name) {
        addBotMessage("Lo siento, hubo un error al calcular tu plan recomendado. Por favor, intenta nuevamente.");
        return;
    }
    
    let message = `¡Perfecto! Basado en tus respuestas, te recomiendo el plan **${plan.name}**. `;
    message += plan.reason || "Este plan se adapta perfectamente a tus necesidades.";
    
    addBotMessage(message);
    
    setTimeout(() => {
        showResultButton(plan.name);
    }, 2000);
}

function calculatePlan() {
    const { objetivo, presupuesto, etapa } = chatbotState.answers;
    
    // Validar que tengamos respuestas
    if (!objetivo || !presupuesto || !etapa) {
        return { name: "EMPRENDEDOR", reason: "Basado en tus respuestas, te recomendamos comenzar con este plan." };
    }
    
    // Lógica de recomendación
    let planName = "EMPRENDEDOR";
    let reason = "Es ideal para comenzar tu presencia digital con un presupuesto accesible.";
    
    // Si tiene presupuesto fuerte Y está consolidado O en crecimiento
    if ((presupuesto === "fuerte" || presupuesto === "unico") && (etapa === "consolidado" || etapa === "crecimiento")) {
        planName = "ENTERPRISE";
        reason = "Tu negocio necesita soluciones completas y personalizadas. Este plan incluye todo lo necesario para escalar.";
    }
    // Si está en crecimiento O tiene presupuesto medio
    else if (etapa === "crecimiento" || (presupuesto !== "limitado" && objetivo !== "ahorro")) {
        planName = "PROFESIONAL";
        reason = "Perfecto para negocios en crecimiento que buscan resultados profesionales sin comprometer el presupuesto.";
    }
    
    return { name: planName, reason };
}

function showResultButton(planName) {
    const optionsContainer = document.getElementById('chatbotOptions');
    if (!optionsContainer) return;
    
    const btn = document.createElement('button');
    btn.className = 'chatbot-result-btn';
    btn.innerHTML = `<i data-lucide="calendar" class="w-4 h-4 inline mr-2"></i> Agendar consulta para plan ${planName}`;
    btn.addEventListener('click', () => {
        closeChatbot();
        // Scroll a contacto
        const contactoSection = document.getElementById('contacto');
        if (contactoSection) {
            window.scrollTo({
                top: contactoSection.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
    
    optionsContainer.appendChild(btn);
    
    // Reiniciar iconos
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function addBotMessage(text) {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chatbot-message bot';
    
    messageDiv.innerHTML = `
        <div class="chatbot-message-avatar">
            <i data-lucide="bot" class="w-5 h-5"></i>
        </div>
        <div class="chatbot-message-content">${text}</div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Reiniciar iconos
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function addUserMessage(text) {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chatbot-message user';
    
    // Escapar HTML para prevenir XSS
    const safeText = (text || '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    
    messageDiv.innerHTML = `
        <div class="chatbot-message-content">${safeText}</div>
        <div class="chatbot-message-avatar">
            <i data-lucide="user" class="w-5 h-5"></i>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Reiniciar iconos
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function showTyping() {
    const typingContainer = document.getElementById('chatbotTyping');
    if (typingContainer) {
        typingContainer.style.display = 'block';
    }
}

function hideTyping() {
    const typingContainer = document.getElementById('chatbotTyping');
    if (typingContainer) {
        typingContainer.style.display = 'none';
    }
}

// ============================================
// BOTÓN FLOTANTE DE WHATSAPP
// ============================================

function initWhatsAppButton() {
    const whatsappButton = document.querySelector('.whatsapp-float');
    if (!whatsappButton) return;
    
    // Obtener el número de WhatsApp desde localStorage
    const contactData = JSON.parse(localStorage.getItem('contactData')) || {};
    const whatsappLink = contactData.whatsappLink || 'https://wa.me/5493804561541';
    
    // Actualizar el enlace
    whatsappButton.href = whatsappLink;
    
    // Agregar efecto de partículas al hacer hover
    whatsappButton.addEventListener('mouseenter', function() {
        createWhatsAppParticles(this);
    });
    
    // Analytics opcional
    whatsappButton.addEventListener('click', function() {
        console.log('WhatsApp button clicked');
        // Aquí puedes agregar tracking de Google Analytics si lo tienes
        // gtag('event', 'whatsapp_click', { 'event_category': 'contact' });
    });
}

function createWhatsAppParticles(button) {
    const particleCount = 6;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'linear-gradient(135deg, #25D366, #00D9FF)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9998';
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 2;
        const rect = button.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;
        
        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        
        document.body.appendChild(particle);
        
        let distance = 0;
        const maxDistance = 50;
        const animationInterval = setInterval(() => {
            distance += velocity;
            if (distance > maxDistance) {
                clearInterval(animationInterval);
                particle.remove();
                return;
            }
            
            const x = startX + Math.cos(angle) * distance;
            const y = startY + Math.sin(angle) * distance;
            const opacity = 1 - (distance / maxDistance);
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = opacity;
        }, 16);
    }
}

// Inicializar el botón cuando se carga la página
document.addEventListener('DOMContentLoaded', initWhatsAppButton);

