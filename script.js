/* 
    FUTURETECH INTERACTIVE LOGIC
    Custom Cursor, Scroll Reveal, Tab Switching
*/

document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initScrollReveal();
    initTabs();
    initSmoothScroll();
    initI18n();
    initBuilder();
    initVoidMode();
    initMonitor();
    initMouseShowcase();
});

/**
 * Custom Cursor Logic
 */
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const blur = document.getElementById('cursor-blur');

    document.addEventListener('mousemove', (e) => {
        const { clientX: x, clientY: y } = e;
        
        cursor.style.left = x + 'px';
        cursor.style.top = y + 'px';
        
        blur.style.left = x + 'px';
        blur.style.top = y + 'px';
    });

    // Hover effects for interactive elements
    const interactables = document.querySelectorAll('a, button, .glass-card, .tab-btn');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(3)';
            cursor.style.background = 'transparent';
            cursor.style.border = '1px solid var(--clr-secondary)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'var(--clr-secondary)';
            cursor.style.border = 'none';
        });
    });
}

/**
 * Scroll Reveal Animation logic using Intersection Observer
 */
function initScrollReveal() {
    const reveals = document.querySelectorAll('[data-reveal]');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Reveal once
            }
        });
    }, observerOptions);

    reveals.forEach(el => revealObserver.observe(el));
}

/**
 * Specs Tab Switching logic
 */
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const pcSpecs = document.getElementById('pc-specs');
    const mouseSpecs = document.getElementById('mouse-specs');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tab = btn.getAttribute('data-tab');
            if (tab === 'pc') {
                pcSpecs.style.display = 'block';
                mouseSpecs.style.display = 'none';
                setTimeout(() => {
                    pcSpecs.style.opacity = '1';
                }, 10);
            } else {
                pcSpecs.style.display = 'none';
                mouseSpecs.style.display = 'block';
                setTimeout(() => {
                    mouseSpecs.style.opacity = '1';
                }, 10);
            }
        });
    });
}

/**
 * Smooth internal navigation
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Parallax effect for multiple elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax for floating images
    const floatingImgs = document.querySelectorAll('.floating-img');
    floatingImgs.forEach(img => {
        const speed = 0.5;
        img.style.transform = `translateY(${scrolled * speed * -0.1}px)`;
    });

    // Parallax for sections
    const parallaxSections = document.querySelectorAll('.shadow-bg');
    parallaxSections.forEach(section => {
        const speed = 0.2;
        section.style.backgroundPositionY = (scrolled * speed) + 'px';
    });
});

/**
 * Handle form submission
 */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Message Sent!';
        btn.style.background = 'var(--clr-secondary)';
        btn.style.color = 'var(--clr-bg)';
        
        contactForm.reset();
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = 'var(--grad-primary)';
            btn.style.color = '#fff';
        }, 3000);
    });
}

/**
 * Internationalization (i18n) Logic
 */
