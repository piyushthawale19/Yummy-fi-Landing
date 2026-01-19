/**
 * YUMMY-FI - Premium Restaurant Website
 * Main JavaScript File
 * All interactions, animations, and functionality
 */

// =====================================
// DOM Elements
// =====================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const menuTrack = document.getElementById('menuTrack');
const testimonialsTrack = document.getElementById('testimonialsTrack');
const faqItems = document.querySelectorAll('.faq-item');

// =====================================
// Initialize on DOM Load
// =====================================
document.addEventListener('DOMContentLoaded', () => {
    // Show content immediately
    document.body.style.opacity = '1';

    initNavbar();
    initSmoothScroll();
    initScrollAnimations();
    initMenuCarousel();
    initTestimonialsCarousel();
    initFAQAccordion();
    initActiveNavLink();
    initRotatingText();
    initTypingText();
    initHeroVideo(); // Hero video modal and parallax
    initHeroParallax(); // Hero scroll parallax effect
    // initScrollFloat(); // GSAP scroll float animation - DISABLED

    // Trigger initial animations for visible elements
    setTimeout(() => {
        triggerVisibleAnimations();
    }, 100);
});

// =====================================
// ROTATING TEXT ANIMATION
// =====================================
function initRotatingText() {
    const rotatingTextElement = document.getElementById('rotatingText');
    if (!rotatingTextElement) return;

    const texts = [
        'Fresh Parcels',
        'Homely Meals',
        'Tasty Food',
        'Quick Delivery',
        'Made with Love'
    ];

    let currentIndex = 0;
    const rotationInterval = 2500;
    const staggerDuration = 0.03;

    function splitTextToChars(text) {
        return text.split('').map((char, index) => {
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.animationDelay = `${index * staggerDuration}s`;
            return span;
        });
    }

    function animateText(text, isEntering = true) {
        rotatingTextElement.innerHTML = '';
        const chars = splitTextToChars(text);

        chars.forEach((char, index) => {
            if (!isEntering) {
                char.classList.add('exit');
                // Reverse stagger for exit (last to first)
                char.style.animationDelay = `${(chars.length - 1 - index) * staggerDuration}s`;
            }
            rotatingTextElement.appendChild(char);
        });
    }

    function rotateText() {
        // Exit animation
        const currentChars = rotatingTextElement.querySelectorAll('.char');
        currentChars.forEach((char, index) => {
            char.classList.add('exit');
            char.style.animationDelay = `${(currentChars.length - 1 - index) * staggerDuration}s`;
        });

        // Wait for exit animation to complete, then show new text
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % texts.length;
            animateText(texts[currentIndex], true);
        }, currentChars.length * staggerDuration * 1000 + 300);
    }

    // Initialize with first text
    animateText(texts[currentIndex], true);

    // Start rotation
    setInterval(rotateText, rotationInterval);
}

// =====================================
// TYPING TEXT ANIMATION
// =====================================
function initTypingText() {
    const typingTextElement = document.getElementById('typingText');
    if (!typingTextElement) return;

    const texts = [
        'Hygienic veg & non-veg meals for students, working professionals & families in Talegaon Dabhade',
        'Fresh homemade food delivered right to your doorstep!',
        'Skip the wait, skip the high prices. Just delicious food!',
        'Made with love, served with care. Order now on WhatsApp!'
    ];

    let currentTextIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;

    const typingSpeed = 50;      // Speed of typing
    const deletingSpeed = 30;    // Speed of deleting
    const pauseDuration = 2500;  // Pause after completing a sentence

    function type() {
        const currentText = texts[currentTextIndex];

        if (isDeleting) {
            // Deleting text
            typingTextElement.textContent = currentText.substring(0, currentCharIndex - 1);
            currentCharIndex--;

            if (currentCharIndex === 0) {
                isDeleting = false;
                currentTextIndex = (currentTextIndex + 1) % texts.length;
                setTimeout(type, 500); // Pause before typing next
            } else {
                setTimeout(type, deletingSpeed);
            }
        } else {
            // Typing text
            typingTextElement.textContent = currentText.substring(0, currentCharIndex + 1);
            currentCharIndex++;

            if (currentCharIndex === currentText.length) {
                // Finished typing, pause then start deleting
                isDeleting = true;
                setTimeout(type, pauseDuration);
            } else {
                // Variable speed for natural typing feel
                const speed = typingSpeed + Math.random() * 30;
                setTimeout(type, speed);
            }
        }
    }

    // Start typing after a short delay
    setTimeout(type, 800);
}

