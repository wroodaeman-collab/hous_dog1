// Advanced Accessibility and Language Features
document.addEventListener('DOMContentLoaded', () => {
    
    // Language Translations
    const translations = {
        ar: {
            home: 'الرئيسية',
            services: 'الخدمات',
            packages: 'الباقات',
            gallery: 'معرض الصور',
            blog: 'المدونة',
            team: 'فريق العمل',
            contact: 'اتصل بنا',
            welcome: 'مرحباً في لوفينغ هومز',
            subtitle: 'فندق الكلاب الفاخر في هونغ كونغ',
            explore: 'استكشف الباقات',
            book: 'احجز الآن'
        },
        en: {
            home: 'Home',
            services: 'Services',
            packages: 'Packages',
            gallery: 'Gallery',
            blog: 'Blog',
            team: 'Team',
            contact: 'Contact',
            welcome: 'Welcome to Loving Homes',
            subtitle: 'Luxury Dog Hotel in Hong Kong',
            explore: 'Explore Packages',
            book: 'Book Now'
        },
        zh: {
            home: '主页',
            services: '服务',
            packages: '套餐',
            gallery: '画廊',
            blog: '博客',
            team: '团队',
            contact: '联系我们',
            welcome: '欢迎来到爱家',
            subtitle: '香港豪华狗狗酒店',
            explore: '探索套餐',
            book: '立即预订'
        },
        fr: {
            home: 'Accueil',
            services: 'Services',
            packages: 'Forfaits',
            gallery: 'Galerie',
            blog: 'Blog',
            team: 'Équipe',
            contact: 'Contact',
            welcome: 'Bienvenue chez Loving Homes',
            subtitle: 'Hôtel de luxe pour chiens à Hong Kong',
            explore: 'Explorer les forfaits',
            book: 'Réserver maintenant'
        }
    };

    let currentLanguage = 'ar';
    let currentFontSize = 'normal';
    let currentImageSize = 'normal';
    let highContrastMode = false;

    // Create Accessibility Controls
    function createAccessibilityControls() {
        const controls = document.createElement('div');
        controls.className = 'accessibility-controls';
        controls.innerHTML = `
            <h4>Accessibility</h4>
            <div class="control-group">
                <label for="font-size">Font Size</label>
                <input type="range" id="font-size" min="1" max="4" value="2">
                <div class="value-display" id="font-size-value">Normal</div>
            </div>
            <div class="control-group">
                <label for="image-size">Image Size</label>
                <input type="range" id="image-size" min="1" max="4" value="2">
                <div class="value-display" id="image-size-value">Normal</div>
            </div>
            <div class="control-group">
                <button id="contrast-toggle">High Contrast</button>
            </div>
            <div class="control-group">
                <button id="reset-accessibility">Reset</button>
            </div>
        `;
        document.body.appendChild(controls);

        // Font Size Control
        const fontSizeSlider = document.getElementById('font-size');
        const fontSizeValue = document.getElementById('font-size-value');
        const fontSizes = ['Small', 'Normal', 'Large', 'X-Large'];
        
        fontSizeSlider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            updateFontSize(value - 1);
            fontSizeValue.textContent = fontSizes[value - 1];
        });

        // Image Size Control
        const imageSizeSlider = document.getElementById('image-size');
        const imageSizeValue = document.getElementById('image-size-value');
        const imageSizes = ['Small', 'Normal', 'Large', 'X-Large'];
        
        imageSizeSlider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            updateImageSize(value - 1);
            imageSizeValue.textContent = imageSizes[value - 1];
        });

        // High Contrast Toggle
        document.getElementById('contrast-toggle').addEventListener('click', toggleHighContrast);

        // Reset Button
        document.getElementById('reset-accessibility').addEventListener('click', resetAccessibility);
    }

    // Create Language Selector
    function createLanguageSelector() {
        const selector = document.createElement('div');
        selector.className = 'language-selector';
        selector.innerHTML = `
            <h4>Language</h4>
            <div class="lang-buttons">
                <button class="lang-btn active" data-lang="ar">العربية</button>
                <button class="lang-btn" data-lang="en">English</button>
                <button class="lang-btn" data-lang="zh">中文</button>
                <button class="lang-btn" data-lang="fr">Français</button>
            </div>
        `;
        document.body.appendChild(selector);

        // Language Button Events
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                changeLanguage(lang);
                
                document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    // Update Font Size
    function updateFontSize(size) {
        const sizeClasses = ['font-size-small', 'font-size-normal', 'font-size-large', 'font-size-xlarge'];
        document.body.classList.remove(...sizeClasses);
        document.body.classList.add(sizeClasses[size]);
        currentFontSize = ['small', 'normal', 'large', 'xlarge'][size];
        localStorage.setItem('fontSize', currentFontSize);
    }

    // Update Image Size
    function updateImageSize(size) {
        const sizeClasses = ['img-size-small', 'img-size-normal', 'img-size-large', 'img-size-xlarge'];
        document.body.classList.remove(...sizeClasses);
        document.body.classList.add(sizeClasses[size]);
        currentImageSize = ['small', 'normal', 'large', 'xlarge'][size];
        localStorage.setItem('imageSize', currentImageSize);
    }

    // Toggle High Contrast
    function toggleHighContrast() {
        highContrastMode = !highContrastMode;
        document.body.classList.toggle('high-contrast');
        localStorage.setItem('highContrast', highContrastMode);
        
        const btn = document.getElementById('contrast-toggle');
        btn.textContent = highContrastMode ? 'Normal Contrast' : 'High Contrast';
    }

    // Reset Accessibility Settings
    function resetAccessibility() {
        updateFontSize(1);
        updateImageSize(1);
        
        if (highContrastMode) {
            toggleHighContrast();
        }
        
        document.getElementById('font-size').value = 2;
        document.getElementById('image-size').value = 2;
        document.getElementById('font-size-value').textContent = 'Normal';
        document.getElementById('image-size-value').textContent = 'Normal';
        
        localStorage.removeItem('fontSize');
        localStorage.removeItem('imageSize');
        localStorage.removeItem('highContrast');
    }

    // Change Language
    function changeLanguage(lang) {
        currentLanguage = lang;
        localStorage.setItem('language', lang);
        
        // Update HTML lang and dir attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Update navigation
        updateNavigation();
        
        // Update page content based on current page
        updatePageContent();
        
        // Update font for non-Arabic languages
        if (lang !== 'ar') {
            document.body.style.fontFamily = 'Arial, sans-serif';
        } else {
            document.body.style.fontFamily = "'Tajawal', sans-serif";
        }
    }

    // Update Navigation
    function updateNavigation() {
        const navLinks = document.querySelectorAll('.nav-menu a');
        const trans = translations[currentLanguage];
        
        if (navLinks.length >= 5) {
            navLinks[0].textContent = trans.home;
            navLinks[1].textContent = trans.services;
            navLinks[2].textContent = trans.packages;
            navLinks[3].textContent = trans.gallery;
            navLinks[4].textContent = trans.contact;
        }
        
        // Update blog and team links if they exist
        const blogLink = document.querySelector('.nav-menu a[href="blog.html"]');
        const teamLink = document.querySelector('.nav-menu a[href="team.html"]');
        
        if (blogLink) blogLink.textContent = trans.blog;
        if (teamLink) teamLink.textContent = trans.team;
    }

    // Update Page Content
    function updatePageContent() {
        const trans = translations[currentLanguage];
        
        // Update hero section if it exists
        const heroTitle = document.querySelector('.hero h1');
        const heroSubtitle = document.querySelector('.hero p');
        const heroButtons = document.querySelectorAll('.hero-buttons a');
        
        if (heroTitle) heroTitle.textContent = trans.welcome;
        if (heroSubtitle) heroSubtitle.textContent = trans.subtitle;
        if (heroButtons[0]) heroButtons[0].textContent = trans.explore;
        if (heroButtons[1]) heroButtons[1].textContent = trans.book;
    }

    // Load Saved Settings
    function loadSavedSettings() {
        // Load language
        const savedLang = localStorage.getItem('language');
        if (savedLang && translations[savedLang]) {
            changeLanguage(savedLang);
            document.querySelector(`.lang-btn[data-lang="${savedLang}"]`).classList.add('active');
        }
        
        // Load font size
        const savedFontSize = localStorage.getItem('fontSize');
        if (savedFontSize) {
            const sizeIndex = ['small', 'normal', 'large', 'xlarge'].indexOf(savedFontSize);
            if (sizeIndex !== -1) {
                updateFontSize(sizeIndex);
                document.getElementById('font-size').value = sizeIndex + 1;
            }
        }
        
        // Load image size
        const savedImageSize = localStorage.getItem('imageSize');
        if (savedImageSize) {
            const sizeIndex = ['small', 'normal', 'large', 'xlarge'].indexOf(savedImageSize);
            if (sizeIndex !== -1) {
                updateImageSize(sizeIndex);
                document.getElementById('image-size').value = sizeIndex + 1;
            }
        }
        
        // Load high contrast
        const savedContrast = localStorage.getItem('highContrast');
        if (savedContrast === 'true') {
            toggleHighContrast();
        }
    }

    // Add Skip to Main Content Link
    function addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.className = 'skip-to-main';
        skipLink.textContent = 'Skip to main content';
        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    // Initialize everything
    createAccessibilityControls();
    createLanguageSelector();
    addSkipLink();
    loadSavedSettings();

    // Keyboard Navigation Enhancement
    document.addEventListener('keydown', (e) => {
        // Alt + A: Toggle accessibility controls
        if (e.altKey && e.key === 'a') {
            e.preventDefault();
            const controls = document.querySelector('.accessibility-controls');
            controls.style.display = controls.style.display === 'none' ? 'block' : 'none';
        }
        
        // Alt + L: Toggle language selector
        if (e.altKey && e.key === 'l') {
            e.preventDefault();
            const selector = document.querySelector('.language-selector');
            selector.style.display = selector.style.display === 'none' ? 'block' : 'none';
        }
    });

    // Announce changes to screen readers
    function announceChange(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        setTimeout(() => announcement.remove(), 1000);
    }

    // Enhanced focus management
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            // Ensure focus is visible
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Gallery Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Lightbox for Gallery Images
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-content');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeLightbox = document.querySelector('.close-lightbox');

if (lightbox && galleryItems.length > 0) {
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const overlay = item.querySelector('.gallery-overlay');
            lightbox.style.display = 'block';
            lightboxImg.src = img.src;
            if (overlay) {
                const title = overlay.querySelector('h3');
                const description = overlay.querySelector('p');
                lightboxCaption.innerHTML = title ? `<h3>${title.textContent}</h3>` : '';
                if (description) {
                    lightboxCaption.innerHTML += `<p>${description.textContent}</p>`;
                }
            }
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const notification = document.getElementById('notification');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {};
        formData.forEach((value, key) => {
            if (data[key]) {
                if (!Array.isArray(data[key])) {
                    data[key] = [data[key]];
                }
                data[key].push(value);
            } else {
                data[key] = value;
            }
        });
        
        // Simulate form submission (in real app, this would be an API call)
        console.log('Form submitted with data:', data);
        
        // Show success notification
        if (notification) {
            notification.classList.add('show');
            setTimeout(() => {
                notification.classList.remove('show');
            }, 5000);
        }
        
        // Reset form
        contactForm.reset();
        
        // Play success sound
        playSound('success');
    });
}

