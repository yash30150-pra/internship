/* ==========================================================================
   SHE CAN FOUNDATION - ADVANCED CORE INTERACTIVE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. LIGHT/DARK THEME TOGGLE ENGINE
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load theme from localStorage or default to system preference
    const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    htmlElement.setAttribute('data-theme', currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const theme = htmlElement.getAttribute('data-theme');
        let newTheme = 'dark';
        
        if (theme === 'dark') {
            newTheme = 'light';
        }
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });


    // ==========================================================================
    // 2. SUCCESS STORY TESTIMONIAL SLIDER
    // ==========================================================================
    const slider = document.getElementById('testimonial-slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('slide-prev');
    const nextBtn = document.getElementById('slide-next');
    const dotsContainer = document.getElementById('slider-dots-container');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoPlayTimer = null;

    // Dynamically create navigation dots
    const initDots = () => {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    };

    const updateSliderUI = () => {
        // Toggle active slide
        slides.forEach((slide, idx) => {
            if (idx === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Toggle active dot
        const dots = document.querySelectorAll('.slider-dot');
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSliderUI();
    };

    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSliderUI();
    };

    const goToSlide = (index) => {
        currentSlide = index;
        updateSliderUI();
        resetAutoPlay();
    };

    // Auto Play Helpers
    const startAutoPlay = () => {
        autoPlayTimer = setInterval(nextSlide, 6000);
    };

    const resetAutoPlay = () => {
        clearInterval(autoPlayTimer);
        startAutoPlay();
    };

    // Listeners
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });
    }

    // Initialize Slider
    if (slides.length > 0) {
        initDots();
        startAutoPlay();
    }


    // ==========================================================================
    // 3. INTERACTIVE STORYTELLING TAB ENGINE
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Deactivate active states
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            // Activate current selection
            btn.classList.add('active');
            const matchingPanel = document.getElementById(targetTab);
            if (matchingPanel) {
                matchingPanel.classList.add('active');
            }
        });
    });


    // ==========================================================================
    // 4. ADVANCED FORM VALIDATION ENGINE
    // ==========================================================================
    
    // Helper to display errors and toggle classes
    const setFieldError = (inputEl, errorEl, message) => {
        const groupEl = inputEl.closest('.form-group') || inputEl.closest('.footer-form');
        
        if (message) {
            errorEl.innerText = message;
            errorEl.style.opacity = '1';
            groupEl.classList.add('invalid');
            groupEl.classList.remove('valid');
        } else {
            errorEl.innerText = '';
            errorEl.style.opacity = '0';
            groupEl.classList.remove('invalid');
            groupEl.classList.add('valid');
        }
    };

    // Helper to clear validation states
    const clearFieldStates = (inputEl, errorEl) => {
        const groupEl = inputEl.closest('.form-group') || inputEl.closest('.footer-form');
        errorEl.innerText = '';
        errorEl.style.opacity = '0';
        groupEl.classList.remove('invalid');
        groupEl.classList.remove('valid');
    };

    // --- Pledge Form Validation ---
    const pledgeForm = document.getElementById('pledge-form');
    const nameInput = document.getElementById('user-name');
    const nameError = document.getElementById('error-user-name');
    
    const causeInput = document.getElementById('cause-type');
    const causeError = document.getElementById('error-cause-type');
    
    const messageInput = document.getElementById('user-message');
    const messageError = document.getElementById('error-user-message');

    const modalFormContent = document.getElementById('modal-form-content');
    const modalSuccessContent = document.getElementById('modal-success-content');

    // Real-time listener checks
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            if (nameInput.value.trim().length >= 3) {
                setFieldError(nameInput, nameError, null);
            }
        });
    }

    if (causeInput) {
        causeInput.addEventListener('change', () => {
            if (causeInput.value !== "") {
                setFieldError(causeInput, causeError, null);
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener('input', () => {
            if (messageInput.value.trim().length >= 10) {
                setFieldError(messageInput, messageError, null);
            }
        });
    }

    // Submit Validation Check
    if (pledgeForm) {
        pledgeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Name validation
            const nameVal = nameInput.value.trim();
            if (nameVal === "") {
                setFieldError(nameInput, nameError, "Please enter your name.");
                isValid = false;
            } else if (nameVal.length < 3) {
                setFieldError(nameInput, nameError, "Name must be at least 3 characters.");
                isValid = false;
            } else {
                setFieldError(nameInput, nameError, null);
            }

            // Cause validation
            if (causeInput.value === "") {
                setFieldError(causeInput, causeError, "Please select an area of support.");
                isValid = false;
            } else {
                setFieldError(causeInput, causeError, null);
            }

            // Message validation
            const msgVal = messageInput.value.trim();
            if (msgVal === "") {
                setFieldError(messageInput, messageError, "Please share a message of support.");
                isValid = false;
            } else if (msgVal.length < 10) {
                setFieldError(messageInput, messageError, "Encouragement notes should be at least 10 characters.");
                isValid = false;
            } else {
                setFieldError(messageInput, messageError, null);
            }

            // Submitting if valid
            if (isValid) {
                const causeText = causeInput.options[causeInput.selectedIndex].text;
                
                // Set success card data
                document.getElementById('success-user-name').innerText = nameVal;
                document.getElementById('success-pledge-cause').innerText = causeText;
                document.getElementById('success-pledge-quote').innerText = `"${msgVal}"`;

                // Swap views
                modalFormContent.classList.add('hidden');
                modalSuccessContent.classList.remove('hidden');
            } else {
                // Focus first invalid element
                const firstInvalid = pledgeForm.querySelector('.form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea');
                if (firstInvalid) firstInvalid.focus();
            }
        });
    }

    // --- Newsletter Form Validation ---
    const newsletterForm = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const emailError = document.getElementById('error-newsletter-email');

    if (emailInput) {
        emailInput.addEventListener('input', () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(emailInput.value.trim())) {
                setFieldError(emailInput, emailError, null);
            }
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailVal = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailVal === "") {
                setFieldError(emailInput, emailError, "Please enter an email address.");
            } else if (!emailRegex.test(emailVal)) {
                setFieldError(emailInput, emailError, "Please enter a valid email (e.g., name@example.com).");
            } else {
                setFieldError(emailInput, emailError, null);
                
                // Visual success feedback
                const subscribeBtn = newsletterForm.querySelector('button[type="submit"]');
                const originalBtnContent = subscribeBtn.innerHTML;
                
                subscribeBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
                subscribeBtn.style.background = '#34c759';
                emailInput.value = '';
                emailInput.disabled = true;
                subscribeBtn.disabled = true;
                
                // Show floating alert message
                const successMsg = document.createElement('div');
                successMsg.className = 'error-container';
                successMsg.style.color = '#34c759';
                successMsg.style.fontWeight = '600';
                successMsg.innerText = "Subscription active! Thank you for staying updated.";
                newsletterForm.appendChild(successMsg);

                setTimeout(() => {
                    subscribeBtn.innerHTML = originalBtnContent;
                    subscribeBtn.style.background = '';
                    emailInput.disabled = false;
                    subscribeBtn.disabled = false;
                    successMsg.remove();
                    clearFieldStates(emailInput, emailError);
                }, 4000);
            }
        });
    }


    // ==========================================================================
    // 5. MODAL SYSTEM EVENT HANDLERS
    // ==========================================================================
    const modal = document.getElementById('action-modal');
    const triggerButtons = document.querySelectorAll('.trigger-modal');
    const closeModalButton = document.getElementById('close-modal');
    const successCloseButton = document.getElementById('btn-success-close');

    const openModal = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            if (pledgeForm) pledgeForm.reset();
            // Reset validation states
            if (nameInput) clearFieldStates(nameInput, nameError);
            if (causeInput) clearFieldStates(causeInput, causeError);
            if (messageInput) clearFieldStates(messageInput, messageError);
            modalFormContent.classList.remove('hidden');
            modalSuccessContent.classList.add('hidden');
        }, 400);
    };

    triggerButtons.forEach(btn => btn.addEventListener('click', openModal));
    if (closeModalButton) closeModalButton.addEventListener('click', closeModal);
    if (successCloseButton) successCloseButton.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });


    // ==========================================================================
    // 6. COUNT-UP STATS ANIMATIONS
    // ==========================================================================
    const stats = document.querySelectorAll('.stat-number');
    const startCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        let count = 0;
        const duration = 1800;
        const stepTime = Math.max(Math.floor(duration / target), 15);
        
        const counter = setInterval(() => {
            const increment = Math.ceil(target / (duration / stepTime));
            count += increment;
            
            if (count >= target) {
                el.innerText = target.toLocaleString();
                clearInterval(counter);
            } else {
                el.innerText = count.toLocaleString();
            }
        }, stepTime);
    };


    // ==========================================================================
    // 7. SCROLL INTERSECTION OBSERVER FOR TRANSITIONS
    // ==========================================================================
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Trigger stats count-up if they reside in the active visible section
                if (entry.target.classList.contains('about-section') || entry.target.contains(document.querySelector('.stats-grid'))) {
                    stats.forEach(stat => {
                        if (stat.innerText === '0') {
                            startCounter(stat);
                        }
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll('.scroll-reveal');
    scrollElements.forEach(el => revealObserver.observe(el));

    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    stats.forEach(stat => {
                        if (stat.innerText === '0') {
                            startCounter(stat);
                        }
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        statsObserver.observe(statsGrid);
    }
});