// =====================================
// SCROLL FLOAT ANIMATION (GSAP)
// =====================================
function initScrollFloat() {
    // Check if GSAP is available
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP or ScrollTrigger not loaded. Scroll float animation disabled.');
        return;
    }

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Detect if mobile screen
    const isMobile = window.innerWidth <= 768;

    // Adjust animation settings for mobile
    const animationSettings = {
        duration: isMobile ? 0.8 : 1,
        stagger: isMobile ? 0.02 : 0.03,
        scrollStart: isMobile ? 'top bottom' : 'center bottom+=50%',
        scrollEnd: isMobile ? 'center center' : 'bottom bottom-=40%'
    };

    // Find all section headers with h2 elements
    const sectionHeaders = document.querySelectorAll('.section-header h2');

    sectionHeaders.forEach(header => {
        // Get the original text content (without emoji at the end)
        const originalText = header.textContent;

        // Split text into characters, preserving emojis at the end
        const textParts = originalText.match(/^(.*?)(\s*[\u{1F300}-\u{1F9FF}]+)?$/u);
        const mainText = textParts ? textParts[1] : originalText;
        const emoji = textParts && textParts[2] ? textParts[2] : '';

        // Clear the header and rebuild with character spans
        header.innerHTML = '';
        header.classList.add('scroll-float-title');

        // Create text wrapper
        const textWrapper = document.createElement('span');
        textWrapper.className = 'scroll-float-text';

        // Split main text into characters
        mainText.split('').forEach(char => {
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = char === ' ' ? '\u00A0' : char;
            textWrapper.appendChild(span);
        });

        header.appendChild(textWrapper);

        // Add emoji back if it exists
        if (emoji) {
            const emojiSpan = document.createElement('span');
            emojiSpan.textContent = emoji;
            emojiSpan.style.display = 'inline-block';
            header.appendChild(emojiSpan);
        }

        // Get all character elements
        const chars = textWrapper.querySelectorAll('.char');

        // Apply GSAP animation with ScrollTrigger
        gsap.fromTo(
            chars,
            {
                opacity: 0,
                yPercent: 120,
                scaleY: 2.3,
                scaleX: 0.7,
                transformOrigin: '50% 0%'
            },
            {
                duration: animationSettings.duration,
                ease: 'back.inOut(2)',
                opacity: 1,
                yPercent: 0,
                scaleY: 1,
                scaleX: 1,
                stagger: animationSettings.stagger,
                scrollTrigger: {
                    trigger: header,
                    start: animationSettings.scrollStart,
                    end: animationSettings.scrollEnd,
                    scrub: true
                }
            }
        );
    });

    // Refresh ScrollTrigger on resize
    window.addEventListener('resize', () => {
        ScrollTrigger.refresh();
    });
}

// =====================================
// TRIGGER VISIBLE ANIMATIONS IMMEDIATELY
// =====================================
function triggerVisibleAnimations() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('active');
        }
    });
}

// =====================================
// NAVBAR FUNCTIONALITY
// =====================================
function initNavbar() {
    // Scroll effect for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// =====================================
// SMOOTH SCROLL
// =====================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =====================================
// ACTIVE NAV LINK ON SCROLL
// =====================================
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        const navbarHeight = navbar.offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 100;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// =====================================
// SCROLL REVEAL ANIMATIONS
// =====================================
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add small delay for staggered effect
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, 50);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

// =====================================
// MENU CAROUSEL
// =====================================
function initMenuCarousel() {
    const track = menuTrack;
    if (!track) return;

    const cards = track.querySelectorAll('.menu-card');
    const prevBtn = document.getElementById('menuPrev');
    const nextBtn = document.getElementById('menuNext');
    const dotsContainer = document.getElementById('menuDots');

    let currentIndex = 0;
    let autoSlideInterval;

    function getCardsPerView() {
        const width = window.innerWidth;
        if (width <= 480) return 1;
        if (width <= 768) return 2;
        if (width <= 1024) return 3;
        return 4;
    }

    function getMaxIndex() {
        const cardsPerView = getCardsPerView();
        return Math.max(0, cards.length - cardsPerView);
    }

    function getCardWidth() {
        const card = cards[0];
        if (!card) return 300;
        const style = getComputedStyle(track);
        const gap = parseInt(style.gap) || 32;
        return card.offsetWidth + gap;
    }

    // Create dots
    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        const maxIndex = getMaxIndex();

        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement('div');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateCarousel() {
        const cardWidth = getCardWidth();
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

        // Update dots
        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.carousel-dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }
    }

    function goToSlide(index) {
        const maxIndex = getMaxIndex();
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        updateCarousel();
        resetAutoSlide();
    }

    function nextSlide() {
        const maxIndex = getMaxIndex();
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateCarousel();
    }

    function prevSlide() {
        const maxIndex = getMaxIndex();
        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
        updateCarousel();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 4000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
    }

    // Handle resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const maxIndex = getMaxIndex();
            currentIndex = Math.min(currentIndex, maxIndex);
            createDots();
            updateCarousel();
        }, 100);
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (diff > swipeThreshold) {
            nextSlide();
            resetAutoSlide();
        } else if (diff < -swipeThreshold) {
            prevSlide();
            resetAutoSlide();
        }
    }

    // Initialize
    createDots();
    updateCarousel();
    startAutoSlide();
}

