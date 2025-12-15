// Enhanced Portfolio JavaScript with Advanced Animations and Interactions

// Utility Functions
const utils = {
    // Throttle function for performance optimization
    throttle: (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    },
    
    // Debounce function for performance optimization
    debounce: (func, wait, immediate) => {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    },
    
    // Check if element is in viewport
    isInViewport: (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },
    
    // Smooth scroll to element
    scrollToElement: (element, offset = 0) => {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};

// Navigation Management
class NavigationManager {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-menu a');
        
        this.init();
    }
    
    init() {
        this.setupMobileMenu();
        this.setupScrollEffect();
        this.setupSmoothScrolling();
        this.setupActiveNavigation();
    }
    
    setupMobileMenu() {
        this.hamburger.addEventListener('click', () => {
            this.hamburger.classList.toggle('active');
            this.navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target) && this.navMenu.classList.contains('active')) {
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }
    
    setupScrollEffect() {
        const handleScroll = utils.throttle(() => {
            if (window.scrollY > 100) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }, 100);
        
        window.addEventListener('scroll', handleScroll);
    }
    
    setupSmoothScrolling() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        utils.scrollToElement(target, 80);
                    }
                }
            });
        });
    }
    
    setupActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const handleScroll = utils.throttle(() => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.getBoundingClientRect().top;
                if (sectionTop <= 100) {
                    current = section.getAttribute('id');
                }
            });
            
            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }, 100);
        
        window.addEventListener('scroll', handleScroll);
    }
}

// Animation Manager
class AnimationManager {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupCountingAnimations();
        this.setupSkillBars();
        this.setupTypingAnimation();
        this.setupParallaxEffects();
    }
    
    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Trigger specific animations based on element type
                    if (entry.target.classList.contains('stat-number')) {
                        this.animateCounter(entry.target);
                    }
                    
                    if (entry.target.classList.contains('skill-bar')) {
                        this.animateSkillBar(entry.target);
                    }
                }
            });
        }, this.observerOptions);
        
        // Observe all animatable elements
        const animatableElements = document.querySelectorAll(`
            section, .info-card, .project-card, .experience-card, 
            .cert-item, .skill-item, .video-item, .achievement-card,
            .trait-item, .timeline-item, .tool-item
        `);
        
        animatableElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }
    
    setupCountingAnimations() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            counter.dataset.target = counter.textContent;
            counter.textContent = '0';
        });
    }
    
    animateCounter(element) {
        const target = parseInt(element.dataset.target);
        const isPercentage = element.dataset.target.includes('%');
        const isPlus = element.dataset.target.includes('+');
        let current = 0;
        const increment = target / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            let displayValue = Math.floor(current);
            if (isPercentage) displayValue += '%';
            if (isPlus && current >= target) displayValue += '+';
            
            element.textContent = displayValue;
        }, 30);
    }
    
    setupSkillBars() {
        const skillBars = document.querySelectorAll('.skill-bar');
        skillBars.forEach(bar => {
            const level = bar.dataset.level;
            bar.style.width = '0%';
            bar.dataset.targetWidth = level + '%';
        });
    }
    
    animateSkillBar(element) {
        const targetWidth = element.dataset.targetWidth;
        setTimeout(() => {
            element.style.width = targetWidth;
        }, 200);
    }
    
    setupTypingAnimation() {
        const typeWriter = (element, text, speed = 100) => {
            let i = 0;
            element.innerHTML = '';
            
            const type = () => {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            };
            
            type();
        };
        
        // Initialize typing animation when page loads
        window.addEventListener('load', () => {
            const heroTitle = document.querySelector('.name');
            if (heroTitle) {
                const originalText = heroTitle.textContent;
                setTimeout(() => {
                    typeWriter(heroTitle, originalText, 150);
                }, 1000);
            }
        });
    }
    
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.float-item, .floating-shape');
        
        const handleScroll = utils.throttle(() => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        }, 16);
        
        window.addEventListener('scroll', handleScroll);
    }
}

