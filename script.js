// Optimized Performance Version
gsap.registerPlugin(ScrollTrigger);

// Performance monitoring
let isTabActive = true;
let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (!isTabActive) {
        pauseAnimations();
    } else {
        resumeAnimations();
    }
});

function pauseAnimations() {
    // Stop matrix animation when tab is not active
    if (matrixInterval) clearInterval(matrixInterval);
}

function resumeAnimations() {
    if (!reducedMotion) {
        initMatrixRain();
    }
}

// GSAP Animations - Optimized
function initAdvancedAnimations() {
    const heroTL = gsap.timeline({delay: 0.5});
    
    heroTL
        .from(".hero-subtitle", {
            duration: 0.8, 
            y: 30, 
            opacity: 0,
            ease: "power2.out"
        })
        .from(".hero-title", {
            duration: 1.2, 
            y: 50, 
            opacity: 0,
            ease: "power3.out"
        }, "-=0.4")
        .from(".hero-description", {
            duration: 1, 
            y: 30, 
            opacity: 0,
            ease: "power2.out"
        }, "-=0.6")
        .from(".hero-buttons .btn", {
            duration: 0.8,
            scale: 0.8,
            opacity: 0,
            stagger: 0.2,
            ease: "back.out(1.7)"
        }, "-=0.3");

    gsap.from(".nav-container", {
        duration: 1,
        y: -100,
        opacity: 0,
        ease: "power2.out",
        delay: 0.2
    });

    // Intersection Observer for better performance
    ScrollTrigger.batch(".section", {
        onEnter: elements => gsap.from(elements, {
            duration: 1,
            y: 50,
            opacity: 0,
            stagger: 0.1,
            ease: "power2.out"
        }),
        start: "top 85%",
        once: true
    });
}

// Form Validation - Fixed
function validateForm(form) {
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const subject = form.querySelector('#subject').value.trim();
    const message = form.querySelector('#message').value.trim();
    
    const errors = [];
    
    if (name.length < 2) errors.push('Ä°sim en az 2 karakter olmalÄ±');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('GeÃ§erli bir email adresi girin');
    if (subject.length < 3) errors.push('Konu en az 3 karakter olmalÄ±');
    if (message.length < 10) errors.push('Mesaj en az 10 karakter olmalÄ±');
    
    return errors;
}

// Typing Effect
function enhancedTypeWriter() {
    const subtitle = document.querySelector('.hero-subtitle');
    const text = 'Merhaba, ben';
    subtitle.textContent = '';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(type, 80);
        }
    }
    setTimeout(type, 1000);
}

// Loading Screen
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1000);
});

// Theme Toggle
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    const themeIcon = document.getElementById('themeIcon');
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    themeIcon.className = newTheme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
}

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
document.getElementById('themeIcon').className = savedTheme === 'light' ? 'fas fa-sun' : 'fas fa-moon';

// Mobile Navigation
function toggleNav() {
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.querySelector('.hamburger');
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            document.getElementById('navLinks').classList.remove('active');
        }
    });
});

// THROTTLED Scroll Handler - Better Performance
let scrollTimeout;
let lastScrollY = 0;

function handleScroll() {
    const currentScrollY = window.scrollY;
    
    if (Math.abs(currentScrollY - lastScrollY) > 5) {
        let current = '';
        const sections = document.querySelectorAll('section');
        const navbar = document.getElementById('navbar');
        const progressBar = document.querySelector('.scroll-progress-bar');
        
        // Navbar scroll effect
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Progress bar
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (currentScrollY / scrollHeight) * 100;
        progressBar.style.width = scrollProgress + '%';
        
        // Section detection
        const viewportHeight = window.innerHeight;
        const scrollPosition = currentScrollY + viewportHeight * 0.3;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        // Update navigation
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
        
        // Update section indicators
        document.querySelectorAll('.indicator-dot').forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('data-section') === current) {
                dot.classList.add('active');
            }
        });
        
        lastScrollY = currentScrollY;
    }
}


// FIXED Contact Form
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const errors = validateForm(this);
    const statusMessage = document.getElementById('statusMessage');
    const submitBtn = this.querySelector('button[type="submit"]'); // FIX: submitBtn tanÄ±mlandÄ±
    const originalText = submitBtn.innerHTML;
    
    if (errors.length > 0) {
        statusMessage.innerHTML = `<div class="status-message status-error">${errors.join('<br>')}</div>`;
        return;
    }
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> GÃ¶nderiliyor...';
    submitBtn.disabled = true;
    
    try {
        const formData = new FormData(this);
        const response = await fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            statusMessage.innerHTML = '<div class="status-message status-success">MesajÄ±nÄ±z baÅŸarÄ±yla gÃ¶nderildi! En kÄ±sa sÃ¼rede size dÃ¶nÃ¼ÅŸ yapacaÄŸÄ±m.</div>';
            this.reset();
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        statusMessage.innerHTML = '<div class="status-message status-error">Mesaj gÃ¶nderilirken bir hata oluÅŸtu. LÃ¼tfen tekrar deneyin.</div>';
    } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        setTimeout(() => statusMessage.innerHTML = '', 5000);
    }
});

