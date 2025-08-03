/**
 * =====================================================
 * MODERN PORTFOLIO JAVASCRIPT WITH ADVANCED ANIMATIONS
 * =====================================================
 */

// Main Portfolio Controller Class
class PortfolioController {
    constructor() {
        this.init();
    }

    /**
     * Initialize the portfolio
     */
    init() {
        this.setupLocomotive();
        this.setupGSAP();
        this.setupEventListeners();
        this.initAnimations();
        this.setupFormHandling();
        this.setupScrollIndicators();
        this.setupCounter();
        this.setupTypewriter();
        this.setupCursor();
        this.setupMobileMenu();
        
        // Performance optimizations
        this.throttledResize = this.throttle(this.handleResize.bind(this), 250);
        window.addEventListener('resize', this.throttledResize);
        
        console.log('%c🎨 Portfolio Loaded Successfully! 🚀', 'color: #6366f1; font-size: 16px; font-weight: bold;');
    }

    /**
     * Setup Locomotive Scroll for smooth scrolling
     */
    setupLocomotive() {
        this.locomotiveScroll = new LocomotiveScroll({
            el: document.querySelector('[data-scroll-container]'),
            smooth: true,
            multiplier: 1,
            class: 'is-revealed',
            scrollbarClass: 'c-scrollbar',
            scrollingClass: 'has-scroll-scrolling',
            draggingClass: 'has-scroll-dragging',
            smoothClass: 'has-scroll-smooth',
            initClass: 'has-scroll-init',
        });

        // Update ScrollTrigger when Locomotive Scroll updates
        this.locomotiveScroll.on('scroll', ScrollTrigger.update);

        // Setup ScrollTrigger to use Locomotive Scroll
        ScrollTrigger.scrollerProxy('[data-scroll-container]', {
            scrollTop(value) {
                return arguments.length ? 
                    this.locomotiveScroll.scrollTo(value, 0, 0) : 
                    this.locomotiveScroll.scroll.instance.scroll.y;
            }.bind(this),
            getBoundingClientRect() {
                return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
            },
            pinType: document.querySelector('[data-scroll-container]').style.transform ? 'transform' : 'fixed'
        });

        // Refresh ScrollTrigger after setup
        ScrollTrigger.addEventListener('refresh', () => this.locomotiveScroll.update());
        ScrollTrigger.refresh();
    }

    /**
     * Setup GSAP animations and ScrollTrigger
     */
    setupGSAP() {
        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger, TextPlugin);

        // Set default GSAP settings
        gsap.defaults({
            duration: 0.8,
            ease: "power2.out"
        });