const translations = {
    en: {
        nav_home: "Home",
        nav_pc: "PC",
        nav_gallery: "Gallery",
        nav_mouse: "Mouse",
        nav_monitor: "Monitor",
        nav_eco: "Eco-System",
        nav_builder: "Builder",
        nav_specs: "Specs",
        nav_contact: "Contact",
        order_now: "Order Now",
        hero_title: "Next Generation Performance",
        hero_subtitle: "Engineering the future of computing and precision control. Experience power without compromise.",
        btn_explore_pc: "Explore PC",
        btn_explore_mouse: "Explore Mouse",
        scroll_explore: "Scroll to Explore",
        pc_title: "The Core Lineup",
        pc_subtitle: "A machine for every ambition. Choose your weapon.",
        model_nexus_desc: "The ultimate all-rounder for professionals and gamers alike.",
        model_quantum_desc: "Engineered for heavy computation, AI training, and 3D rendering.",
        model_void_desc: "Minimalist design, maximum power. The stealthiest rig in the galaxy.",
        nexus_details_title: "Nexus Pro: Deep Dive",
        quantum_dive_title: "Quantum X: Workstation Power",
        quantum_dive_subtitle: "The absolute pinnacle for AI, Rendering, and Science.",
        part_cpu: "64-Core CPU",
        part_gpu: "Dual AI GPU",
        part_ram: "ECC Memory",
        part_psu: "1600W Power",
        feat_ai_title: "AI Acceleration",
        feat_ai_desc: "Dedicated tensor cores for neural engine optimization.",
        feat_render_title: "Infinite Rendering",
        feat_render_desc: "Hybrid ray-tracing cores for photorealistic 3D visualization.",
        feat_data_title: "Massive Data",
        feat_data_desc: "High-bandwidth ECC memory for mission-critical reliability.",
        feat_cpu_title: "Quantum Processors",
        feat_cpu_desc: "Powered by the latest multi-threaded architecture for seamless multitasking.",
        feat_cool_title: "Cryo-Liquid Cooling",
        feat_cool_desc: "Advanced thermal management system ensuring peak performance.",
        feat_rgb_title: "Dynamic RGB Sync",
        feat_rgb_desc: "Million-color palette with reactive lighting.",
        showcase_title: "Industrial Elegance",
        showcase_desc: "A chassis forged from aerospace-grade aluminum and tempered glass.",
        mouse_title: "The Tool: Velocity M1",
        mouse_subtitle: "Precision is not a luxury, it's a requirement.",
        mouse_details: "View Mouse Details",
        eco_title: "The Integrated Core",
        eco_desc: "Unlock the full potential with our synchronized hardware ecosystem.",
        reviews_title: "Community Feedback",
        specs_title: "Technical Specifications",
        builder_title: "Build Your Nexus Pro",
        void_showcase_title: "Void Elite: Silent Power",
        void_showcase_subtitle: "Absolute silence. Absolute stealth. The hidden predator.",
        void_mode_title: "Engage Void Mode",
        void_mode_desc: "Silence all RGB and overclock the sub-zero cooling system.",
        btn_void_on: "Enter The Void",
        btn_void_off: "Restore Balance",
        feat_silent_title: "0dB Technology",
        feat_silent_desc: "Next-gen fans that stop completely under light loads.",
        feat_stealth_title: "Radar-Absorb",
        feat_stealth_desc: "Matte-black finish that reflects zero light for maximum stealth.",
        feat_nano_title: "Nano Cooled",
        feat_nano_desc: "Liquid-metal thermal interfaces for extreme heat dissipation.",
        builder_subtitle: "Custom forge your machine. Performance tailored to your vision.",
        build_color: "Chassis Glow",
        build_gpu: "Graphics Engine",
        build_ram: "Memory (DDR5)",
        build_storage: "Storage (NVMe Gen5)",
        order_custom: "Order Custom Rig",
        monitor_title: "Apex Vision: 8K OLED",
        monitor_subtitle: "The window to another reality. Pure speed meets pure color.",
        display_mode: "Display Profiles",
        monitor_brief: "Experience 1.07 billion colors with an ultra-fast 0.03ms GtG response time.",
        feat_panel_title: "8K Nano-OLED",
        feat_panel_desc: "True black levels and infinite contrast ratio for unparalleled immersion.",
        feat_hz_title: "360Hz Refresh",
        feat_hz_desc: "Ultra-responsive performance for the most competitive environments.",
        feat_curve_title: "1000R Curve",
        feat_curve_desc: "Perfectly matches the human eye's natural curvature.",
        dpi_sim_title: "DPI Engine Simulation",
        dpi_sim_desc: "Adjust the slider to feel the precision of our optical sensor.",
        weight_title: "Weight Tuning",
        total_weight: "Total Weight:",
        contact_title: "Get In Touch",
        contact_desc: "Ready to upgrade your station? Contact our specialist team.",
        btn_send: "Send Message"
    },
    uz: {
        nav_home: "Asosiy",
        nav_pc: "Kompyuter",
        nav_gallery: "Galereya",
        nav_mouse: "Sichqoncha",
        nav_monitor: "Monitor",
        nav_eco: "Ekosistema",
        nav_builder: "Konstruktor",
        nav_specs: "Xarakteristikalar",
        nav_contact: "Aloqa",
        order_now: "Buyurtma berish",
        hero_title: "Keyingi Avlod Unumdorligi",
        hero_subtitle: "Hisoblash va aniq boshqaruv kelajagini loyihalash. Murosasiz quvvatni his eting.",
        btn_explore_pc: "Kompyuterni ko'rish",
        btn_explore_mouse: "Sichqonchani ko'rish",
        scroll_explore: "O'rganish uchun aylantiring",
        pc_title: "Asosiy Safimiz",
        pc_subtitle: "Har bir ambitsiya uchun mashina. O'z qurolingizni tanlang.",
        model_nexus_desc: "Professionallar va geymerlar uchun eng yaxshi universal tanlov.",
        model_quantum_desc: "Og'ir hisob-kitoblar, sun'iy intellekt va 3D renderlash uchun ishlab chiqilgan.",
        model_void_desc: "Minimalist dizayn, maksimal quvvat. Galaktikadagi eng maxfiy tizim.",
        nexus_details_title: "Nexus Pro: Chuqur Tahlil",
        quantum_dive_title: "Quantum X: Ish Stansiyasi Quvvati",
        quantum_dive_subtitle: "Sun'iy Intellekt, Renderlash va Fan uchun mutlaq cho'qqi.",
        part_cpu: "64-Yadroli CPU",
        part_gpu: "Ikki tomonlama AI GPU",
        part_ram: "ECC Xotira",
        part_psu: "1600Vt Quvvat",
        feat_ai_title: "AI Tezlashuvi",
        feat_ai_desc: "Neyron dvigatelini optimallashtirish uchun maxsus tensor yadrolari.",
        feat_render_title: "Cheksiz Renderlash",
        feat_render_desc: "Gibrid nurli kuzatuv yadrolari.",
        feat_data_title: "Massiv Ma'lumotlar",
        feat_data_desc: "Missiya uchun muhim ishonchlilikka ega yuqori o'tkazuvchanlikdagi ECC xotirasi.",
        feat_cpu_title: "Kvant Protsessorlari",
        feat_cpu_desc: "Uzluksiz ko'p vazifali ishlash uchun eng yangi arxitektura.",
        feat_cool_title: "Krio-Suyuqlik Sovutish",
        feat_cool_desc: "Eng yuqori unumdorlikni ta'minlovchi ilg'or issiqlik boshqaruvi.",
        feat_rgb_title: "Dinamik RGB Sinxronlash",
        feat_rgb_desc: "Reaktiv yoritishga ega million rangli palitra.",
        showcase_title: "Sanoat nafisligi",
        showcase_desc: "Aerokosmik alyuminiy va to'q shishadan ishlangan korpus.",
        mouse_title: "Asbob: Velocity M1",
        mouse_subtitle: "Aniqlik bu hashamat emas, bu talab.",
        mouse_details: "Sichqoncha tafsilotlari",
        eco_title: "Integratsiyalashgan Yadrolar",
        eco_desc: "Sinxronlashtirilgan apparat ekosistemamiz bilan to'liq imkoniyatlarni oching.",
        reviews_title: "Jamiyat Fikri",
        specs_title: "Texnik Xarakteristikalar",
        builder_title: "Nexus Pro ni Yarating",
        void_showcase_title: "Void Elite: Sokin Quvvat",
        void_showcase_subtitle: "Mutlaq sukunat. Mutlaq maxfiylik. Yashirin yirtqich.",
        void_mode_title: "Void Rejimini Yoqing",
        void_mode_desc: "Barcha RGB-ni o'chiring va sub-nol sovutish tizimini kuchaytiring.",
        btn_void_on: "Voidga Kiring",
        btn_void_off: "Balansni Tiklang",
        feat_silent_title: "0dB Texnologiyasi",
        feat_silent_desc: "Yengil yuklarda butunlay to'xtaydigan keyingi avlod fanatlari.",
        feat_stealth_title: "Radar-Yutilish",
        feat_stealth_desc: "Maksimal maxfiylik uchun nol yorug'likni qaytaradigan mot-qora qoplama.",
        feat_nano_title: "Nano Sovutilgan",
        feat_nano_desc: "Ekstremal issiqlik tarqalishi uchun suyuq metall termal interfeyslar.",
        builder_subtitle: "Mashinangizni maxsus shakllantiring. Unumdorlik sizning tasavvuringizga moslangan.",
        build_color: "Korpus nuri",
        build_gpu: "Grafika Dvigateli",
        build_ram: "Xotira (DDR5)",
        build_storage: "Xotira Qurilmasi",
        order_custom: "Maxsus Rigga Buyurtma Berish",
        monitor_title: "Apex Vision: 8K OLED",
        monitor_subtitle: "Boshqa voqelikka deraza. Sof tezlik sof rang bilan uchrashadi.",
        display_mode: "Ekran Profillari",
        monitor_brief: "Ultra-tezkor 0.03ms GtG javob vaqti bilan 1,07 milliard rangni his qiling.",
        feat_panel_title: "8K Nano-OLED",
        feat_panel_desc: "Tengsiz suvga cho'mish uchun haqiqiy qora darajalar va cheksiz kontrast nisbati.",
        feat_hz_title: "360 Gts Yangilanish",
        feat_hz_desc: "Eng raqobatbardosh muhitlar uchun ultra-javobgar ishlash.",
        feat_curve_title: "1000R Egri",
        feat_curve_desc: "Inson ko'zining tabiiy egriligiga mukammal darajada mos keladi.",
        dpi_sim_title: "DPI Dvigateli Simulyatsiyasi",
        dpi_sim_desc: "Optik sensorimizning aniqligini his qilish uchun slayderni sozlang.",
        weight_title: "Vaznni Sozlash",
        total_weight: "Umumiy vazn:",
        contact_title: "Bog'lanish",
        contact_desc: "Stantsiyangizni yangilashga tayyormisiz? Mutaxassislarimiz bilan bog'laning.",
        btn_send: "Xabar yuborish"
    }
};

