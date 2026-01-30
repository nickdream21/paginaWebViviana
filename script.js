// ============================================
// MODERN JAVASCRIPT - SERVICIOS GENERALES VIVIANA
// ============================================

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHeroSlider();
    initTypewriter();
    initScrollEffects();
    initTabs();
    initCounters();
    initBackToTop();
    initSmoothScroll();
    initAnimations();
    initChatbot();
});

// ========== HERO SLIDER ==========
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const hero = document.querySelector('.hero');

    if (slides.length === 0) return;

    let currentSlide = 0;
    let autoPlayInterval;

    // Change slide function
    function changeSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Add active class to current slide and indicator
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    // Next slide
    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        changeSlide(next);
    }

    // Previous slide
    function prevSlide() {
        let prev = (currentSlide - 1 + slides.length) % slides.length;
        changeSlide(prev);
    }

    // Auto play
    function startAutoPlay() {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextSlide, 5000); // Change every 5 seconds
    }

    function stopAutoPlay() {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
    }

    // Event listeners for controls
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        });
    }

    // Event listeners for indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            changeSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        }
    });

    // Touch/Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    if (hero) {
        hero.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        hero.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            // Swipe left
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        }
        if (touchEndX > touchStartX + 50) {
            // Swipe right
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        }
    }

    // Start autoplay
    startAutoPlay();
}

// ========== TYPEWRITER EFFECT ==========
function initTypewriter() {
    const element = document.getElementById('heroSubtitle');
    if (!element) return;

    // Get texts array from data attribute
    const textsAttr = element.getAttribute('data-texts');
    if (!textsAttr) return;

    let texts;
    try {
        texts = JSON.parse(textsAttr);
    } catch (e) {
        console.error('Error parsing data-texts:', e);
        return;
    }

    if (!texts || texts.length === 0) return;

    let textIndex = 0;
    let charIndex = 0;
    let currentText = '';
    let isDeleting = false;
    const typeSpeed = 50;
    const deleteSpeed = 30;
    const pauseBeforeDelete = 2500;
    const pauseBeforeType = 500;

    function getDisplayText(text, index) {
        let displayText = text.substring(0, index);
        // If we're at the last character and it's a period, make it red
        if (index === text.length && text.charAt(text.length - 1) === '.') {
            displayText = text.substring(0, text.length - 1) + '<span class="text-red">.</span>';
        }
        return displayText;
    }

    function type() {
        const currentFullText = texts[textIndex];

        if (isDeleting) {
            // Deleting characters
            charIndex--;
            element.innerHTML = getDisplayText(currentFullText, charIndex);

            if (charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                element.classList.remove('finished');
                setTimeout(type, pauseBeforeType);
            } else {
                setTimeout(type, deleteSpeed);
            }
        } else {
            // Typing characters
            charIndex++;
            element.innerHTML = getDisplayText(currentFullText, charIndex);

            if (charIndex === currentFullText.length) {
                // Finished typing, pause then start deleting
                element.classList.add('finished');
                setTimeout(() => {
                    element.classList.remove('finished');
                    isDeleting = true;
                    setTimeout(type, deleteSpeed);
                }, pauseBeforeDelete);
            } else {
                // Variable speed for natural effect
                const char = currentFullText.charAt(charIndex - 1);
                let speed = typeSpeed;

                if (char === ',' || char === '.') {
                    speed = 200;
                } else if (char === ' ') {
                    speed = typeSpeed + Math.random() * 30;
                } else {
                    speed = typeSpeed + Math.random() * 40;
                }

                setTimeout(type, speed);
            }
        }
    }

    // Wait for the title animation to complete before starting
    setTimeout(type, 1200);
}

// ========== NAVIGATION ==========
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Toggle mobile menu
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ========== SCROLL EFFECTS ==========
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with data-aos attribute
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        const delay = el.getAttribute('data-aos-delay');
        if (delay) {
            el.style.transitionDelay = `${delay}ms`;
        }

        observer.observe(el);
    });
}

// ========== TABS FUNCTIONALITY ==========
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));

            // Add active class to clicked button and corresponding panel
            button.classList.add('active');
            const targetPanel = document.getElementById(targetTab);
            targetPanel?.classList.add('active');
        });
    });
}