// Sound Effects
function playSound(type) {
    const audio = new Audio();
    
    switch(type) {
        case 'success':
            // Using a simple beep sound as placeholder
            audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmFgU7k9n1unEiBC13yO/eizEIHWq+8+OWT';
            break;
        case 'click':
            // Simple click sound
            audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmFgU7k9n1unEiBC13yO/eizEIHWq+8+OWT';
            break;
        case 'bark':
            // Dog bark sound (placeholder)
            audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmFgU7k9n1unEiBC13yO/eizEIHWq+8+OWT';
            break;
        default:
            return;
    }
    
    audio.volume = 0.3;
    audio.play().catch(e => console.log('Audio play failed:', e));
}

// Add click sounds to buttons
document.querySelectorAll('button, .btn-primary, .btn-secondary, .btn-package').forEach(button => {
    button.addEventListener('click', () => {
        playSound('click');
    });
});

// Add hover sound to package cards
document.querySelectorAll('.package-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        playSound('bark');
    });
});

// Background Music Control
const bgMusic = document.getElementById('bgMusic');
let musicPlaying = false;

function toggleBackgroundMusic() {
    if (bgMusic) {
        if (musicPlaying) {
            bgMusic.pause();
            musicPlaying = false;
        } else {
            bgMusic.play().catch(e => console.log('Background music play failed:', e));
            musicPlaying = true;
        }
    }
}