// =====================================
// TESTIMONIALS CAROUSEL
// =====================================
function initTestimonialsCarousel() {
    const track = testimonialsTrack;
    if (!track) return;

    const cards = track.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');

    let currentIndex = 0;
    let autoSlideInterval;

    function getCardsPerView() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 900) return 2;
        return 3;
    }

    function getCardWidth() {
        const card = cards[0];
        if (!card) return 350;
        const style = getComputedStyle(track);
        const gap = parseInt(style.gap) || 24;
        return card.offsetWidth + gap;
    }

    function getMaxIndex() {
        return Math.max(0, cards.length - getCardsPerView());
    }

    function updateCarousel() {
        const cardWidth = getCardWidth();
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }

    function nextSlide() {
        const maxIndex = getMaxIndex();
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateCarousel();
    }

    function prevSlide() {
        const maxIndex = getMaxIndex();
        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
        updateCarousel();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
    }

    // Handle resize
    window.addEventListener('resize', () => {
        const maxIndex = getMaxIndex();
        currentIndex = Math.min(currentIndex, maxIndex);
        updateCarousel();
    });

    // Touch support
    let touchStartX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;

        if (diff > 50) {
            nextSlide();
            resetAutoSlide();
        } else if (diff < -50) {
            prevSlide();
            resetAutoSlide();
        }
    }, { passive: true });

    startAutoSlide();
}

// =====================================
// FAQ ACCORDION
// =====================================
function initFAQAccordion() {
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active', !isActive);
        });
    });
}

