// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// Navbar Scroll Effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '0.8rem 2rem';
    } else {
        navbar.style.padding = '1rem 2rem';
    }
});

// Counter Animation
const counters = document.querySelectorAll('.stat-number');
let counted = false;

function animateCounters() {
    if (counted) return;
    const aboutSection = document.querySelector('#about');
    const rect = aboutSection.getBoundingClientRect();
    
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        counted = true;
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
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
        });
    }
}

window.addEventListener('scroll', animateCounters);
animateCounters();

// Skill Progress Animation
const progressBars = document.querySelectorAll('.skill-progress-bar');
let skillsAnimated = false;

function animateSkills() {
    if (skillsAnimated) return;
    const skillsSection = document.querySelector('#skills');
    const rect = skillsSection.getBoundingClientRect();
    
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        skillsAnimated = true;
        progressBars.forEach((bar, index) => {
            setTimeout(() => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            }, index * 200);
        });
    }
}

window.addEventListener('scroll', animateSkills);
animateSkills();

// Project Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    });
});

// Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const validators = {
        name: value => value.trim().length >= 2,
        email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        subject: value => value.trim().length >= 3,
        message: value => value.trim().length >= 10
    };
    
    const errorMessages = {
        name: 'Name must be at least 2 characters',
        email: 'Please enter a valid email',
        subject: 'Subject must be at least 3 characters',
        message: 'Message must be at least 10 characters'
    };
    
    function validateField(field) {
        const name = field.name;
        const value = field.value;
        const formGroup = field.parentElement;
        const errorMsg = formGroup.querySelector('.error-message');
        
        if (validators[name] && validators[name](value)) {
            formGroup.classList.remove('error');
            return true;
        } else {
            formGroup.classList.add('error');
            if (errorMsg) errorMsg.textContent = errorMessages[name];
            return false;
        }
    }
    
    // Real-time validation
    contactForm.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('blur', () => validateField(field));
    });
    
    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const fields = contactForm.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        fields.forEach(field => {
            if (!validateField(field)) isValid = false;
        });
        
        if (!isValid) {
            showStatus('Please fix the errors above', 'error');
            return;
        }
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'SENDING...';
        
        // Simulate form submission
        setTimeout(() => {
            showStatus('Message sent successfully!', 'success');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'SEND MESSAGE';
            
            fields.forEach(field => {
                field.parentElement.classList.remove('error');
            });
        }, 1500);
    });
    
    function showStatus(message, type) {
        const status = contactForm.querySelector('.form-status');
        status.textContent = message;
        status.className = 'form-status ' + type;
        setTimeout(() => {
            status.className = 'form-status';
        }, 5000);
    }
}

// Scroll to Top Button
const scrollTopBtn = document.querySelector('.scroll-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
            navLinks.classList.remove('active');
        }
    }
});

console.log('✅ Portfolio initialized!');