// Add music toggle button (optional)
document.addEventListener('DOMContentLoaded', () => {
    // Create music toggle button
    const musicToggle = document.createElement('button');
    musicToggle.innerHTML = '🎵';
    musicToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        transition: transform 0.3s ease;
    `;
    
    musicToggle.addEventListener('click', toggleBackgroundMusic);
    musicToggle.addEventListener('mouseenter', () => {
        musicToggle.style.transform = 'scale(1.1)';
    });
    musicToggle.addEventListener('mouseleave', () => {
        musicToggle.style.transform = 'scale(1)';
    });
    
    document.body.appendChild(musicToggle);
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .package-card, .gallery-item, .testimonial');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Form validation enhancements
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Add real-time validation
document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value && !validateEmail(input.value)) {
            input.style.borderColor = '#e74c3c';
            input.setAttribute('aria-invalid', 'true');
        } else {
            input.style.borderColor = '#e1e5e9';
            input.removeAttribute('aria-invalid');
        }
    });
});

document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value && !validatePhone(input.value)) {
            input.style.borderColor = '#e74c3c';
            input.setAttribute('aria-invalid', 'true');
        } else {
            input.style.borderColor = '#e1e5e9';
            input.removeAttribute('aria-invalid');
        }
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.addEventListener('load', () => {
                    img.style.transition = 'opacity 0.5s ease';
                    img.style.opacity = '1';
                });
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// Performance optimization - Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Resize handler with debouncing
const handleResize = debounce(() => {
    // Handle any resize-dependent logic
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}, 250);

window.addEventListener('resize', handleResize);

// Accessibility enhancements
// Add keyboard navigation for gallery
document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Gallery image ${index + 1}`);
    
    item.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            item.click();
        }
    });
});

// Add ARIA labels for better screen reader support
document.querySelectorAll('.nav-menu a').forEach(link => {
    if (!link.getAttribute('aria-label')) {
        link.setAttribute('aria-label', `Navigate to ${link.textContent} page`);
    }
});

// Smooth reveal animation for page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Console Easter egg
console.log('%c🐾 Welcome to Loving Homes! 🐾', 'font-size: 20px; color: #667eea; font-weight: bold;');
console.log('%cWhere every dog deserves luxury care!', 'font-size: 14px; color: #764ba2;');