function initI18n() {
    const langBtns = document.querySelectorAll('.lang-btn');
    let currentLang = localStorage.getItem('futuretech_lang') || 'en';

    updateUI(currentLang);

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentLang = btn.getAttribute('data-lang');
            localStorage.setItem('futuretech_lang', currentLang);
            updateUI(currentLang);
        });
    });
}

function updateUI(lang) {
    // Update buttons state
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Update all translatable elements
    document.querySelectorAll('.i18n').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Handle inputs/placeholders if any
    document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
        // Simple mapping for demonstration
        if (input.placeholder === 'Your Name' || input.placeholder === 'Ismingiz') {
            input.placeholder = lang === 'en' ? 'Your Name' : 'Ismingiz';
        }
        if (input.placeholder === 'Your Email' || input.placeholder === 'Emailingiz') {
            input.placeholder = lang === 'en' ? 'Your Email' : 'Emailingiz';
        }
        if (input.placeholder === 'Your Message' || input.placeholder === 'Xabaringiz') {
            input.placeholder = lang === 'en' ? 'Your Message' : 'Xabaringiz';
        }
    });
}

/**
 * Nexus Pro Builder Logic
 */
function initBuilder() {
    const colorBtns = document.querySelectorAll('.color-btn');
    const optionBtns = document.querySelectorAll('.option-btn');
    const gpuSelect = document.getElementById('gpu-select');
    const totalPriceEl = document.getElementById('total-price');
    const pcGlow = document.getElementById('pc-glow');
    
    let basePrice = 3499;
    let extraCosts = {
        gpu: 0,
        ram: 0,
        storage: 0
    };

    function updatePrice() {
        const total = basePrice + extraCosts.gpu + extraCosts.ram + extraCosts.storage;
        totalPriceEl.textContent = total;
        
        // Add a small pulse effect to price
        totalPriceEl.classList.add('pulse-anim');
        setTimeout(() => totalPriceEl.classList.remove('pulse-anim'), 300);
    }

    // Color switching
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const color = btn.getAttribute('data-color');
            pcGlow.style.background = `radial-gradient(circle at center, ${color} 0%, transparent 80%)`;
        });
    });

    // Option buttons (RAM & Storage)
    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.parentElement;
            parent.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const price = parseInt(btn.getAttribute('data-price'));
            const type = btn.closest('.control-group').querySelector('h4').getAttribute('data-key');
            
            if (type === 'build_ram') extraCosts.ram = price;
            if (type === 'build_storage') extraCosts.storage = price;
            
            updatePrice();
        });
    });

    // GPU select
    if (gpuSelect) {
        gpuSelect.addEventListener('change', () => {
            extraCosts.gpu = parseInt(gpuSelect.options[gpuSelect.selectedIndex].getAttribute('data-price'));
            updatePrice();
        });
    }
}