// =====================================
// HERO VIDEO MODAL & CONTROLS
// =====================================
function initHeroVideo() {
    const heroVideo = document.getElementById('heroVideo');
    const heroVideoContainer = document.querySelector('.hero-video-container');
    const heroVideoYouTube = document.getElementById('heroVideoYouTube');
    const playBtn = document.getElementById('heroPlayBtn');
    const modal = document.getElementById('videoModal');
    const modalBackdrop = document.getElementById('videoModalBackdrop');
    const modalClose = document.getElementById('videoModalClose');
    const modalPlayer = document.getElementById('videoModalPlayer');

    // Handle video source switching (local vs YouTube fallback)
    function setupVideoFallback() {
        if (!heroVideo || !heroVideoContainer) return;

        let localVideoFailed = false;

        // Check if local video can play
        heroVideo.addEventListener('canplay', () => {
            if (!localVideoFailed) {
                console.log('✅ Local video loaded successfully');
                heroVideoContainer.classList.add('local-playing');
                heroVideoContainer.classList.remove('youtube-fallback');
            }
        });

        // Handle local video errors - switch to YouTube
        heroVideo.addEventListener('error', () => {
            console.log('⚠️ Local video failed to load, switching to YouTube...');
            localVideoFailed = true;
            heroVideoContainer.classList.remove('local-playing');
            heroVideoContainer.classList.add('youtube-fallback');
        });

        // Also check if video is empty/not loading after a timeout
        setTimeout(() => {
            if (heroVideo.readyState === 0 && !heroVideoContainer.classList.contains('local-playing')) {
                console.log('⚠️ Local video not loading, enabling YouTube fallback...');
                heroVideoContainer.classList.add('youtube-fallback');
            }
        }, 3000);

        // Try to play the local video
        heroVideo.play().catch((e) => {
            console.log('⚠️ Autoplay blocked, YouTube will be used as fallback:', e.message);
            // Don't switch to YouTube immediately on autoplay block
            // The video might still work with user interaction
        });
    }

    // Initialize video fallback logic
    setupVideoFallback();

    // Modal functionality (only if play button exists)
    if (!playBtn || !modal) return;

    // Open modal with video
    function openModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Start playing with sound
        if (modalPlayer) {
            modalPlayer.currentTime = 0;
            modalPlayer.muted = false;
            modalPlayer.play().catch(e => console.log('Video play failed:', e));
        }

        // Pause hero video
        if (heroVideo) {
            heroVideo.pause();
        }
    }

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';

        // Pause and reset modal player
        if (modalPlayer) {
            modalPlayer.pause();
            modalPlayer.currentTime = 0;
        }

        // Resume hero video
        if (heroVideo) {
            heroVideo.play().catch(e => console.log('Hero video play failed:', e));
        }
    }

    // Event listeners
    playBtn.addEventListener('click', openModal);

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', closeModal);
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// =====================================
// HERO PARALLAX SCROLL EFFECT (GoDaddy Style)
// =====================================
function initHeroParallax() {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');

    if (!hero) return;

    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;

        // Only apply parallax when hero is visible
        if (scrollY < heroHeight) {
            const scrollProgress = scrollY / heroHeight;
            const scrollOffset = scrollY * 0.4; // Parallax speed

            // Apply CSS custom properties for parallax
            hero.style.setProperty('--scroll-offset', `${scrollOffset}px`);
            hero.style.setProperty('--scroll-progress', scrollProgress);
            hero.classList.add('scrolled');

            // Parallax effect on content only (not video)
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrollOffset * 0.15}px)`;
                heroContent.style.opacity = 1 - (scrollProgress * 0.6);
            }
        } else {
            hero.classList.remove('scrolled');
        }

        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial call
    updateParallax();
}

// =====================================
// PERFORMANCE: Throttle scroll events
// =====================================
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttle to scroll-heavy functions
window.addEventListener('scroll', throttle(() => {
    // Parallax effect for hero (subtle)
    const hero = document.querySelector('.hero');
    if (hero && window.scrollY < window.innerHeight) {
        const scrolled = window.scrollY;
        hero.style.backgroundPositionY = `${scrolled * 0.3}px`;
    }
}, 16));

// =====================================
// PRELOAD CRITICAL IMAGES
// =====================================
function preloadImages() {
    const images = document.querySelectorAll('.menu-card-image img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const preloadImg = new Image();
            preloadImg.src = src;
        }
    });
}

preloadImages();

// =====================================
// CONSOLE EASTER EGG
// =====================================
console.log('%c🍱 Yummy-Fi', 'font-size: 24px; font-weight: bold; color: #F4B400; background: #7A0C0C; padding: 10px 20px; border-radius: 8px;');
console.log('%cFresh, Homely Parcels – Made with Care!', 'font-size: 14px; color: #7A0C0C;');
console.log('%cOrder via WhatsApp: +91 7219045837', 'font-size: 12px; color: #666;');

// =====================================
// TEAM CARDS AUTO-REVEAL (Mobile)
// =====================================
function initTeamCardsAutoReveal() {
    const teamSection = document.querySelector('.team-section');
    const teamCards = document.querySelectorAll('.team-card-uiverse');

    if (!teamSection || teamCards.length === 0) return;

    let currentIndex = 0;
    let intervalId = null;
    let isInView = false;

    function showCard(index) {
        // Remove active from all cards
        teamCards.forEach(card => card.classList.remove('active'));
        // Add active to current card
        if (teamCards[index]) {
            teamCards[index].classList.add('active');
        }
    }

    function cycleCards() {
        showCard(currentIndex);
        currentIndex = (currentIndex + 1) % teamCards.length;
    }

    function startCycle() {
        if (intervalId) return; // Already running
        cycleCards(); // Show first immediately
        intervalId = setInterval(cycleCards, 2500); // 2.5 seconds per card
    }

    function stopCycle() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
        teamCards.forEach(card => card.classList.remove('active'));
        currentIndex = 0;
    }

    // Intersection Observer to detect when section is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Check width dynamically each time (for DevTools testing)
            const isMobile = window.innerWidth <= 768;

            if (entry.isIntersecting && entry.intersectionRatio >= 0.2 && isMobile) {
                if (!isInView) {
                    isInView = true;
                    startCycle();
                }
            } else {
                if (isInView) {
                    isInView = false;
                    stopCycle();
                }
            }
        });
    }, { threshold: [0, 0.2, 0.5, 1] });

    observer.observe(teamSection);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initTeamCardsAutoReveal();
});

// Re-check on resize (in case user rotates device)
window.addEventListener('resize', throttle(() => {
    // If resized to desktop, remove any active states
    if (window.innerWidth > 768) {
        document.querySelectorAll('.team-card-uiverse').forEach(card => {
            card.classList.remove('active');
        });
    }
}, 250));
