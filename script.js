/* -------------------------------------------------------------
   SANDHIYA R M | INTERACTIVITY ENGINE (script.js)
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. PAGE LOADING PRELOADER
    // ---------------------------------------------------------
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
        }, 800); // Elegant wait for styling assets
    });

    // ---------------------------------------------------------
    // 2. THEME SWITCHER (DARK / LIGHT MODE - DEFAULT DARK)
    // ---------------------------------------------------------
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check saved local preferences (Default to Dark Theme)
    const savedTheme = localStorage.getItem('srm-portfolio-theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
    } else {
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    }

    // Toggle button handler
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeIcon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
        localStorage.setItem('srm-portfolio-theme', isLight ? 'light' : 'dark');
    });

    // ---------------------------------------------------------
    // 3. RESPONSIVE MOBILE NAVIGATION MENU
    // ---------------------------------------------------------
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const menuIcon = menuToggle.querySelector('i');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isActive = navMenu.classList.contains('active');
        menuIcon.className = isActive ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.className = 'fa-solid fa-bars';
        });
    });

    // ---------------------------------------------------------
    // 4. SCROLL PROGRESS INDICATOR & HEADER SCROLL STYLING
    // ---------------------------------------------------------
    const scrollProgress = document.getElementById('scrollProgress');
    const header = document.querySelector('.glass-header');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progressPct = (scrollTop / scrollHeight) * 100;
        
        scrollProgress.style.width = `${progressPct}%`;

        // Floating Navbar scroll collapse style
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ---------------------------------------------------------
    // 5. CUSTOM CURSOR & CURSOR GLOW LEAP TRACKER
    // ---------------------------------------------------------
    const customCursor = document.getElementById('customCursor');
    const cursorGlow = document.getElementById('cursorGlow');
    
    // Mouse coords variables
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Lerp algorithm for satisfying lag-glow tracking
    function animateCursor() {
        // Linear Interpolation: Current = Current + (Target - Current) * EaseFactor
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;

        customCursor.style.left = `${cursorX}px`;
        customCursor.style.top = `${cursorY}px`;
        
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;

        requestAnimationFrame(animateCursor);
    }
    
    // Initialize animation loop only on fine-pointer screens
    if (window.matchMedia('(pointer: fine)').matches) {
        requestAnimationFrame(animateCursor);

        // Hover expand effects on links/buttons
        const hoverables = document.querySelectorAll('a, button, input, textarea, .lightbox-trigger, .cert-tab-btn');
        hoverables.forEach(elem => {
            elem.addEventListener('mouseenter', () => {
                customCursor.classList.add('hovered');
                cursorGlow.classList.add('hovered');
            });
            elem.addEventListener('mouseleave', () => {
                customCursor.classList.remove('hovered');
                cursorGlow.classList.remove('hovered');
            });
        });
    } else {
        // Remove cursors on touchscreen
        customCursor.style.display = 'none';
        cursorGlow.style.display = 'none';
    }

    // ---------------------------------------------------------
    // 6. INTERACTIVE HTML5 CANVAS BACKGROUND PARTICLES
    // ---------------------------------------------------------
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    let particles = [];
    let particleCount = 65;

    // Handle Resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }
    window.addEventListener('resize', resizeCanvas);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle Object
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce boundaries
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

            // Mouse proximity repulsion
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                const force = (100 - dist) / 100;
                this.x -= (dx / dist) * force * 2;
                this.y -= (dy / dist) * force * 2;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            // Render depending on theme accent colors
            const particleColor = document.body.classList.contains('light-theme') 
                ? `rgba(180, 140, 252, ${this.opacity * 0.5})` 
                : `rgba(180, 140, 252, ${this.opacity})`;
            ctx.fillStyle = particleColor;
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        // Adjust quantity for narrow mobile formats to preserve battery/CPU
        if (window.innerWidth < 768) {
            particleCount = 30;
        } else {
            particleCount = 65;
        }
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function runParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(runParticles);
    }

    initParticles();
    requestAnimationFrame(runParticles);

    // ---------------------------------------------------------
    // 7. HERO SECTION ANIMATED TYPING ENGINE
    // ---------------------------------------------------------
    const typingText = document.getElementById('typing-text');
    const phrases = ["Electronics & Computer Engineering Student.", "3rd Year ECE Student.", "Techathon Participant.", "Aspiring Software Engineer.", "Lifelong Learner."];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeDelay = 120;

    function typeEngine() {
        const currentPhrase = phrases[phraseIdx];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
            typeDelay = 60; // Faster deletion
        } else {
            typingText.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
            typeDelay = 120; // Natural typing pace
        }

        if (!isDeleting && charIdx === currentPhrase.length) {
            isDeleting = true;
            typeDelay = 2000; // Pause at full word
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typeDelay = 400; // Small pause before typing next
        }

        setTimeout(typeEngine, typeDelay);
    }
    
    // Start typing cycle
    setTimeout(typeEngine, 1000);

    // ---------------------------------------------------------
    // 8. INTERSECTIONOBSERVER VIEWPORT ANIMATIONS
    // ---------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-fade-in');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Stop observing once element is animated in
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Active Link Scroll Highlight Sync
    const sections = document.querySelectorAll('section');
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3
    });
    sections.forEach(s => scrollObserver.observe(s));

    // ---------------------------------------------------------
    // 9. ANIMATED STATISTICS & ACTIVE SKILL BARS
    // ---------------------------------------------------------
    const statNums = document.querySelectorAll('.stat-num');
    const progressFills = document.querySelectorAll('.progress-bar-fill');
    const progressCircles = document.querySelectorAll('.progress-circle');

    // Stats counter trigger
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNums.forEach(num => {
                    const targetVal = parseInt(num.getAttribute('data-val'));
                    let currentVal = 0;
                    const duration = 1500; // Counter total speed
                    const interval = Math.floor(duration / targetVal);
                    
                    const counter = setInterval(() => {
                        currentVal++;
                        num.textContent = currentVal;
                        if (currentVal === targetVal) {
                            clearInterval(counter);
                        }
                    }, interval);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const aboutSection = document.getElementById('about');
    if (aboutSection) statsObserver.observe(aboutSection);

    // Linear and Circular Skill trigger on Skills Section entry
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Populate Linear Bars
                progressFills.forEach(fill => {
                    const widthVal = fill.getAttribute('data-width');
                    fill.style.width = widthVal;
                });

                // Populate Circular SVGs
                progressCircles.forEach(circle => {
                    const pctVal = parseInt(circle.getAttribute('data-pct'));
                    // Circle circumference formula (2 * PI * r) where r = 40 => ~251.2
                    const circumference = 2 * Math.PI * 40;
                    const strokeOffset = circumference - (pctVal / 100) * circumference;
                    circle.style.strokeDashoffset = strokeOffset;
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) skillsObserver.observe(skillsSection);

    // ---------------------------------------------------------
    // 10. MOUSE SPOTLIGHT GRADIENT MASK CARD TRACKER
    // ---------------------------------------------------------
    const spotlightCards = document.querySelectorAll('.spotlight-card');
    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ---------------------------------------------------------
    // 11. CERTIFICATE TAB MASONRY FILTERING
    // ---------------------------------------------------------
    const tabBtns = document.querySelectorAll('.cert-tab-btn');
    const certCards = document.querySelectorAll('.cert-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Adjust active btn tab indicators
            tabBtns.forEach(t => t.classList.remove('active'));
            btn.classList.add('active');

            const filterVal = btn.getAttribute('data-filter');

            certCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterVal === 'all' || filterVal === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // Sync animation transition
                }
            });
        });
    });

    // ---------------------------------------------------------
    // 12. CERTIFICATE CUSTOM INTERACTIVE LIGHTBOX MODAL
    // ---------------------------------------------------------
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.querySelector('.lightbox-close');
    const lightboxTriggers = document.querySelectorAll('.lightbox-trigger');

    lightboxTriggers.forEach(img => {
        img.addEventListener('click', () => {
            lightboxModal.style.display = 'block';
            lightboxImage.src = img.src;
            lightboxCaption.textContent = img.alt;
            
            // Lock background scroll when zoom view is active
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {
        lightboxModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    closeBtn.addEventListener('click', closeLightbox);
    
    // Close on clicking outside lightbox container
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // ---------------------------------------------------------
    // 13. TESTIMONIALS CAROUSEL SLIDER CONTROLS
    // ---------------------------------------------------------
    const carouselWrapper = document.getElementById('carouselWrapper');
    if (carouselWrapper) {
        const slides = document.querySelectorAll('.carousel-slide');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const indicatorsContainer = document.getElementById('carouselIndicators');

        let currentSlide = 0;
        const slideCount = slides.length;
        let slideTimer;

        // Populate dynamic carousel slide indicator dots
        for (let i = 0; i < slideCount; i++) {
            const dot = document.createElement('div');
            dot.className = `indicator-dot ${i === 0 ? 'active' : ''}`;
            dot.setAttribute('data-idx', i);
            indicatorsContainer.appendChild(dot);
        }
        const dots = document.querySelectorAll('.indicator-dot');

        function updateCarousel() {
            // Slide shifting layout
            carouselWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Adjust classes
            slides.forEach((slide, idx) => {
                slide.classList.remove('active');
                if (idx === currentSlide) {
                    slide.classList.add('active');
                }
            });

            dots.forEach((dot, idx) => {
                dot.classList.remove('active');
                if (idx === currentSlide) {
                    dot.classList.add('active');
                }
            });
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slideCount;
            updateCarousel();
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + slideCount) % slideCount;
            updateCarousel();
        }

        // Bind arrows
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetTimer();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetTimer();
        });

        // Bind dots
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                currentSlide = parseInt(dot.getAttribute('data-idx'));
                updateCarousel();
                resetTimer();
            });
        });

        // Start auto cycle timer
        function startTimer() {
            slideTimer = setInterval(nextSlide, 5000);
        }

        function resetTimer() {
            clearInterval(slideTimer);
            startTimer();
        }

        startTimer();
    }

    // ---------------------------------------------------------
    // 14. CONTACT FORM BEAUTIFUL FEEDBACK VALIDATION
    // ---------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('contactName').value.trim();
        const emailVal = document.getElementById('contactEmail').value.trim();
        const msgVal = document.getElementById('contactMessage').value.trim();

        if (!nameVal || !emailVal || !msgVal) {
            formStatus.className = 'form-status-msg error';
            formStatus.textContent = 'Please fill out all fields before submitting.';
            return;
        }

        // Simulating robust secure async submit
        formStatus.className = 'form-status-msg';
        formStatus.style.color = 'var(--text-secondary)';
        formStatus.textContent = 'Sending message securely...';

        setTimeout(() => {
            formStatus.className = 'form-status-msg success';
            formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${nameVal}! Your message has been sent successfully.`;
            
            // Clear Form fields
            contactForm.reset();
            
            // Reset status after a few seconds
            setTimeout(() => {
                formStatus.style.opacity = '0';
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.style.opacity = '1';
                }, 500);
            }, 6000);
        }, 1500);
    });
});
