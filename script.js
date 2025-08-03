

/**
 * Enhanced Portfolio JavaScript with Advanced Animations and Interactions
 * Features: Smooth animations, intersection observers, advanced carousel, 3D effects
 */

class PortfolioController {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.initializeAnimations();
        this.setupIntersectionObservers();
        this.initializeComponents();
    }

    init() {
        // Register GSAP plugins
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }

        // Initialize variables
        this.isScrolling = false;
        this.currentSlide = 0;
        this.totalMembers = 6;
        this.isAutoPlaying = true;
        this.autoPlayInterval = null;
        this.currentlyPlayingVideo = null;
        
        // Performance optimization
        this.throttledScroll = this.throttle(this.handleScroll.bind(this), 16);
        this.debouncedResize = this.debounce(this.handleResize.bind(this), 250);
    }

    setupEventListeners() {
        // Enhanced scroll handling
        window.addEventListener('scroll', this.throttledScroll, { passive: true });
        window.addEventListener('resize', this.debouncedResize);
        
        // Enhanced navigation
        this.setupNavigation();
        
        // Enhanced form handling
        this.setupFormHandling();
        
        // Enhanced carousel controls
        this.setupCarouselControls();
        
        // Enhanced gallery interactions
        this.setupGalleryInteractions();
        
        // Keyboard navigation
        this.setupKeyboardNavigation();
        
        // Touch gestures
        this.setupTouchGestures();
    }

    setupNavigation() {
        const nav = document.querySelector('.nav');
        const menuToggle = document.querySelector('.menu-toggle');
        const header = document.querySelector('.header');
        const navLinks = document.querySelectorAll('.nav a');

        // Enhanced mobile menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleMobileMenu();
            });
        }

        // Smooth scroll navigation with enhanced effects
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Get target section
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    this.smoothScrollToSection(href);
                }
                
                // Close mobile menu
                if (window.innerWidth <= 768) {
                    this.closeMobileMenu();
                }
            });
        });

        // Enhanced header scroll effect
        this.setupHeaderScrollEffect();
    }

    toggleMobileMenu() {
        const nav = document.querySelector('.nav');
        const menuToggle = document.querySelector('.menu-toggle');
        
        if (nav && menuToggle) {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Animate menu items
            if (nav.classList.contains('active')) {
                this.animateMenuItems();
            }
        }
    }

    closeMobileMenu() {
        const nav = document.querySelector('.nav');
        const menuToggle = document.querySelector('.menu-toggle');
        
        if (nav && menuToggle) {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    }

    animateMenuItems() {
        const menuItems = document.querySelectorAll('.nav.active a');
        if (typeof gsap !== 'undefined' && menuItems.length > 0) {
            gsap.fromTo(menuItems, 
                { opacity: 0, x: -30 },
                { 
                    opacity: 1, 
                    x: 0, 
                    duration: 0.3, 
                    stagger: 0.1,
                    ease: "back.out(1.7)"
                }
            );
        }
    }

    setupHeaderScrollEffect() {
        const header = document.querySelector('.header');
        if (!header) return;

        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Hide/show header based on scroll direction
            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollY = currentScrollY;
        }, { passive: true });
    }

    smoothScrollToSection(target) {
        const element = document.querySelector(target);
        if (!element) return;

        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = element.offsetTop - headerHeight;

        if (typeof gsap !== 'undefined') {
            gsap.to(window, {
                duration: 1.5,
                scrollTo: { y: targetPosition, autoKill: false },
                ease: "power2.inOut"
            });
        } else {
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    setupFormHandling() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission(contactForm);
        });

        // Enhanced input animations
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            this.setupInputAnimations(input);
        });
    }

    setupInputAnimations(input) {
        const container = input.parentElement;
        
        input.addEventListener('focus', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(container, {
                    duration: 0.3,
                    y: -3,
                    scale: 1.02,
                    ease: "back.out(1.7)"
                });
            }
            container.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(container, {
                    duration: 0.3,
                    y: 0,
                    scale: 1,
                    ease: "power2.out"
                });
            }
            container.classList.remove('focused');
        });

        // Floating label effect
        input.addEventListener('input', () => {
            if (input.value.length > 0) {
                container.classList.add('has-content');
            } else {
                container.classList.remove('has-content');
            }
        });
    }

    async handleFormSubmission(form) {
        const submitButton = form.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        
        // Get form data
        const formData = {
            name: form.querySelector('#name')?.value || '',
            email: form.querySelector('#email')?.value || '',
            subject: form.querySelector('#subject')?.value || '',
            message: form.querySelector('#message')?.value || ''
        };

        // Validation
        if (!this.validateForm(formData)) {
            this.showNotification('Please fill in all required fields.', 'error');
            return;
        }

        if (!this.validateEmail(formData.email)) {
            this.showNotification('Please enter a valid email address.', 'error');
            return;
        }

        // Animate submit button
        this.animateSubmitButton(submitButton, 'loading');
        
        try {
            // Simulate API call
            await this.simulateFormSubmission(formData);
            
            this.showNotification('Thank you! Your message has been sent successfully.', 'success');
            form.reset();
            
            // Reset form state
            form.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('has-content', 'focused');
            });
            
        } catch (error) {
            this.showNotification('Sorry, there was an error sending your message. Please try again.', 'error');
        } finally {
            this.animateSubmitButton(submitButton, 'reset', originalText);
        }
    }

    validateForm(data) {
        return Object.values(data).every(value => value.trim().length > 0);
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    simulateFormSubmission(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Form submitted:', data);
                resolve();
            }, 2000);
        });
    }

    animateSubmitButton(button, state, text = '') {
        if (typeof gsap !== 'undefined') {
            switch (state) {
                case 'loading':
                    button.textContent = 'Sending...';
                    button.disabled = true;
                    gsap.to(button, {
                        duration: 0.3,
                        scale: 0.95,
                        ease: "power2.out"
                    });
                    break;
                case 'reset':
                    button.textContent = text;
                    button.disabled = false;
                    gsap.to(button, {
                        duration: 0.3,
                        scale: 1,
                        ease: "back.out(1.7)"
                    });
                    break;
            }
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            backgroundColor: type === 'error' ? '#ff4757' : type === 'success' ? '#2ed573' : '#3742fa',
            color: 'white',
            padding: '15px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            zIndex: '10000',
            maxWidth: '400px',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });

        document.body.appendChild(notification);

        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });

        // Auto remove
        setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.removeNotification(notification);
        });
    }

    removeNotification(notification) {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    setupCarouselControls() {
        const carousel = document.getElementById("carousel");
        const btnLeft = document.querySelector(".carousel-container .btn-left");
        const btnRight = document.querySelector(".carousel-container .btn-right");
        
        if (!carousel) return;

        const scrollAmount = 374; // Enhanced card width + gap

        // Enhanced scroll with easing
        if (btnLeft) {
            btnLeft.addEventListener("click", () => {
                this.smoothCarouselScroll(carousel, -scrollAmount);
            });
        }

        if (btnRight) {
            btnRight.addEventListener("click", () => {
                this.smoothCarouselScroll(carousel, scrollAmount);
            });
        }

        // Enhanced video card interactions
        this.setupVideoCardInteractions();
        
        // Auto-scroll carousel
        this.setupCarouselAutoScroll(carousel);
    }

    smoothCarouselScroll(carousel, distance) {
        if (typeof gsap !== 'undefined') {
            gsap.to(carousel, {
                duration: 0.8,
                scrollLeft: carousel.scrollLeft + distance,
                ease: "power2.out"
            });
        } else {
            carousel.scrollBy({ 
                left: distance, 
                behavior: 'smooth' 
            });
        }
    }

    setupVideoCardInteractions() {
        const videoCards = document.querySelectorAll('.carousel-container .video-card');
        
        videoCards.forEach(card => {
            const video = card.querySelector('.video-player');
            const playButton = card.querySelector('.play-button');
            const closeButton = card.querySelector('.close-video');
            const progressBar = card.querySelector('.progress-bar');

            if (playButton) {
                playButton.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.playVideo(card, video, progressBar);
                });
            }

            if (closeButton) {
                closeButton.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.stopVideo(card, video);
                });
            }

            // Enhanced hover effects
            card.addEventListener('mouseenter', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(card, {
                        duration: 0.3,
                        y: -10,
                        scale: 1.02,
                        ease: "power2.out"
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(card, {
                        duration: 0.3,
                        y: 0,
                        scale: 1,
                        ease: "power2.out"
                    });
                }
            });
        });
    }

    playVideo(card, video, progressBar) {
        // Stop currently playing video
        if (this.currentlyPlayingVideo && this.currentlyPlayingVideo !== video) {
            this.stopVideo(
                this.currentlyPlayingVideo.closest('.video-card'),
                this.currentlyPlayingVideo
            );
        }

        card.classList.add('active');
        video.play();
        this.currentlyPlayingVideo = video;

        // Update progress bar
        if (progressBar) {
            this.updateVideoProgress(video, progressBar);
        }

        // Animate card activation
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(video, 
                { opacity: 0, scale: 1.1 },
                { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
            );
        }
    }

    stopVideo(card, video) {
        video.pause();
        video.currentTime = 0;
        card.classList.remove('active');
        
        if (this.currentlyPlayingVideo === video) {
            this.currentlyPlayingVideo = null;
        }
    }

    updateVideoProgress(video, progressBar) {
        const updateProgress = () => {
            if (video.duration) {
                const progress = (video.currentTime / video.duration) * 100;
                progressBar.style.width = `${progress}%`;
            }
            
            if (!video.paused) {
                requestAnimationFrame(updateProgress);
            }
        };
        
        updateProgress();
    }

    setupCarouselAutoScroll(carousel) {
        let isHovering = false;
        
        carousel.addEventListener('mouseenter', () => {
            isHovering = true;
        });
        
        carousel.addEventListener('mouseleave', () => {
            isHovering = false;
        });

        // Auto-scroll when not hovering
        setInterval(() => {
            if (!isHovering && !this.currentlyPlayingVideo) {
                const maxScroll = carousel.scrollWidth - carousel.clientWidth;
                if (carousel.scrollLeft >= maxScroll - 10) {
                    // Reset to beginning
                    this.smoothCarouselScroll(carousel, -carousel.scrollLeft);
                } else {
                    // Continue scrolling
                    this.smoothCarouselScroll(carousel, 374);
                }
            }
        }, 4000);
    }

    setupGalleryInteractions() {
        const galleryContainer = document.querySelector('.gallery-container');
        const track = document.querySelector('.gallery-track');

        if (!galleryContainer || !track) return;

        // Enhanced 3D gallery effect
        let isMouseInside = false;
        
        galleryContainer.addEventListener('mouseenter', () => {
            isMouseInside = true;
        });
        
        galleryContainer.addEventListener('mouseleave', () => {
            isMouseInside = false;
            // Reset to center position
            if (typeof gsap !== 'undefined') {
                gsap.to(track, {
                    x: 0,
                    rotationY: 0,
                    duration: 1.2,
                    ease: "power2.out"
                });
            }
        });

        galleryContainer.addEventListener('mousemove', (e) => {
            if (!isMouseInside) return;
            
            const containerRect = galleryContainer.getBoundingClientRect();
            const mouseX = e.clientX - containerRect.left;
            const mouseY = e.clientY - containerRect.top;
            
            const centerX = containerRect.width / 2;
            const centerY = containerRect.height / 2;
            
            const percentageX = (mouseX - centerX) / centerX;
            const percentageY = (mouseY - centerY) / centerY;

            const maxMovement = track.scrollWidth - galleryContainer.clientWidth;
            const moveX = -maxMovement * ((percentageX + 1) / 2);
            
            // 3D rotation based on mouse position
            const rotationY = percentageX * 5;
            const rotationX = -percentageY * 2;

            if (typeof gsap !== 'undefined') {
                gsap.to(track, {
                    x: moveX,
                    rotationY: rotationY,
                    rotationX: rotationX,
                    duration: 0.8,
                    ease: 'power3.out'
                });
            }
        });

        // Enhanced video card interactions in gallery
        const galleryVideoCards = document.querySelectorAll('.hero-section .video-card');
        galleryVideoCards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(card, {
                        duration: 0.4,
                        y: -15,
                        scale: 1.05,
                        rotationY: 5,
                        ease: "back.out(1.7)"
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(card, {
                        duration: 0.4,
                        y: 0,
                        scale: 1,
                        rotationY: 0,
                        ease: "power2.out"
                    });
                }
            });

            // Staggered animation on load
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(card,
                    { opacity: 0, y: 50, rotationY: -15 },
                    { 
                        opacity: 1, 
                        y: 0, 
                        rotationY: 0,
                        duration: 0.8,
                        delay: index * 0.1,
                        ease: "back.out(1.7)"
                    }
                );
            }
        });
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'ArrowLeft':
                    this.navigateCarousel('prev');
                    this.navigateTeam('prev');
                    break;
                case 'ArrowRight':
                    this.navigateCarousel('next');
                    this.navigateTeam('next');
                    break;
                case 'Escape':
                    this.closeAllModals();
                    break;
                case ' ':
                    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                        e.preventDefault();
                        this.toggleVideoPlayback();
                    }
                    break;
            }
        });
    }

    navigateCarousel(direction) {
        const carousel = document.getElementById("carousel");
        if (!carousel) return;

        const scrollAmount = 374;
        const movement = direction === 'next' ? scrollAmount : -scrollAmount;
        this.smoothCarouselScroll(carousel, movement);
    }

    navigateTeam(direction) {
        if (direction === 'next') {
            this.nextSlide();
        } else {
            this.prevSlide();
        }
    }

    closeAllModals() {
        // Close mobile menu
        this.closeMobileMenu();
        
        // Stop all videos
        if (this.currentlyPlayingVideo) {
            this.stopVideo(
                this.currentlyPlayingVideo.closest('.video-card'),
                this.currentlyPlayingVideo
            );
        }
    }

    toggleVideoPlayback() {
        if (this.currentlyPlayingVideo) {
            if (this.currentlyPlayingVideo.paused) {
                this.currentlyPlayingVideo.play();
            } else {
                this.currentlyPlayingVideo.pause();
            }
        }
    }

    setupTouchGestures() {
        // Carousel touch gestures
        const carousel = document.getElementById("carousel");
        if (carousel) {
            this.setupCarouselTouch(carousel);
        }

        // Team slider touch gestures
        const teamSlider = document.getElementById('teamSlider');
        if (teamSlider) {
            this.setupTeamSliderTouch(teamSlider);
        }
    }

    setupCarouselTouch(carousel) {
        let startX = 0;
        let isDragging = false;

        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        }, { passive: true });

        carousel.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });

        carousel.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            isDragging = false;

            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;
            const threshold = 80;

            if (Math.abs(diffX) > threshold) {
                const direction = diffX > 0 ? 374 : -374;
                this.smoothCarouselScroll(carousel, direction);
            }
        });
    }

    setupTeamSliderTouch(slider) {
        let startX = 0;
        let isDragging = false;

        slider.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        }, { passive: true });

        slider.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            isDragging = false;

            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;
            const threshold = 50;

            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        });
    }

    initializeAnimations() {
        if (typeof gsap === 'undefined') {
            console.warn('GSAP not loaded, using fallback animations');
            return;
        }

        // Enhanced scroll progress animation
        gsap.to('.scroll-progress', {
            width: '100%',
            ease: 'none',
            scrollTrigger: {
                scrub: 0.3
            }
        });

        // Enhanced timeline animations
        this.setupTimelineAnimations();
        
        // Enhanced skills animations
        this.setupSkillsAnimations();
        
        // Enhanced hero animations
        this.setupHeroAnimations();
    }

    setupTimelineAnimations() {
        if (typeof gsap === 'undefined') return;

        // Animate timeline progress
        gsap.to('.timeline-line-progress', {
            height: '100%',
            ease: 'none',
            scrollTrigger: {
                trigger: '.timeline-wrapper',
                start: 'top 20%',
                end: 'bottom 80%',
                scrub: true
            }
        });

        // Animate timeline items with enhanced 3D effects
        gsap.utils.toArray('.timeline-item').forEach((item, index) => {
            const dot = item.querySelector('.timeline-dot');
            const content = item.querySelector('.timeline-content');
            const isLeft = index % 2 === 0;

            // Enhanced content animation with 3D flip
            gsap.fromTo(content, {
                opacity: 0,
                rotationY: isLeft ? -90 : 90,
                x: isLeft ? -100 : 100,
                z: -50
            }, {
                opacity: 1,
                rotationY: 0,
                x: 0,
                z: 0,
                duration: 1.2,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });

            // Enhanced dot animation
            ScrollTrigger.create({
                trigger: item,
                start: 'top center',
                end: 'bottom center',
                onEnter: () => {
                    dot.classList.add('active');
                    gsap.to(dot, {
                        scale: 1.5,
                        duration: 0.5,
                        ease: 'back.out(2)'
                    });
                },
                onLeave: () => {
                    dot.classList.remove('active');
                    gsap.to(dot, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                },
                onEnterBack: () => {
                    dot.classList.add('active');
                    gsap.to(dot, {
                        scale: 1.5,
                        duration: 0.5,
                        ease: 'back.out(2)'
                    });
                },
                onLeaveBack: () => {
                    dot.classList.remove('active');
                    gsap.to(dot, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                }
            });
        });

        // Animate timeline header
        gsap.fromTo('.timeline-header h1', {
            opacity: 0,
            y: -80,
            scale: 0.8
        }, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.5,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger: '.timeline-header',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    }

    setupSkillsAnimations() {
        if (typeof gsap === 'undefined') return;

        // Animate skills on scroll
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            
            ScrollTrigger.create({
                trigger: bar,
                start: 'top 90%',
                onEnter: () => {
                    gsap.fromTo(bar, {
                        width: '0%'
                    }, {
                        width: `${width}%`,
                        duration: 1.5,
                        ease: 'power2.out'
                    });
                }
            });
        });

        // Animate skill items
        gsap.utils.toArray('.skill-item').forEach((item, index) => {
            gsap.fromTo(item, {
                opacity: 0,
                x: -50
            }, {
                opacity: 1,
                x: 0,
                duration: 0.6,
                delay: index * 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            });
        });
    }

    setupHeroAnimations() {
        if (typeof gsap === 'undefined') return;

        // Enhanced main title animation with text reveal
        const mainTitle = document.querySelector('.main-title');
        if (mainTitle) {
            const text = mainTitle.textContent;
            mainTitle.innerHTML = '';
            
            text.split('').forEach((char, index) => {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.display = 'inline-block';
                mainTitle.appendChild(span);
                
                gsap.fromTo(span, {
                    opacity: 0,
                    y: 100,
                    rotationX: -90
                }, {
                    opacity: 1,
                    y: 0,
                    rotationX: 0,
                    duration: 0.8,
                    delay: index * 0.05,
                    ease: 'back.out(1.7)'
                });
            });
        }

        // Enhanced profile image animation
        const profileContainer = document.querySelector('.profile-container');
        if (profileContainer) {
            gsap.fromTo(profileContainer, {
                opacity: 0,
                scale: 0.8,
                rotationY: 30
            }, {
                opacity: 1,
                scale: 1,
                rotationY: 0,
                duration: 1.5,
                delay: 0.5,
                ease: 'back.out(1.7)'
            });
        }
    }

    setupIntersectionObservers() {
        // Enhanced intersection observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger specific animations based on element class
                    this.triggerElementAnimation(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements for animations
        const elementsToObserve = document.querySelectorAll(
            '.fade-in-up, .scale-in, .stat-card, .feature-card, .team-member'
        );
        
        elementsToObserve.forEach(el => {
            el.classList.add('fade-in-up');
            observer.observe(el);
        });

        // Stats counter animation
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateStats(entry.target);
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => statsObserver.observe(stat));
    }

    triggerElementAnimation(element) {
        if (typeof gsap === 'undefined') return;

        if (element.classList.contains('stat-card')) {
            gsap.fromTo(element, {
                opacity: 0,
                y: 50,
                scale: 0.9
            }, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: 'back.out(1.7)'
            });
        }

        if (element.classList.contains('feature-card')) {
            gsap.fromTo(element, {
                opacity: 0,
                y: 30
            }, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out'
            });
        }
    }

    animateStats(statElement) {
        const finalNumber = parseInt(statElement.textContent.replace(/[^0-9]/g, ''));
        const suffix = statElement.textContent.replace(/[0-9]/g, '');
        
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(statElement, {
                textContent: 0
            }, {
                textContent: finalNumber,
                duration: 2,
                ease: 'power2.out',
                snap: { textContent: 1 },
                onUpdate: function() {
                    statElement.textContent = Math.ceil(this.targets()[0].textContent) + suffix;
                }
            });
        }
    }

    initializeComponents() {
        // Initialize team slider
        this.initializeTeamSlider();
        
        // Initialize filter system
        this.initializeFilterSystem();
        
        // Initialize scroll effects
        this.initializeScrollEffects();
        
        // Initialize lazy loading
        this.initializeLazyLoading();
        
        // Initialize performance monitoring
        this.initializePerformanceMonitoring();
    }

    initializeTeamSlider() {
        const slider = document.getElementById('teamSlider');
        const members = document.querySelectorAll('.team-member');
        const nextBtn = document.querySelector('.slider-btn.next');
        const prevBtn = document.querySelector('.slider-btn.prev');
        const indicatorsContainer = document.getElementById('indicators');

        if (!slider || !members.length) return;

        this.createTeamIndicators();
        this.updateTeamSlider();
        
        // Enhanced auto-play for team slider
        if (this.isAutoPlaying) {
            this.startTeamAutoPlay();
        }

        // Event listeners
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextSlide());
        if (prevBtn) prevBtn.addEventListener('click', () => this.prevSlide());

        // Pause auto-play on hover
        slider.addEventListener('mouseenter', () => this.pauseTeamAutoPlay());
        slider.addEventListener('mouseleave', () => {
            if (this.isAutoPlaying) this.startTeamAutoPlay();
        });
    }

    createTeamIndicators() {
        const indicatorsContainer = document.getElementById('indicators');
        if (!indicatorsContainer) return;

        indicatorsContainer.innerHTML = '';
        
        for (let i = 0; i < this.totalMembers; i++) {
            const indicator = document.createElement('div');
            indicator.className = `indicator ${i === 0 ? 'active' : ''}`;
            indicator.style.cssText = `
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: ${i === 0 ? 'var(--primary-purple)' : 'var(--white-70)'};
                margin: 0 8px;
                cursor: pointer;
                transition: all 0.3s ease;
                border: 2px solid var(--white-100);
                box-shadow: 0 2px 8px rgba(147, 129, 255, 0.15);
            `;
            
            indicator.addEventListener('click', () => this.goToSlide(i));
            indicator.addEventListener('mouseenter', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(indicator, { scale: 1.3, duration: 0.2 });
                }
            });
            indicator.addEventListener('mouseleave', () => {
                if (typeof gsap !== 'undefined') {
                    gsap.to(indicator, { scale: 1, duration: 0.2 });
                }
            });
            
            indicatorsContainer.appendChild(indicator);
        }
    }

    updateTeamSlider() {
        const slider = document.getElementById('teamSlider');
        const members = document.querySelectorAll('.team-member');
        
        if (!slider || !members.length) return;

        const memberWidth = members[0].offsetWidth + 50; // Including gap
        const translateX = -(this.currentSlide * memberWidth);

        if (typeof gsap !== 'undefined') {
            gsap.to(slider, {
                x: translateX,
                duration: 0.8,
                ease: 'power2.inOut'
            });
        } else {
            slider.style.transform = `translateX(${translateX}px)`;
        }

        // Update active states
        members.forEach((member, index) => {
            member.classList.toggle('active', index === this.currentSlide);
            
            if (typeof gsap !== 'undefined') {
                if (index === this.currentSlide) {
                    gsap.to(member, {
                        scale: 1,
                        opacity: 1,
                        duration: 0.5,
                        ease: 'back.out(1.7)'
                    });
                } else {
                    gsap.to(member, {
                        scale: 0.85,
                        opacity: 0.6,
                        duration: 0.5,
                        ease: 'power2.out'
                    });
                }
            }
        });

        // Update indicators
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            const isActive = index === this.currentSlide;
            indicator.classList.toggle('active', isActive);
            indicator.style.background = isActive ? 'var(--primary-purple)' : 'var(--white-70)';
        });
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalMembers;
        this.updateTeamSlider();
    }

    prevSlide() {
        this.currentSlide = this.currentSlide === 0 ? this.totalMembers - 1 : this.currentSlide - 1;
        this.updateTeamSlider();
    }

    goToSlide(index) {
        if (index >= 0 && index < this.totalMembers) {
            this.currentSlide = index;
            this.updateTeamSlider();
        }
    }

    startTeamAutoPlay() {
        this.pauseTeamAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 4000);
    }

    pauseTeamAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    initializeFilterSystem() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filter = button.getAttribute('data-filter');
                this.filterContent(filter);
                
                // Animate button
                if (typeof gsap !== 'undefined') {
                    gsap.fromTo(button, {
                        scale: 0.95
                    }, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'back.out(1.7)'
                    });
                }
            });
        });

        // Initialize with default filter
        this.filterContent('frontend');
    }

    filterContent(filter) {
        const skillsLists = document.querySelectorAll('.skills-list');
        
        // Hide all sections
        skillsLists.forEach(section => {
            section.classList.add('hidden');
            if (typeof gsap !== 'undefined') {
                gsap.to(section, {
                    opacity: 0,
                    y: 20,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });

        // Show target section
        setTimeout(() => {
            const targetSection = document.getElementById(`${filter}-skills`);
            if (targetSection) {
                targetSection.classList.remove('hidden');
                
                if (typeof gsap !== 'undefined') {
                    gsap.fromTo(targetSection, {
                        opacity: 0,
                        y: 30
                    }, {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: 'back.out(1.7)'
                    });
                }
                
                this.animateSkillBars(targetSection);
            }
        }, 300);
    }

    animateSkillBars(section) {
        const skillBars = section.querySelectorAll('.skill-progress');
        
        skillBars.forEach((bar, index) => {
            const width = bar.getAttribute('data-width');
            
            setTimeout(() => {
                if (typeof gsap !== 'undefined') {
                    gsap.fromTo(bar, {
                        width: '0%'
                    }, {
                        width: `${width}%`,
                        duration: 1.5,
                        ease: 'power2.out'
                    });
                } else {
                    bar.style.width = `${width}%`;
                }
            }, index * 100);
        });
    }

    initializeScrollEffects() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            
            // Update scroll progress
            const progress = (scrollY / (documentHeight - windowHeight)) * 100;
            const progressBar = document.querySelector('.scroll-progress');
            if (progressBar) {
                progressBar.style.width = `${Math.min(progress, 100)}%`;
            }
            
            // Parallax effects
            this.updateParallaxEffects(scrollY);
            
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        }, { passive: true });
    }

    updateParallaxEffects(scrollY) {
        // Background circles parallax
        const circles = document.querySelectorAll('.bg-circle');
        circles.forEach((circle, index) => {
            const speed = 0.5 + (index * 0.2);
            const yPos = -(scrollY * speed);
            
            if (typeof gsap !== 'undefined') {
                gsap.set(circle, {
                    y: yPos,
                    rotation: scrollY * 0.1
                });
            } else {
                circle.style.transform = `translateY(${yPos}px) rotate(${scrollY * 0.1}deg)`;
            }
        });

        // Profile image parallax
        const profileImage = document.querySelector('.profile-image');
        if (profileImage) {
            const imageTop = profileImage.offsetTop;
            const imageHeight = profileImage.offsetHeight;
            const windowHeight = window.innerHeight;
            
            if (scrollY + windowHeight > imageTop && scrollY < imageTop + imageHeight) {
                const parallaxSpeed = 0.3;
                const yPos = (scrollY - imageTop) * parallaxSpeed;
                
                if (typeof gsap !== 'undefined') {
                    gsap.set(profileImage, { y: yPos });
                } else {
                    profileImage.style.transform = `translateY(${yPos}px)`;
                }
            }
        }
    }

    initializeLazyLoading() {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                        
                        // Fade in effect
                        if (typeof gsap !== 'undefined') {
                            gsap.fromTo(img, {
                                opacity: 0,
                                scale: 1.1
                            }, {
                                opacity: 1,
                                scale: 1,
                                duration: 0.6,
                                ease: 'power2.out'
                            });
                        }
                    }
                    
                    imageObserver.unobserve(img);
                }
            });
        });

        // Observe images with data-src
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    initializePerformanceMonitoring() {
        // Monitor performance and adjust animations accordingly
        let fps = 60;
        let lastTime = performance.now();
        let frameCount = 0;

        const measureFPS = () => {
            frameCount++;
            const currentTime = performance.now();
            
            if (currentTime >= lastTime + 1000) {
                fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
                frameCount = 0;
                lastTime = currentTime;
                
                // Adjust animation quality based on FPS
                this.adjustAnimationQuality(fps);
            }
            
            requestAnimationFrame(measureFPS);
        };

        measureFPS();
    }

    adjustAnimationQuality(fps) {
        const body = document.body;
        
        if (fps < 30) {
            body.classList.add('low-performance');
            body.classList.remove('high-performance');
        } else if (fps > 50) {
            body.classList.add('high-performance');
            body.classList.remove('low-performance');
        }
    }

    handleScroll() {
        if (this.isScrolling) return;
        
        this.isScrolling = true;
        
        requestAnimationFrame(() => {
            // Handle scroll-based animations and effects
            this.updateScrollBasedAnimations();
            this.isScrolling = false;
        });
    }

    updateScrollBasedAnimations() {
        const scrollY = window.scrollY;
        
        // Update header opacity based on scroll
        const header = document.querySelector('.header');
        if (header) {
            const opacity = Math.max(0.9, 1 - (scrollY / 200));
            header.style.background = `rgba(255, 255, 255, ${opacity})`;
        }
        
        // Update timeline progress
        const timelineWrapper = document.querySelector('.timeline-wrapper');
        const timelineProgress = document.querySelector('.timeline-line-progress');
        
        if (timelineWrapper && timelineProgress) {
            const rect = timelineWrapper.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
            timelineProgress.style.height = `${progress * 100}%`;
        }
    }

    handleResize() {
        // Recalculate dimensions and update layouts
        this.updateTeamSlider();
        
        // Update gallery track positioning
        const track = document.querySelector('.gallery-track');
        if (track) {
            track.style.transform = 'translateX(0)';
        }
        
        // Update carousel positioning
        const carousel = document.getElementById('carousel');
        if (carousel) {
            carousel.scrollLeft = 0;
        }
    }

    // Utility functions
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
        };
    }

    debounce(func, wait, immediate) {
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
    }

    // Enhanced smooth scroll function
    smoothScrollTo(target, duration = 1000) {
        const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
        if (!targetElement) return;

        const targetPosition = targetElement.offsetTop - (document.querySelector('.header')?.offsetHeight || 0);
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = this.easeInOutQuart(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };

        requestAnimationFrame(animation);
    }

    // Easing function for smooth scroll
    easeInOutQuart(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t * t + b;
        t -= 2;
        return -c / 2 * (t * t * t * t - 2) + b;
    }

    // Public method to reinitialize components (useful for dynamic content)
    reinitialize() {
        this.setupEventListeners();
        this.initializeComponents();
        this.setupIntersectionObservers();
    }

    // Clean up method
    destroy() {
        // Remove event listeners
        window.removeEventListener('scroll', this.throttledScroll);
        window.removeEventListener('resize', this.debouncedResize);
        
        // Clear intervals
        this.pauseTeamAutoPlay();
        
        // Stop videos
        if (this.currentlyPlayingVideo) {
            this.currentlyPlayingVideo.pause();
        }
        
        // Remove GSAP ScrollTriggers
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        }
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

// Enhanced console styling for development
if (process?.env?.NODE_ENV === 'development') {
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
if ('serviceWorker' in navigator) {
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

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioController;
}

