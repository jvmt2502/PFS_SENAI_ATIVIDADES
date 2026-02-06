// ========== DOCUMENT READY ==========
$(document).ready(function() {
    console.log('TechHub website loaded!');
    
    // Initialize animations
    initScrollAnimations();
    
    // Show welcome toast on page load
    setTimeout(() => {
        showToast('Bem-vindo ao TechHub! Explore nossa plataforma.');
    }, 1000);
});

// ========== NAVBAR SCROLL EFFECT ==========
$(window).scroll(function() {
    if ($(this).scrollTop() > 50) {
        $('.navbar').addClass('scrolled');
        $('#backToTop').addClass('show');
    } else {
        $('.navbar').removeClass('scrolled');
        $('#backToTop').removeClass('show');
    }
});

// Add scrolled class style
$('<style>')
    .prop('type', 'text/css')
    .html('.navbar.scrolled { background: rgba(30, 41, 59, 0.98) !important; }')
    .appendTo('head');

// ========== SMOOTH SCROLL ==========
$('a[href^="#"]').on('click', function(e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
        e.preventDefault();
        $('html, body').stop().animate({
            scrollTop: target.offset().top - 80
        }, 1000);
    }
});

// Smooth scroll function
function scrollToSection(sectionId) {
    const target = $('#' + sectionId);
    if (target.length) {
        $('html, body').animate({
            scrollTop: target.offset().top - 80
        }, 1000);
    }
}

// ========== BACK TO TOP BUTTON ==========
$('#backToTop').click(function() {
    $('html, body').animate({ scrollTop: 0 }, 800);
    return false;
});

// ========== TOAST NOTIFICATIONS ==========
function showToast(message) {
    $('#toastMessage, #loginToastMessage').text(message);
    const toastElement = document.getElementById('liveToast') || document.getElementById('loginToast');
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
}

// ========== ALERT MESSAGES ==========
function showAlert(section) {
    const messages = {
        'Desenvolvimento': 'Explore nossos recursos de desenvolvimento! Tutoriais, frameworks e muito mais.',
        'IA': 'Descubra o poder da Inteligência Artificial! Cursos e projetos práticos disponíveis.',
        'Segurança': 'Aprenda sobre segurança digital! Proteja seus dados e aplicações.'
    };
    
    showToast(messages[section] || 'Obrigado pelo interesse!');
}

// ========== GALLERY MODAL ==========
function openGalleryModal(imageId) {
    const galleryData = {
        1: { title: 'App Mobile', desc: 'Aplicativo desenvolvido com React Native para iOS e Android' },
        2: { title: 'Website Corporativo', desc: 'Site responsivo com design moderno e otimizado para SEO' },
        3: { title: 'E-commerce', desc: 'Plataforma completa de vendas online com integração de pagamentos' },
        4: { title: 'Dashboard Analytics', desc: 'Sistema de análise de dados em tempo real com gráficos interativos' },
        5: { title: 'Sistema CRM', desc: 'Gestão de relacionamento com clientes e automação de vendas' },
        6: { title: 'Automação Industrial', desc: 'Projeto IoT para controle e monitoramento de processos industriais' }
    };
    
    const data = galleryData[imageId];
    showToast(`${data.title}: ${data.desc}`);
}

// ========== CONTACT FORM VALIDATION ==========
$('#contactForm').on('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = $(this).find('input[type="text"]').val();
    const email = $(this).find('input[type="email"]').val();
    const subject = $(this).find('input[placeholder="Assunto"]').val();
    const message = $(this).find('textarea').val();
    
    // Validate
    if (!name || !email || !subject || !message) {
        showToast('Por favor, preencha todos os campos!');
        return;
    }
    
    // Show loading
    const $btn = $(this).find('button[type="submit"]');
    const originalText = $btn.html();
    $btn.html('<i class="fas fa-spinner fa-spin"></i> Enviando...').prop('disabled', true);
    
    // Simulate sending (replace with actual AJAX call)
    setTimeout(() => {
        $btn.html(originalText).prop('disabled', false);
        showToast('Mensagem enviada com sucesso! Retornaremos em breve.');
        $(this)[0].reset();
    }, 2000);
});