// ========== ANIMATED COUNTERS ==========
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    // Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// ========== BACK TO TOP BUTTON ==========
function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');

    if (!backToTopButton) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });

    // Scroll to top on click
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== GENERAL ANIMATIONS ==========
function initAnimations() {
    // Add hover effect to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Add hover effect to policy cards
    const policyCards = document.querySelectorAll('.policy-card');
    policyCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Add hover effect to certification cards
    const certificationCards = document.querySelectorAll('.certification-card');
    certificationCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// ========== LAZY LOADING IMAGES ==========
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce function for scroll events
function debounce(func, wait = 10) {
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

// ========== ACCESSIBILITY ==========
// Trap focus in mobile menu when open
document.addEventListener('keydown', (e) => {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');

    if (navMenu?.classList.contains('active') && e.key === 'Escape') {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
        document.body.style.overflow = '';
        hamburger?.focus();
    }
});

// ========== CHATBOT WIDGET ==========
function initChatbot() {
    const chatButton = document.getElementById('chatbotButton');
    const chatWindow = document.getElementById('chatbotWindow');
    const chatClose = document.getElementById('chatbotClose');
    const chatMessages = document.getElementById('chatbotMessages');
    const chatInput = document.getElementById('chatbotInput');
    const chatSend = document.getElementById('chatbotSend');
    const quickReplies = document.getElementById('quickReplies');
    const notification = document.getElementById('chatNotification');

    if (!chatButton || !chatWindow) return;

    let conversationStep = 0;
    let isOpen = false;

    // Conversation flow
    const conversation = [
        {
            bot: "¡Hola! 👋 Bienvenido a Servicios Generales Viviana. Soy tu asistente virtual.",
            delay: 500
        },
        {
            bot: "¿En qué servicio estás interesado?",
            delay: 1500,
            quickReplies: ["🚚 Transporte de Carga", "🏗️ Obras Civiles", "🚜 Alquiler de Maquinaria", "📞 Contactar un asesor"]
        }
    ];

    // Responses based on user selection
    const responses = {
        "🚚 Transporte de Carga": {
            messages: [
                "¡Excelente elección! 🚚",
                "Contamos con más de 20 años de experiencia en transporte de carga a nivel nacional e internacional.",
                "Nuestra flota está equipada con monitoreo GPS satelital para garantizar la seguridad de tu mercancía."
            ],
            followUp: "¿Te gustaría solicitar una cotización o conocer más detalles?",
            quickReplies: ["💰 Solicitar cotización", "📋 Más información", "🔙 Ver otros servicios"]
        },
        "🏗️ Obras Civiles": {
            messages: [
                "¡Perfecto! 🏗️",
                "Ejecutamos proyectos de infraestructura con los más altos estándares de calidad ISO.",
                "Contamos con personal profesional y experiencia en proyectos de gran envergadura."
            ],
            followUp: "¿Te gustaría conocer nuestros proyectos o solicitar información?",
            quickReplies: ["💰 Solicitar cotización", "📋 Más información", "🔙 Ver otros servicios"]
        },
        "🚜 Alquiler de Maquinaria": {
            messages: [
                "¡Gran elección! 🚜",
                "Disponemos de maquinaria pesada de última generación para tus proyectos.",
                "Todos nuestros equipos incluyen operadores certificados y mantenimiento garantizado."
            ],
            followUp: "¿Necesitas información sobre equipos disponibles o una cotización?",
            quickReplies: ["💰 Solicitar cotización", "📋 Más información", "🔙 Ver otros servicios"]
        },
        "📞 Contactar un asesor": {
            messages: [
                "¡Por supuesto! 📞",
                "Puedes comunicarte con nosotros a través de:",
                "📱 Teléfono: +51 969 140 865\n📧 Email: transportes@serviciosgeneralesviviana.com"
            ],
            followUp: "¿Hay algo más en lo que pueda ayudarte?",
            quickReplies: ["🚚 Transporte de Carga", "🏗️ Obras Civiles", "🚜 Alquiler de Maquinaria"]
        },
        "💰 Solicitar cotización": {
            messages: [
                "¡Perfecto! Para brindarte una cotización personalizada, por favor contáctanos:",
                "📧 Email: transportes@serviciosgeneralesviviana.com\n📱 WhatsApp: +51 969 140 865",
                "O visita nuestra página de contacto para más opciones. 😊"
            ],
            followUp: "¿Puedo ayudarte con algo más?",
            quickReplies: ["🔙 Ver otros servicios", "👋 Finalizar chat"]
        },
        "📋 Más información": {
            messages: [
                "Contamos con las siguientes certificaciones que garantizan nuestra calidad:",
                "✅ HODELPE S.A.C - Homologación\n✅ SGCS BASC - Certificación de Seguridad",
                "Puedes explorar más detalles en las secciones de nuestra página web."
            ],
            followUp: "¿Te gustaría solicitar una cotización?",
            quickReplies: ["💰 Solicitar cotización", "🔙 Ver otros servicios", "👋 Finalizar chat"]
        },
        "🔙 Ver otros servicios": {
            messages: [
                "¡Claro! Estos son nuestros servicios principales:"
            ],
            followUp: "¿Cuál te interesa?",
            quickReplies: ["🚚 Transporte de Carga", "🏗️ Obras Civiles", "🚜 Alquiler de Maquinaria"]
        },
        "👋 Finalizar chat": {
            messages: [
                "¡Gracias por contactarnos! 😊",
                "Esperamos poder servirte pronto. ¡Que tengas un excelente día!"
            ],
            followUp: null,
            quickReplies: []
        }
    };

    // Toggle chat window
    function toggleChat() {
        isOpen = !isOpen;
        chatButton.classList.toggle('active', isOpen);
        chatWindow.classList.toggle('active', isOpen);

        if (isOpen && conversationStep === 0) {
            notification.classList.add('hidden');
            startConversation();
        }
    }

    // Start conversation
    function startConversation() {
        conversation.forEach((item, index) => {
            setTimeout(() => {
                showTyping();
                setTimeout(() => {
                    hideTyping();
                    addMessage(item.bot, 'bot');
                    if (item.quickReplies) {
                        setTimeout(() => showQuickReplies(item.quickReplies), 300);
                    }
                }, 1000);
            }, item.delay + (index * 2000));
        });
        conversationStep = 1;
    }

    // Add message to chat
    function addMessage(text, sender) {
        const message = document.createElement('div');
        message.className = `chat-message ${sender}`;
        message.innerHTML = text.replace(/\n/g, '<br>');
        chatMessages.appendChild(message);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Show typing indicator
    function showTyping() {
        const typing = document.createElement('div');
        typing.className = 'typing-indicator';
        typing.id = 'typingIndicator';
        typing.innerHTML = '<span></span><span></span><span></span>';
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Hide typing indicator
    function hideTyping() {
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }

    // Show quick reply buttons
    function showQuickReplies(options) {
        quickReplies.innerHTML = '';
        options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'quick-reply-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => handleQuickReply(option));
            quickReplies.appendChild(btn);
        });
    }

    // Handle quick reply selection
    function handleQuickReply(option) {
        // Add user message
        addMessage(option, 'user');
        quickReplies.innerHTML = '';

        const response = responses[option];
        if (!response) return;

        // Show bot responses with delays
        let delay = 500;
        response.messages.forEach((msg, index) => {
            setTimeout(() => {
                showTyping();
                setTimeout(() => {
                    hideTyping();
                    addMessage(msg, 'bot');
                }, 800);
            }, delay);
            delay += 1500;
        });

        // Show follow-up question and quick replies
        if (response.followUp) {
            setTimeout(() => {
                showTyping();
                setTimeout(() => {
                    hideTyping();
                    addMessage(response.followUp, 'bot');
                    if (response.quickReplies.length > 0) {
                        setTimeout(() => showQuickReplies(response.quickReplies), 300);
                    }
                }, 800);
            }, delay);
        }
    }

    // Handle user input
    function handleUserInput() {
        const text = chatInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        chatInput.value = '';
        quickReplies.innerHTML = '';

        // Generic response for free text input
        setTimeout(() => {
            showTyping();
            setTimeout(() => {
                hideTyping();
                addMessage("Gracias por tu mensaje. Para brindarte una mejor atención, te recomiendo seleccionar una de las opciones o contactar directamente a nuestros asesores.", 'bot');
                setTimeout(() => {
                    addMessage("📱 WhatsApp: +51 969 140 865", 'bot');
                    setTimeout(() => showQuickReplies(["🚚 Transporte de Carga", "🏗️ Obras Civiles", "🚜 Alquiler de Maquinaria", "📞 Contactar un asesor"]), 300);
                }, 500);
            }, 1000);
        }, 500);
    }

    // Event listeners
    chatButton.addEventListener('click', toggleChat);
    chatClose.addEventListener('click', toggleChat);
    chatSend.addEventListener('click', handleUserInput);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserInput();
    });

    // Auto-open chat after delay (optional - after 5 seconds)
    setTimeout(() => {
        if (!isOpen) {
            notification.classList.remove('hidden');
        }
    }, 3000);
}

// ========== CONSOLE MESSAGE ==========
console.log('%c Servicios Generales Viviana E.I.R.L ', 'background: #1E3A8A; color: #fff; padding: 10px; font-size: 16px; font-weight: bold;');
console.log('%c Sitio web desarrollado por Área de Sistemas 2024 ', 'background: #DC2626; color: #fff; padding: 8px; font-size: 12px;');