/**
 * Void Mode Logic
 */
function initVoidMode() {
    const voidToggle = document.getElementById('void-toggle');
    const voidOnTexts = voidToggle.querySelectorAll('span');
    
    voidToggle.addEventListener('click', () => {
        document.body.classList.toggle('void-mode');
        voidOnTexts.forEach(t => t.classList.toggle('hidden'));
        
        // Save preference
        const isVoid = document.body.classList.contains('void-mode');
        localStorage.setItem('void_mode_active', isVoid);
    });

    // Load preference
    if (localStorage.getItem('void_mode_active') === 'true') {
        document.body.classList.add('void-mode');
        voidOnTexts.forEach(t => t.classList.toggle('hidden'));
    }
}

/**
 * Monitor Logic
 */
function initMonitor() {
    const modeBtns = document.querySelectorAll('.mode-btn');
    const screenVisual = document.getElementById('screen-visual');
    const visualGradient = screenVisual.querySelector('.visual-gradient');

    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const mode = btn.getAttribute('data-mode');
            
            // Reset
            screenVisual.className = 'screen-content';
            visualGradient.style.display = 'block';
            
            if (mode === 'gaming') {
                screenVisual.classList.add('gaming');
                visualGradient.style.display = 'none';
            } else if (mode === 'night') {
                screenVisual.classList.add('night');
            } else {
                // HDR (default)
            }
        });
    });
}