// ========== LOGIN FORM VALIDATION ==========
$('#loginForm').on('submit', function(e) {
    e.preventDefault();
    
    const email = $('#email').val();
    const password = $('#password').val();
    
    // Remove previous validation
    $(this).find('.form-control').removeClass('is-invalid');
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        $('#email').addClass('is-invalid');
        return;
    }
    
    // Validate password
    if (password.length < 6) {
        $('#password').addClass('is-invalid');
        return;
    }
    
    // Show loading
    const $btn = $(this).find('button[type="submit"]');
    $btn.html('<i class="fas fa-spinner fa-spin"></i> Entrando...').prop('disabled', true);
    
    // Simulate login (replace with actual authentication)
    setTimeout(() => {
        showToast('Login realizado com sucesso!');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1500);
});

// ========== PASSWORD TOGGLE ==========
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// ========== REGISTER FORM ==========
$('#registerForm').on('submit', function(e) {
    e.preventDefault();
    
    const name = $('#regName').val();
    const email = $('#regEmail').val();
    const password = $('#regPassword').val();
    const confirmPassword = $('#regConfirmPassword').val();
    const acceptTerms = $('#acceptTerms').is(':checked');
    
    // Validate
    if (!name || !email || !password || !confirmPassword) {
        showToast('Por favor, preencha todos os campos!');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('As senhas não coincidem!');
        return;
    }
    
    if (!acceptTerms) {
        showToast('Você deve aceitar os termos de uso!');
        return;
    }
    
    // Show loading
    const $btn = $(this).find('button[type="submit"]');
    $btn.html('<i class="fas fa-spinner fa-spin"></i> Criando conta...').prop('disabled', true);
    
    // Simulate registration
    setTimeout(() => {
        showToast('Conta criada com sucesso! Faça login para continuar.');
        setTimeout(() => {
            showLogin();
        }, 1500);
    }, 2000);
});

// Password strength indicator
$('#regPassword').on('input', function() {
    const password = $(this).val();
    const $strength = $('#passwordStrength');
    
    if (password.length === 0) {
        $strength.removeClass('weak medium strong').css('width', '0');
        return;
    }
    
    let strength = 0;
    
    // Check length
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    
    // Check for numbers
    if (/\d/.test(password)) strength++;
    
    // Check for special characters
    if (/[!@#$%^&*]/.test(password)) strength++;
    
    // Check for uppercase and lowercase
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    
    $strength.removeClass('weak medium strong');
    
    if (strength <= 2) {
        $strength.addClass('weak');
    } else if (strength <= 4) {
        $strength.addClass('medium');
    } else {
        $strength.addClass('strong');
    }
});

// ========== FORGOT PASSWORD FORM ==========
$('#forgotForm').on('submit', function(e) {
    e.preventDefault();
    
    const email = $('#forgotEmail').val();
    
    if (!email) {
        showToast('Por favor, insira seu e-mail!');
        return;
    }
    
    const $btn = $(this).find('button[type="submit"]');
    $btn.html('<i class="fas fa-spinner fa-spin"></i> Enviando...').prop('disabled', true);
    
    setTimeout(() => {
        $btn.html('<i class="fas fa-paper-plane"></i> Enviar Instruções').prop('disabled', false);
        showToast('Instruções enviadas para seu e-mail!');
        $(this)[0].reset();
        setTimeout(() => {
            showLogin();
        }, 2000);
    }, 1500);
});

// ========== LOGIN PAGE NAVIGATION ==========
function showLogin() {
    $('#registerCard, #forgotCard').fadeOut(300, function() {
        $('#loginForm').closest('.login-card').fadeIn(300);
    });
}

function showRegister() {
    $('#loginForm').closest('.login-card, #forgotCard').fadeOut(300, function() {
        $('#registerCard').fadeIn(300);
    });
}

function showForgotPassword() {
    $('#loginForm').closest('.login-card, #registerCard').fadeOut(300, function() {
        $('#forgotCard').fadeIn(300);
    });
}

// ========== SOCIAL LOGIN ==========
function socialLogin(provider) {
    showToast(`Redirecionando para login com ${provider}...`);
    
    // Simulate social login
    setTimeout(() => {
        showToast(`Login com ${provider} realizado com sucesso!`);
    }, 1500);
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).addClass('animate-slide-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    $('.destaque-card, .novidade-card, .gallery-item').each(function() {
        observer.observe(this);
    });
}