// OPTIMIZED Social Link Effects
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.1)';
        this.style.boxShadow = '0 10px 25px rgba(0, 212, 255, 0.3)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'none';
    });
});

// PWA Install Prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    const installBtn = document.createElement('button');
    installBtn.textContent = 'UygulamayÄ± YÃ¼kle';
    installBtn.className = 'btn btn-secondary';
    installBtn.style.cssText = 'position: fixed; bottom: 20px; left: 20px; z-index: 1000;';
    
    installBtn.addEventListener('click', () => {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            deferredPrompt = null;
            installBtn.remove();
        });
    });
    
    document.body.appendChild(installBtn);
});

// OPTIMIZED Skill Charts with caching
let chartsDrawn = {};
function initSkillCharts() {
    const skills = {
        frontend: [
            {name: 'HTML/CSS', value: 90, color: '#e34c26'},
            {name: 'JavaScript', value: 85, color: '#f7df1e'},
            {name: 'React', value: 75, color: '#61dafb'}
        ],
        backend: [
            {name: 'Python', value: 80, color: '#3776ab'},
            {name: 'Java', value: 70, color: '#ed8b00'},
            {name: 'SQL', value: 75, color: '#336791'}
        ],
        tools: [
            {name: 'Git', value: 85, color: '#f05032'},
            {name: 'Linux', value: 75, color: '#fcc624'},
            {name: 'Docker', value: 60, color: '#2496ed'}
        ]
    };

    Object.keys(skills).forEach(category => {
        const canvas = document.getElementById(category + 'Chart');
        if (!canvas || chartsDrawn[category]) return;
        
        const ctx = canvas.getContext('2d');
        drawDonutChart(ctx, skills[category], canvas.width, canvas.height);
        chartsDrawn[category] = true;
         
    // Sadece skill chart'larına click eventi ekle
    canvas.addEventListener('click', () => {
        showSkillDetails(category, skills[category]);
    });
        // Optimized hover effect
        canvas.addEventListener('mouseenter', () => {
            canvas.style.transition = 'transform 0.3s ease';
            canvas.style.transform = 'scale(1.05)';
        });
        
        canvas.addEventListener('mouseleave', () => {
            canvas.style.transform = 'scale(1)';
        });
    });
}

function drawDonutChart(ctx, skills, width, height) {
    ctx.clearRect(0, 0, width, height);
    
    const centerX = width / 2;
    const centerY = height / 2;
    const outerRadius = 80;
    const innerRadius = 50;
    let currentAngle = -Math.PI / 2;
    
    skills.forEach((skill) => {
        const sliceAngle = (skill.value / 100) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, outerRadius, currentAngle, currentAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
        ctx.closePath();
        
        ctx.fillStyle = skill.color;
        ctx.fill();
        
        currentAngle += sliceAngle;
    });
    
    // Center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius, 0, 2 * Math.PI);
    const bgColor = getComputedStyle(document.documentElement).getPropertyValue('--bg-darker').trim();
    ctx.fillStyle = bgColor || '#0a0a0a';
    ctx.fill();
}

// Profile Photo Rotation
function initProfileRotation() {
    const profileImages = document.querySelectorAll('.profile-img');
    let currentIndex = 0;
    
    function rotateImage() {
        profileImages[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % profileImages.length;
        profileImages[currentIndex].classList.add('active');
    }
    
    setInterval(rotateImage, 4000);
    document.querySelector('.profile-avatar')?.addEventListener('click', rotateImage);
}

// REDUCED Cursor Trail Effect - Only for desktop
let trails = [];
const trailCount = 4; // Reduced from 8

if (!window.matchMedia('(max-width: 768px)').matches && !reducedMotion) {
    for (let i = 0; i < trailCount; i++) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.opacity = (1 - i / trailCount) * 0.6;
        trail.style.transform = `scale(${1 - i / trailCount})`;
        document.body.appendChild(trail);
        trails.push({ element: trail, x: 0, y: 0 });
    }

    let mouseTimeout;
    document.addEventListener('mousemove', (e) => {
        if (mouseTimeout) return;
        mouseTimeout = setTimeout(() => {
            trails.forEach((trail, index) => {
                setTimeout(() => {
                    trail.element.style.left = e.clientX - 10 + 'px';
                    trail.element.style.top = e.clientY - 10 + 'px';
                }, index * 20);
            });
            mouseTimeout = null;
        }, 16); // ~60fps throttle
    });
}

