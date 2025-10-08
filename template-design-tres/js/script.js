// ===== GLOBAL VARIABLES =====
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');
const header = document.getElementById('header');

// ===== MOBILE NAVIGATION TOGGLE =====
function toggleNavMenu() {
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
            
            // Toggle hamburger icon
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('show-menu')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }
}

// ===== CLOSE MENU WHEN CLICKING NAV LINKS =====
function closeNavOnLinkClick() {
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) {
                navMenu.classList.remove('show-menu');
                if (navToggle) {
                    const icon = navToggle.querySelector('i');
                    icon.className = 'fas fa-bars';
                }
            }
        });
    });
}

// ===== HEADER SCROLL EFFECT =====
function headerScrollEffect() {
    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY >= 50) {
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.backgroundColor = 'white';
                header.style.backdropFilter = 'none';
            }
        }
    });
}

// ===== TESTIMONIAL CAROUSEL =====
function initTestimonialCarousel() {
    const slides = document.querySelectorAll('.testimonial__slide');
    const dots = document.querySelectorAll('.testimonial__dot');
    let currentSlide = 0;
    let intervalId;

    if (slides.length === 0) return;

    // Show specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Show current slide
        slides[index].classList.add('active');
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    }

    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    // Auto rotate slides
    function startAutoRotate() {
        intervalId = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function stopAutoRotate() {
        clearInterval(intervalId);
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            stopAutoRotate();
            startAutoRotate(); // Restart auto rotation
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            stopAutoRotate();
            startAutoRotate();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            stopAutoRotate();
            startAutoRotate();
        }
    });

    // Pause on hover
    const testimonialContainer = document.querySelector('.testimonials__container');
    if (testimonialContainer) {
        testimonialContainer.addEventListener('mouseenter', stopAutoRotate);
        testimonialContainer.addEventListener('mouseleave', startAutoRotate);
    }

    // Initialize
    showSlide(0);
    startAutoRotate();
}

// ===== COURSE FILTERING =====
function initCourseFiltering() {
    const filterButtons = document.querySelectorAll('.filter__btn');
    const courseCards = document.querySelectorAll('.course__card');

    if (filterButtons.length === 0 || courseCards.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter courses
            courseCards.forEach(card => {
                const category = card.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===== FORM VALIDATION =====
function initFormValidation() {
    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name')?.trim();
            const email = formData.get('email')?.trim();
            const phone = formData.get('phone')?.trim();
            const message = formData.get('message')?.trim();
            
            let isValid = true;
            
            // Clear previous errors
            clearErrors();
            
            // Validate name
            if (!name || name.length < 2) {
                showError('name', 'Name must be at least 2 characters long');
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate phone
            const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
            if (!phone || !phoneRegex.test(phone)) {
                showError('phone', 'Please enter a valid phone number');
                isValid = false;
            }
            
            // Validate message
            if (!message || message.length < 10) {
                showError('message', 'Message must be at least 10 characters long');
                isValid = false;
            }
            
            if (isValid) {
                // Simulate form submission
                showSuccessMessage('Thank you! Your message has been sent successfully.');
                contactForm.reset();
            }
        });
    }

    // Newsletter form validation
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!email || !emailRegex.test(email)) {
                showToast('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate newsletter signup
            showToast('Thank you for subscribing to our newsletter!', 'success');
            emailInput.value = '';
        });
    }
}

// ===== HELPER FUNCTIONS FOR FORM VALIDATION =====
function showError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
        field.style.borderColor = '#e53e3e';
        
        // Create or update error message
        let errorElement = field.parentNode.querySelector('.form__error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'form__error';
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.form__error');
    const inputs = document.querySelectorAll('.form__input, .form__select, .form__textarea');
    
    errorElements.forEach(error => {
        error.style.display = 'none';
    });
    
    inputs.forEach(input => {
        input.style.borderColor = '#e2e8f0';
    });
}

function showSuccessMessage(message) {
    showToast(message, 'success');
}

function showToast(message, type = 'info') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
        <div class="toast__content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="toast__close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add toast styles
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#4299e1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        font-family: 'Inter', sans-serif;
    `;
    
    // Add animation keyframes if not already added
    if (!document.querySelector('#toast-animations')) {
        const style = document.createElement('style');
        style.id = 'toast-animations';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    // Close button functionality
    const closeBtn = toast.querySelector('.toast__close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        font-size: 1.2rem;
        opacity: 0.8;
        transition: opacity 0.3s ease;
    `;
    
    closeBtn.addEventListener('click', () => {
        removeToast(toast);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(toast)) {
            removeToast(toast);
        }
    }, 5000);
}