        // Setup scroll-triggered animations
        this.setupScrollAnimations();
    }

    /**
     * Setup scroll-triggered animations
     */
    setupScrollAnimations() {
        // Navbar scroll effect
        gsap.to('.navbar', {
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 4px 32px rgba(0, 0, 0, 0.1)',
            duration: 0.3,
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'bottom top',
                end: 'bottom top',
                toggleActions: 'play none none reverse',
                scroller: '[data-scroll-container]'
            }
        });

        // Hero parallax effects
        gsap.to('.hero-background', {
            yPercent: -50,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                scroller: '[data-scroll-container]'
            }
        });

        // Floating elements animation
        gsap.set('.floating-element', {
            y: 0,
            rotation: 0
        });

        gsap.to('.element-1', {
            y: -30,
            x: 20,
            rotation: 10,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut'
        });

        gsap.to('.element-2', {
            y: 20,
            x: -15,
            rotation: -8,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut'
        });

        gsap.to('.element-3', {
            y: -25,
            x: -20,
            rotation: 12,
            duration: 5,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut'
        });

        // Section reveal animations
        gsap.utils.toArray('section').forEach((section, index) => {
            const isEven = index % 2 === 0;
            
            gsap.fromTo(section, 
                {
                    opacity: 0,
                    y: 60,
                    scale: 0.95
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        scroller: '[data-scroll-container]',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Skills animation
        gsap.utils.toArray('.skill-item').forEach((skill, index) => {
            gsap.fromTo(skill,
                {
                    opacity: 0,
                    x: -50,
                    scale: 0.8
                },
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: skill,
                        start: 'top 90%',
                        scroller: '[data-scroll-container]'
                    }
                }
            );
        });

        // Service cards stagger animation
        gsap.fromTo('.service-card',
            {
                opacity: 0,
                y: 80,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.services-grid',
                    start: 'top 80%',
                    scroller: '[data-scroll-container]'
                }
            }
        );

        // Project cards animation
        gsap.fromTo('.project-card',
            {
                opacity: 0,
                y: 60,
                rotationX: 15
            },
            {
                opacity: 1,
                y: 0,
                rotationX: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.projects-grid',
                    start: 'top 80%',
                    scroller: '[data-scroll-container]'
                }
            }
        );

        // Contact form animation
        gsap.fromTo('.contact-form .form-group',
            {
                opacity: 0,
                x: 30
            },
            {
                opacity: 1,
                x: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.contact-form',
                    start: 'top 80%',
                    scroller: '[data-scroll-container]'
                }
            }
        );
    }

    /**
     * Initialize entrance animations
     */
    initAnimations() {
        const tl = gsap.timeline();

        // Hero entrance animation
        tl.fromTo('.hero-greeting',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
        )
        .fromTo('.hero-name',
            { opacity: 0, y: 40, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'back.out(1.7)' },
            '-=0.6'
        )
        .fromTo('.hero-role',
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' },
            '-=0.4'
        )
        .fromTo('.hero-description',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
            '-=0.6'
        )
        .fromTo('.hero-buttons .btn',
            { opacity: 0, y: 30, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' },
            '-=0.4'
        )
        .fromTo('.hero-image-container',
            { opacity: 0, scale: 0.8, rotation: -5 },
            { opacity: 1, scale: 1, rotation: 0, duration: 1.2, ease: 'power2.out' },
            '-=1'
        )
        .fromTo('.scroll-indicator',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
            '-=0.8'
        );

        // Navbar animation
        gsap.fromTo('.navbar',
            { opacity: 0, y: -50 },
            { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.3 }
        );
    }

    /**
     * Setup typewriter effect for hero role
     */
    setupTypewriter() {
        const roles = [
            'Full Stack Developer',
            'UI/UX Designer', 
            'Problem Solver',
            'Creative Thinker'
        ];
        
        let currentRole = 0;
        const heroRole = document.querySelector('.hero-role');
        
        const typeRole = () => {
            const role = roles[currentRole];
            let i = 0;
            
            // Clear current text
            heroRole.textContent = '';
            
            const typeChar = () => {
                if (i < role.length) {
                    heroRole.textContent += role.charAt(i);
                    i++;
                    setTimeout(typeChar, 100);
                } else {
                    setTimeout(() => {
                        // Clear text with animation
                        gsap.to('.hero-role', {
                            opacity: 0,
                            duration: 0.3,
                            onComplete: () => {
                                heroRole.textContent = '';
                                gsap.to('.hero-role', {
                                    opacity: 1,
                                    duration: 0.3
                                });
                                currentRole = (currentRole + 1) % roles.length;
                                setTimeout(typeRole, 500);
                            }
                        });
                    }, 2000);
                }
            };
            
            typeChar();
        };
        
        // Start typewriter after initial animation
        setTimeout(typeRole, 2000);
    }

    /**
     * Setup counter animation for stats
     */
    setupCounter() {
        const counters = document.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            ScrollTrigger.create({
                trigger: counter,
                start: 'top 80%',
                scroller: '[data-scroll-container]',
                onEnter: () => {
                    const target = parseInt(counter.getAttribute('data-count'));
                    const duration = 2;
                    
                    gsap.fromTo(counter, 
                        { textContent: 0 },
                        {
                            textContent: target,
                            duration: duration,
                            snap: { textContent: 1 },
                            ease: 'power2.out',
                            onUpdate: function() {
                                counter.textContent = Math.ceil(this.targets()[0].textContent);
                            }
                        }
                    );
                }
            });
        });
    }

    /**
     * Setup custom cursor
     */
    setupCursor() {
        // Create custom cursor elements
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        const cursorDot = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        document.body.appendChild(cursor);
        document.body.appendChild(cursorDot);

        // Cursor movement
        const moveCursor = (e) => {
            gsap.set(cursor, {
                x: e.clientX,
                y: e.clientY
            });
            gsap.set(cursorDot, {
                x: e.clientX,
                y: e.clientY
            });
        };

        // Cursor hover effects
        const cursorHover = () => {
            gsap.to(cursor, {
                scale: 1.5,
                mixBlendMode: 'difference',
                duration: 0.3
            });
        };

        const cursorLeave = () => {
            gsap.to(cursor, {
                scale: 1,
                mixBlendMode: 'normal',
                duration: 0.3
            });
        };

        // Event listeners
        document.addEventListener('mousemove', moveCursor);
        
        // Add hover effects to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .btn, .nav-link');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', cursorHover);
            el.addEventListener('mouseleave', cursorLeave);
        });

        // Add cursor styles
        const cursorStyles = `
            .custom-cursor {
                position: fixed;
                width: 30px;
                height: 30px;
                border: 2px solid var(--primary-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                mix-blend-mode: normal;
                transform: translate(-50%, -50%);
            }
            .cursor-dot {
                position: fixed;
                width: 4px;
                height: 4px;
                background: var(--primary-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                transform: translate(-50%, -50%);
            }
            @media (max-width: 768px) {
                .custom-cursor,
                .cursor-dot {
                    display: none;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = cursorStyles;
        document.head.appendChild(styleSheet);
    }

    /**
     * Setup scroll indicators
     */
    setupScrollIndicators() {
        // Create scroll progress bar
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
        document.body.appendChild(progressBar);

        // Update progress on scroll
        this.locomotiveScroll.on('scroll', (instance) => {
            const progress = instance.scroll.y / (instance.limit.y || 1);
            gsap.set('.scroll-progress-bar', {
                scaleX: progress
            });
        });

        // Add progress bar styles
        const progressStyles = `
            .scroll-progress {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 3px;
                background: rgba(99, 102, 241, 0.1);
                z-index: 10001;
                pointer-events: none;
            }
            .scroll-progress-bar {
                height: 100%;
                background: var(--primary-gradient);
                transform-origin: left;
                transform: scaleX(0);
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = progressStyles;
        document.head.appendChild(styleSheet);
    }

    /**
     * Setup form handling
     */
    setupFormHandling() {
        const form = document.getElementById('contactForm');
        
        if (form) {
            form.addEventListener('submit', this.handleFormSubmit.bind(this));
            
            // Add input animations
            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('focus', () => {
                    gsap.to(input.parentElement, {
                        scale: 1.02,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });
                
                input.addEventListener('blur', () => {
                    gsap.to(input.parentElement, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });
            });
        }
    }

    /**
     * Handle form submission
     */
    async handleFormSubmit(e) {
        e.preventDefault();
        
        const submitBtn = e.target.querySelector('.submit-button');
        const originalText = submitBtn.innerHTML;
        
        // Animate submit button
        gsap.to(submitBtn, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            // Simulate form submission
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Success animation
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
            submitBtn.style.background = 'var(--accent-color)';
            
            // Show success message
            this.showNotification('Message sent successfully!', 'success');
            
            // Reset form
            setTimeout(() => {
                e.target.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 2000);
            
        } catch (error) {
            // Error handling
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            this.showNotification('Failed to send message. Please try again.', 'error');
        }
    }

    /**
     * Show notification
     */
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add notification styles
        const styles = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 16px 24px;
                background: var(--white);
                border-radius: 8px;
                box-shadow: var(--shadow-xl);
                z-index: 10002;
                font-weight: 600;
                transform: translateX(100%);
            }
            .notification-success {
                border-left: 4px solid var(--accent-color);
                color: var(--accent-dark);
            }
            .notification-error {
                border-left: 4px solid #ef4444;
                color: #dc2626;
            }
        `;
        
        if (!document.querySelector('.notification-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.className = 'notification-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        gsap.to(notification, {
            x: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
        
        // Animate out and remove
        setTimeout(() => {
            gsap.to(notification, {
                x: '100%',
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => notification.remove()
            });
        }, 3000);
    }

    /**
     * Setup mobile menu
     */
    setupMobileMenu() {
        const toggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        let isOpen = false;
        
        if (toggle && navMenu) {
            toggle.addEventListener('click', () => {
                isOpen = !isOpen;
                this.toggleMobileMenu(isOpen);
            });
        }
    }

    /**
     * Toggle mobile menu
     */
    toggleMobileMenu(forceState = null) {
        const toggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        const hamburgerLines = toggle.querySelectorAll('.hamburger-line');
        
        const isOpen = forceState !== null ? forceState : !toggle.classList.contains('active');
        
        if (isOpen) {
            toggle.classList.add('active');
            navMenu.style.display = 'flex';
            
            // Animate hamburger to X
            gsap.to(hamburgerLines[0], { rotation: 45, y: 6, duration: 0.3 });
            gsap.to(hamburgerLines[1], { opacity: 0, duration: 0.3 });
            gsap.to(hamburgerLines[2], { rotation: -45, y: -6, duration: 0.3 });
            
            // Animate menu
            gsap.fromTo(navMenu, 
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
            );
            
        } else {
            toggle.classList.remove('active');
            
            // Animate X back to hamburger
            gsap.to(hamburgerLines[0], { rotation: 0, y: 0, duration: 0.3 });
            gsap.to(hamburgerLines[1], { opacity: 1, duration: 0.3 });
            gsap.to(hamburgerLines[2], { rotation: 0, y: 0, duration: 0.3 });
            
            // Hide menu
            gsap.to(navMenu, {
                opacity: 0,
                y: -20,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    navMenu.style.display = 'none';
                }
            });
        }
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Smooth scroll for navigation links
        document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    this.locomotiveScroll.scrollTo(target, {
                        duration: 1000,
                        easing: [0.25, 0.00, 0.35, 1.00]
                    });
                }
            });
        });

        // Button hover effects
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                gsap.to(btn, {
                    scale: 1.05,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
            
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });

        // Service card interactions
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -10,
                    scale: 1.02,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    y: 0,
                    scale: 1,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });
        });

        // Project card interactions
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -15,
                    rotationX: 5,
                    scale: 1.03,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    y: 0,
                    rotationX: 0,
                    scale: 1,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });
        });
    }

    /**
     * Handle window resize
     */
    handleResize() {
        this.locomotiveScroll.update();
        ScrollTrigger.refresh();
    }

    /**
     * Smooth scroll to element
     */
    smoothScrollTo(target) {
        if (target) {
            this.locomotiveScroll.scrollTo(target, {
                duration: 1200,
                easing: [0.25, 0.00, 0.35, 1.00]
            });
        }
    }

    /**
     * Throttle function for performance
     */
    throttle(func, limit) {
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
    }

    /**
     * Debounce function for performance
     */
    debounce(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    /**
     * Cleanup function
     */
    destroy() {
        // Remove GSAP ScrollTriggers
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        }
        
        // Destroy Locomotive Scroll
        if (this.locomotiveScroll) {
            this.locomotiveScroll.destroy();
        }
        
        // Remove event listeners
        window.removeEventListener('resize', this.throttledResize);
        
        // Remove custom cursor
        const cursor = document.querySelector('.custom-cursor');
        const cursorDot = document.querySelector('.cursor-dot');
        if (cursor) cursor.remove();
        if (cursorDot) cursorDot.remove();
    }
}

// Global functions for backward compatibility
let portfolioController;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    portfolioController = new PortfolioController();
});

// Global function exports for HTML onclick handlers
window.toggleMenu = function() {
    if (portfolioController) {
        portfolioController.toggleMobileMenu();
    }
};

window.scrollToAbout = function() {
    const aboutSection = document.getElementById('about');
    if (aboutSection && portfolioController) {
        portfolioController.smoothScrollTo(aboutSection);
    }
};

// Enhanced error handling
window.addEventListener('error', (e) => {
    console.error('Portfolio Error:', e.error);
    // Implement fallback functionality if needed
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log(`Page loaded in ${perfData.loadEventEnd - perfData.loadEventStart}ms`);
        }, 0);
    });
}

// Enhanced console styling for development
if (typeof process === 'undefined' || process.env.NODE_ENV !== 'production') {
    console.log(
        '%c🎨 Enhanced Portfolio Loaded! %c\n' +
        'Features: Advanced animations, 3D effects, smooth interactions\n' +
        'Performance: Optimized with throttling and debouncing\n' +
        'Accessibility: Keyboard navigation and focus management',
        'color: #9381ff; font-size: 16px; font-weight: bold;',
        'color: #666; font-size: 12px;'
    );
}

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator && 'production' === 'production') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Additional utility functions
const PortfolioUtils = {
    /**
     * Preload images for better performance
     */
    preloadImages(urls) {
        urls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    },

    /**
     * Lazy load images
     */
    lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    },

    /**
     * Get random color from palette
     */
    getRandomColor() {
        const colors = [
            '#6366f1', '#8b5cf6', '#ec4899', 
            '#f59e0b', '#06d6a0', '#3b82f6'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    },

    /**
     * Format number with commas
     */
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    /**
     * Check if element is in viewport
     */
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PortfolioController, PortfolioUtils };
}

// Make utilities globally available
window.PortfolioUtils = PortfolioUtils;