// Mouse Movement Background Effect - Throttled
let mouseMoveTimeout;
document.addEventListener('mousemove', (e) => {
    if (mouseMoveTimeout) return;
    mouseMoveTimeout = setTimeout(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        
        document.documentElement.style.setProperty('--mouse-x', x + '%');
        document.documentElement.style.setProperty('--mouse-y', y + '%');
        mouseMoveTimeout = null;
    }, 16);
});

// OPTIMIZED Matrix Rain - Lower FPS and density
let matrixInterval;

function initMatrixRain() {
     if (reducedMotion || window.matchMedia('(max-width: 1024px)').matches) return;
    
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');
    
    // Reduce canvas resolution for better performance
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    canvas.width = window.innerWidth * 0.3; // Reduced resolution
    canvas.height = window.innerHeight * 0.3;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    
    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*";
    const matrixArray = matrix.split("");
    
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array.from({length: columns}, () => 1);
    
    function drawMatrix() {
        if (!isTabActive) return;
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0080ff';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    if (matrixInterval) clearInterval(matrixInterval);
    matrixInterval = setInterval(drawMatrix, 80); // Reduced from 35ms to 50ms
}

// Resize handler
window.addEventListener('resize', () => {
    if (matrixInterval) {
        clearInterval(matrixInterval);
        setTimeout(initMatrixRain, 100); // Debounce
    }
});

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    initAdvancedAnimations();
    enhancedTypeWriter();
    initTechShowcase();
    initSkillCharts();
    initProfileRotation();
    initTerminalAnimation(); // Yeni
    if (isTabActive && !reducedMotion) {
        initMatrixRain();
    }
});
// Terminal Animation
function initTerminalAnimation() {
    const codeLines = [
        'npm install @turan/portfolio-skills',
    'git log --oneline | head -10',
    '> 50+ commits this month',
    'python data_analysis.py --optimize',
    'docker build -t production-app .',
    '> Ready for deployment!',
    'echo "Available for new opportunities"'
    ];
    
    let lineIndex = 0;
    let charIndex = 0;
    const terminalCode = document.getElementById('terminalCode');
    
    function typeCode() {
        if (lineIndex < codeLines.length) {
            const currentLine = codeLines[lineIndex];
            
            if (charIndex < currentLine.length) {
                const span = document.createElement('span');
                span.textContent = currentLine.charAt(charIndex);
                
                if (currentLine.startsWith('git') || currentLine.startsWith('npm')) {
                    span.style.color = '#00d4ff';
                } else if (currentLine.startsWith('>')) {
                    span.style.color = '#ff6b35';
                }
                
                if (!terminalCode.children[lineIndex]) {
                    const div = document.createElement('div');
                    terminalCode.appendChild(div);
                }
                
                terminalCode.children[lineIndex].appendChild(span);
                charIndex++;
                setTimeout(typeCode, 50);
            } else {
                lineIndex++;
                charIndex = 0;
                setTimeout(typeCode, 500);
            }
        } else {
            // Restart animation after 5 seconds
            setTimeout(() => {
                terminalCode.innerHTML = '';
                lineIndex = 0;
                charIndex = 0;
                typeCode();
            }, 5000);
        }
    }
    
    setTimeout(typeCode, 2000);
}
// Smooth Page Transitions
function initSmoothTransitions() {
    const transition = document.querySelector('.page-transition');
    
    // Smooth scroll navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                transition.classList.add('active');
                
                setTimeout(() => {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    setTimeout(() => {
                        transition.classList.remove('active');
                    }, 300);
                }, 200);
            }
        });
    });
}

// Section visibility on scroll
function initSectionVisibility() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}
function showSkillDetails(category, skills) {
    const detailsPanel = document.querySelector('.skill-details');
    
    // Tıklanan kategoriyi vurgula
    document.querySelectorAll('.skill-item').forEach(item => {
        if (item.dataset.chart === category) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    console.log(`${category} skills clicked:`, skills);
}
function initTechShowcase() {
    const techDescriptions = {
        python: "Python ile veri analizi, automation ve backend geliştirme",
        security: "Siber güvenlik, penetrasyon testleri ve güvenlik protokolleri", 
        database: "SQL optimizasyonu, veritabanı tasarımı ve güvenliği",
        web: "Modern web teknolojileri ile responsive uygulamalar",
        linux: "Linux sistem yönetimi ve server konfigürasyonu",
        git: "Version control, team collaboration ve DevOps süreçleri"
    };
    
    const techItems = document.querySelectorAll('.tech-item');
    const techDesc = document.getElementById('techDesc');
    
    techItems.forEach(item => {
        item.addEventListener('click', () => {
            const tech = item.dataset.tech;
            techDesc.textContent = techDescriptions[tech];
            
            // Active state
            techItems.forEach(t => t.classList.remove('active'));
            item.classList.add('active');
        });
    });
}