// Interactive Effects Manager
class InteractiveEffectsManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupHoverEffects();
        this.setupProjectCardTilt();
        this.setupVideoInteractions();
        this.setupCertificationInteractions();
        this.setupToolHoverEffects();
    }
    
    setupHoverEffects() {
        // Skill items hover effects
        document.querySelectorAll('.skill-item').forEach(skill => {
            skill.addEventListener('mouseenter', () => {
                skill.style.transform = 'translateY(-5px) scale(1.02)';
            });
            
            skill.addEventListener('mouseleave', () => {
                skill.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        // Achievement cards hover effects
        document.querySelectorAll('.achievement-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.achievement-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.achievement-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
    }
    
    setupProjectCardTilt() {
        document.querySelectorAll('.project-card.main-project').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
        
        // Mini project cards
        document.querySelectorAll('.project-card.mini').forEach(card => {
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.project-mini-icon');
                if (icon) {
                    icon.style.transform = 'rotate(10deg) scale(1.1)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.project-mini-icon');
                if (icon) {
                    icon.style.transform = 'rotate(0deg) scale(1)';
                }
            });
        });
    }
    
    setupVideoInteractions() {
        document.querySelectorAll('.video-item').forEach(videoItem => {
            videoItem.addEventListener('click', () => {
                if (videoItem.classList.contains('upload')) {
                    this.showNotification('Video upload feature coming soon! You can add YouTube links, MP4 files, or other video content here.', 'info');
                } else {
                    this.showNotification('Video player will be integrated soon!', 'info');
                }
            });
            
            // Enhanced hover effects
            videoItem.addEventListener('mouseenter', () => {
                const playButton = videoItem.querySelector('.play-button');
                if (playButton) {
                    playButton.style.transform = 'scale(1.2)';
                }
            });
            
            videoItem.addEventListener('mouseleave', () => {
                const playButton = videoItem.querySelector('.play-button');
                if (playButton) {
                    playButton.style.transform = 'scale(1)';
                }
            });
        });
    }
    
    setupCertificationInteractions() {
        document.querySelectorAll('.cert-item').forEach(cert => {
            cert.addEventListener('mouseenter', () => {
                const icon = cert.querySelector('.cert-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });
            
            cert.addEventListener('mouseleave', () => {
                const icon = cert.querySelector('.cert-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
        
        // Add certification button
        const addCertBtn = document.querySelector('.add-cert-btn');
        if (addCertBtn) {
            addCertBtn.addEventListener('click', () => {
                this.showNotification('Certification upload feature coming soon!', 'info');
            });
        }
    }
    
    setupToolHoverEffects() {
        document.querySelectorAll('.tool-item').forEach(tool => {
            tool.addEventListener('mouseenter', () => {
                tool.style.transform = 'translateY(-8px) scale(1.05)';
            });
            
            tool.addEventListener('mouseleave', () => {
                tool.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 350px;
            font-size: 0.9rem;
            line-height: 1.4;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 5000);
    }
}

// Form Manager
class FormManager {
    constructor() {
        this.contactForm = document.querySelector('.contact-form');
        this.init();
    }
    
    init() {
        if (this.contactForm) {
            this.setupFormValidation();
            this.setupFormSubmission();
            this.setupFormAnimations();
        }
    }
    
    setupFormValidation() {
        const inputs = this.contactForm.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Remove existing error styling
        field.classList.remove('error');
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Validate based on field type
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        
        if (!isValid) {
            field.classList.add('error');
            const errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.textContent = errorMessage;
            errorElement.style.cssText = `
                color: #ef4444;
                font-size: 0.875rem;
                margin-top: 0.25rem;
                animation: fadeInUp 0.3s ease;
            `;
            field.parentNode.appendChild(errorElement);
        }
        
        return isValid;
    }
    
    setupFormSubmission() {
        this.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate all fields
            const inputs = this.contactForm.querySelectorAll('input[required], select[required], textarea[required]');
            let isFormValid = true;
            
            inputs.forEach(input => {
                if (!this.validateField(input)) {
                    isFormValid = false;
                }
            });
            
            if (isFormValid) {
                this.submitForm();
            } else {
                this.showFormError('Please correct the errors above');
            }
        });
    }
    
    submitForm() {
        const submitBtn = this.contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Reset button
            submitBtn.classList.remove('loading');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            this.showFormSuccess('Thank you for your message! I\'ll get back to you soon.');
            
            // Reset form
            this.contactForm.reset();
        }, 2000);
    }
    
    showFormSuccess(message) {
        const notification = new InteractiveEffectsManager();
        notification.showNotification(message, 'success');
    }
    
    showFormError(message) {
        const notification = new InteractiveEffectsManager();
        notification.showNotification(message, 'error');
    }
    
    setupFormAnimations() {
        const formGroups = this.contactForm.querySelectorAll('.form-group');
        
        formGroups.forEach((group, index) => {
            group.style.opacity = '0';
            group.style.transform = 'translateY(20px)';
            group.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            group.style.animationDelay = `${index * 0.1}s`;
            
            setTimeout(() => {
                group.style.opacity = '1';
                group.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
}

// Performance Manager
class PerformanceManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupLazyLoading();
        this.setupImageOptimization();
        this.setupScrollOptimization();
    }
    
    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    setupImageOptimization() {
        // Add loading="lazy" to all images
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
            }
        });
    }
    
    setupScrollOptimization() {
        // Optimize scroll events with passive listeners
        const scrollEvents = ['scroll', 'touchmove', 'wheel'];
        
        scrollEvents.forEach(event => {
            document.addEventListener(event, (e) => {
                // Scroll event handling is already optimized with throttling
            }, { passive: true });
        });
    }
}

// Easter Eggs Manager
class EasterEggsManager {
    constructor() {
        this.konamiCode = [];
        this.konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A
        this.init();
    }
    
    init() {
        this.setupKonamiCode();
        this.setupClickEasterEggs();
        this.setupKeyboardShortcuts();
    }
    
    setupKonamiCode() {
        document.addEventListener('keydown', (e) => {
            this.konamiCode.push(e.keyCode);
            
            if (this.konamiCode.length > this.konamiSequence.length) {
                this.konamiCode.shift();
            }
            
            if (this.konamiCode.join(',') === this.konamiSequence.join(',')) {
                this.activateRainbowMode();
            }
        });
    }
    
    setupClickEasterEggs() {
        // Logo click easter egg
        const logo = document.querySelector('.logo');
        let clickCount = 0;
        
        logo.addEventListener('click', () => {
            clickCount++;
            if (clickCount === 5) {
                this.showSecretMessage();
                clickCount = 0;
            }
        });
    }
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K for quick navigation
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.showQuickNavigation();
            }
            
            // Ctrl/Cmd + / for help
            if ((e.ctrlKey || e.metaKey) && e.key === '/') {
                e.preventDefault();
                this.showKeyboardShortcuts();
            }
        });
    }
    
    activateRainbowMode() {
        const notification = new InteractiveEffectsManager();
        notification.showNotification('🎉 Easter egg found! You discovered the Konami code!', 'success');
        
        document.body.style.animation = 'rainbow 2s infinite';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
        
        // Add rainbow animation if not exists
        if (!document.querySelector('#rainbow-style')) {
            const style = document.createElement('style');
            style.id = 'rainbow-style';
            style.textContent = `
                @keyframes rainbow {
                    0% { filter: hue-rotate(0deg); }
                    100% { filter: hue-rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    showSecretMessage() {
        const notification = new InteractiveEffectsManager();
        notification.showNotification('🎨 You found the secret! Thanks for exploring my portfolio!', 'success');
    }
    
    showQuickNavigation() {
        const notification = new InteractiveEffectsManager();
        notification.showNotification('Quick navigation feature coming soon!', 'info');
    }
    
    showKeyboardShortcuts() {
        const notification = new InteractiveEffectsManager();
        notification.showNotification('Keyboard shortcuts: Ctrl+K (Quick Nav), Ctrl+/ (Help)', 'info');
    }
}

// Theme Manager
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        this.applyTheme();
        this.setupThemeToggle();
        this.setupSystemThemeDetection();
    }
    
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
    }
    
    setupThemeToggle() {
        // Add theme toggle button if needed
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        localStorage.setItem('theme', this.currentTheme);
    }
    
    setupSystemThemeDetection() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        mediaQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.currentTheme = e.matches ? 'dark' : 'light';
                this.applyTheme();
            }
        });
    }
}

// Initialize all managers when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all managers
    new NavigationManager();
    new AnimationManager();
    new InteractiveEffectsManager();
    new FormManager();
    new PerformanceManager();
    new EasterEggsManager();
    new ThemeManager();
    
    // Add loading complete class
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Console message for developers
    console.log(`
    🎨 Welcome to Vaishnavi's Portfolio!
    
    Built with:
    ✨ Vanilla JavaScript
    🎯 Modern CSS
    🚀 Performance Optimizations
    🎪 Interactive Animations
    
    Found any bugs or have suggestions?
    Feel free to reach out: vaishuaaru6@gmail.com
    `);
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = '👋 Come back soon! - Vaishnavi A';
    } else {
        document.title = 'Vaishnavi A - Creative Innovator';
    }
});

// Add smooth scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            utils.scrollToElement(target, 80);
        }
    });
});

// Add CSS for animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .loaded {
        opacity: 1;
    }
    
    .error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
    
    .notification {
        animation: slideInRight 0.3s ease;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(animationStyles);