// ========== CAROUSEL AUTO HEIGHT ==========
$('#bannerCarousel').on('slide.bs.carousel', function(e) {
    const $activeItem = $(e.relatedTarget);
    const height = $activeItem.height();
    
    $('#bannerCarousel .carousel-inner').animate({
        height: height
    }, 300);
});

// ========== DYNAMIC COUNTER ANIMATION ==========
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ========== PARALLAX EFFECT ==========
$(window).scroll(function() {
    const scrolled = $(this).scrollTop();
    $('.banner-content').css('transform', 'translateY(' + (scrolled * 0.5) + 'px)');
});

// ========== NAVBAR ACTIVE LINK ==========
$(window).scroll(function() {
    const scrollPos = $(document).scrollTop() + 100;
    
    $('.nav-link').each(function() {
        const currLink = $(this);
        const refElement = $(currLink.attr('href'));
        
        if (refElement.length && refElement.position().top <= scrollPos && 
            refElement.position().top + refElement.height() > scrollPos) {
            $('.nav-link').removeClass('active');
            currLink.addClass('active');
        }
    });
});

// ========== FORM INPUT ANIMATION ==========
$('.form-control').focus(function() {
    $(this).parent().addClass('focused');
}).blur(function() {
    if (!$(this).val()) {
        $(this).parent().removeClass('focused');
    }
});

// ========== LAZY LOADING IMAGES ==========
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========== TYPING EFFECT ==========
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ========== PARTICLE ANIMATION (Simple) ==========
function createParticles() {
    const particlesContainer = $('.particles-bg');
    if (!particlesContainer.length) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = $('<div>')
            .addClass('particle')
            .css({
                position: 'absolute',
                width: Math.random() * 5 + 'px',
                height: Math.random() * 5 + 'px',
                background: 'rgba(255, 255, 255, 0.5)',
                borderRadius: '50%',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 3 + 2}s ease-in-out infinite`
            });
        
        particlesContainer.append(particle);
    }
}

// Initialize particles on login page
if ($('.login-page').length) {
    createParticles();
}

// ========== COPY TO CLIPBOARD ==========
function copyToClipboard(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    
    showToast('Copiado para a área de transferência!');
}

// ========== DARK MODE TOGGLE (Optional Enhancement) ==========
let darkMode = false;

function toggleDarkMode() {
    darkMode = !darkMode;
    $('body').toggleClass('dark-mode', darkMode);
    localStorage.setItem('darkMode', darkMode);
    
    showToast(darkMode ? 'Modo escuro ativado' : 'Modo claro ativado');
}

// Load saved dark mode preference
$(document).ready(function() {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        toggleDarkMode();
    }
});

// ========== PRINT PAGE ==========
function printPage() {
    window.print();
}

// ========== SHARE FUNCTIONALITY ==========
function shareOnSocialMedia(platform, url, title) {
    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        whatsapp: `https://api.whatsapp.com/send?text=${title} ${url}`
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
}

// ========== COOKIE CONSENT (Optional) ==========
function showCookieConsent() {
    if (!localStorage.getItem('cookieConsent')) {
        const cookieBanner = $('<div>')
            .addClass('cookie-banner')
            .html(`
                <div class="container">
                    <p>Usamos cookies para melhorar sua experiência. 
                    <a href="#" class="text-white">Saiba mais</a></p>
                    <button class="btn btn-light btn-sm" onclick="acceptCookies()">Aceitar</button>
                </div>
            `)
            .css({
                position: 'fixed',
                bottom: 0,
                left: 0,
                width: '100%',
                background: 'rgba(0, 0, 0, 0.9)',
                color: 'white',
                padding: '1rem',
                zIndex: 9999
            });
        
        $('body').append(cookieBanner);
    }
}

function acceptCookies() {
    localStorage.setItem('cookieConsent', 'true');
    $('.cookie-banner').fadeOut(300, function() {
        $(this).remove();
    });
    showToast('Preferências de cookies salvas!');
}

// ========== ERROR HANDLING ==========
window.onerror = function(msg, url, lineNo, columnNo, error) {
    console.error('Error: ', msg, '\nURL: ', url, '\nLine: ', lineNo);
    return false;
};

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce function for scroll events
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

// Use debounced scroll
$(window).scroll(debounce(function() {
    // Scroll-based animations here
}, 100));

console.log('✅ All scripts loaded successfully!');