function removeToast(toast) {
    toast.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
        if (document.body.contains(toast)) {
            toast.remove();
        }
    }, 300);
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = header ? header.offsetHeight : 70;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ACTIVE NAV LINK HIGHLIGHTING =====
function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}` || 
                        (sectionId === 'home' && link.getAttribute('href').includes('index.html'))) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// ===== LAZY LOADING IMAGES =====
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// ===== SEARCH FUNCTIONALITY =====
function initSearchFunctionality() {
    const searchForm = document.querySelector('.search__form');
    const searchInput = document.querySelector('.search__input');
    const blogCards = document.querySelectorAll('.news__card');
    
    if (!searchForm || !searchInput) return;
    
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        performSearch();
    });
    
    // Real-time search as user types
    searchInput.addEventListener('input', debounce(performSearch, 300));
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        
        if (blogCards.length === 0) return;
        
        blogCards.forEach(card => {
            const title = card.querySelector('.news__title')?.textContent.toLowerCase();
            const excerpt = card.querySelector('.news__excerpt')?.textContent.toLowerCase();
            const category = card.querySelector('.news__category')?.textContent.toLowerCase();
            
            if (!query || 
                title?.includes(query) || 
                excerpt?.includes(query) || 
                category?.includes(query)) {
                card.style.display = 'block';
                card.style.opacity = '1';
            } else {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// ===== UTILITY FUNCTIONS =====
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

// ===== ANIMATION ON SCROLL =====
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.feature__card, .course__card, .news__card, .team__card');
    
    if ('IntersectionObserver' in window) {
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            animationObserver.observe(el);
        });
    }
}

// ===== INITIALIZE ALL FUNCTIONS =====
document.addEventListener('DOMContentLoaded', () => {
    toggleNavMenu();
    closeNavOnLinkClick();
    headerScrollEffect();
    initTestimonialCarousel();
    initCourseFiltering();
    initFormValidation();
    initSmoothScrolling();
    initActiveNavHighlight();
    initLazyLoading();
    initSearchFunctionality();
    initScrollAnimations();
    
    // Add loading animation removal
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1000);
    }
    
    console.log('Pinnacle Academy website initialized successfully!');
});

// ===== ADDITIONAL PAGE-SPECIFIC FUNCTIONS =====

// Timeline interaction for admissions page
function initTimelineInteraction() {
    const timelineItems = document.querySelectorAll('.timeline__item');
    
    timelineItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            item.classList.toggle('expanded');
        });
        
        // Stagger animation on load
        item.style.animationDelay = `${index * 0.2}s`;
    });
}

// Course details modal (for future enhancement)
function initCourseModal() {
    const courseCards = document.querySelectorAll('.course__card');
    
    courseCards.forEach(card => {
        const button = card.querySelector('.btn');
        if (button && button.textContent.includes('View Details')) {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const courseTitle = card.querySelector('.course__title').textContent;
                showToast(`Course details for "${courseTitle}" - Feature coming soon!`, 'info');
            });
        }
    });
}

// Gallery lightbox functionality
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery__item img');
    
    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            createLightbox(img.src, img.alt);
        });
        
        img.style.cursor = 'pointer';
    });
}

function createLightbox(src, alt) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox__backdrop"></div>
        <div class="lightbox__content">
            <img src="${src}" alt="${alt}">
            <button class="lightbox__close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const content = lightbox.querySelector('.lightbox__content');
    content.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
    `;
    
    const img = lightbox.querySelector('img');
    img.style.cssText = `
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
    `;
    
    const closeBtn = lightbox.querySelector('.lightbox__close');
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: -40px;
        background: white;
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(lightbox);
    
    // Animate in
    setTimeout(() => {
        lightbox.style.opacity = '1';
    }, 10);
    
    // Close functionality
    closeBtn.addEventListener('click', () => closeLightbox(lightbox));
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.className === 'lightbox__backdrop') {
            closeLightbox(lightbox);
        }
    });
    
    // ESC key to close
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            closeLightbox(lightbox);
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
}

function closeLightbox(lightbox) {
    lightbox.style.opacity = '0';
    setTimeout(() => {
        if (document.body.contains(lightbox)) {
            lightbox.remove();
        }
    }, 300);
}

// Initialize page-specific functions based on current page
function initPageSpecific() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch (currentPage) {
        case 'admissions.html':
            initTimelineInteraction();
            break;
        case 'courses.html':
            initCourseModal();
            break;
        case 'about.html':
            initGalleryLightbox();
            break;
    }
}

// Add page-specific initialization to DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    initPageSpecific();
});