/**
 * Mouse Showcase Logic
 */
function initMouseShowcase() {
    const dpiSlider = document.getElementById('dpi-slider');
    const dpiOutput = document.getElementById('dpi-output');
    const weightSlots = document.querySelectorAll('.weight-slot');
    const currentWeightEl = document.getElementById('current-weight');
    const cursor = document.querySelector('.custom-cursor');

    if (dpiSlider) {
        dpiSlider.addEventListener('input', () => {
            const dpi = dpiSlider.value;
            dpiOutput.textContent = `${dpi} DPI`;
            
            // Influence cursor speed (simulated)
            // We'll use a multiplier based on DPI
            const multiplier = 1 + (dpi - 1600) / 8000;
            // Note: This only works if we change how the cursor follows the mouse
            // For now, let's just add a filter effect or change its size
            cursor.style.transform = `scale(${1 + (dpi/16000)})`;
        });
    }

    weightSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            weightSlots.forEach(s => s.classList.remove('active'));
            slot.classList.add('active');
            
            const extra = parseInt(slot.getAttribute('data-weight'));
            currentWeightEl.textContent = 62 + extra;
        });
    });
}

/**
 * Log session start
 */
console.log('%c FUTURETECH v1.0 ', 'background: #8a2be2; color: #fff; font-weight: bold; padding: 5px; border-radius: 3px;');
console.log('Premium Product Portfolio initialized with advanced glassmorphism and real-time interactive tracking.');
