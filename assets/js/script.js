// ==========================================
// Teztecch Bank - JavaScript Functionality
// ==========================================

// Smooth Scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#login') {
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// Sticky Navbar & Scroll to Top Button
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.main-navbar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    // Sticky navbar effect
    if (window.scrollY > 50 && navbar) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else if (navbar) {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    // Show/hide scroll to top button
    if (scrollTopBtn) {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    }
});

// Scroll to Top Button Click
const scrollTopBtn = document.getElementById('scrollTopBtn');
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Animated Counters for Statistics
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60 FPS
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };
    
    updateCounter();
}

// Intersection Observer for Counter Animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe all counter elements
document.querySelectorAll('.stat-number').forEach(counter => {
    counterObserver.observe(counter);
});

// EMI Calculator Functionality
const loanAmount = document.getElementById('loanAmount');
const loanAmountRange = document.getElementById('loanAmountRange');
const interestRate = document.getElementById('interestRate');
const interestRateRange = document.getElementById('interestRateRange');
const loanTenure = document.getElementById('loanTenure');
const loanTenureRange = document.getElementById('loanTenureRange');

function calculateEMI() {
    const principal = parseFloat(loanAmount.value);
    const rate = parseFloat(interestRate.value) / 12 / 100; // Monthly rate
    const tenure = parseFloat(loanTenure.value) * 12; // In months
    
    if (principal && rate && tenure) {
        // EMI = [P x R x (1+R)^N]/[(1+R)^N-1]
        const emi = (principal * rate * Math.pow(1 + rate, tenure)) / (Math.pow(1 + rate, tenure) - 1);
        const totalAmount = emi * tenure;
        const totalInterest = totalAmount - principal;
        
        // Update display
        document.getElementById('emiAmount').textContent = '₹' + Math.round(emi).toLocaleString();
        document.getElementById('totalInterest').textContent = '₹' + Math.round(totalInterest).toLocaleString();
        document.getElementById('totalAmount').textContent = '₹' + Math.round(totalAmount).toLocaleString();
    }
}

// Sync input fields with range sliders
if (loanAmount && loanAmountRange) {
    loanAmount.addEventListener('input', function() {
        loanAmountRange.value = this.value;
        calculateEMI();
    });
    
    loanAmountRange.addEventListener('input', function() {
        loanAmount.value = this.value;
        calculateEMI();
    });
}

if (interestRate && interestRateRange) {
    interestRate.addEventListener('input', function() {
        interestRateRange.value = this.value;
        calculateEMI();
    });
    
    interestRateRange.addEventListener('input', function() {
        interestRate.value = this.value;
        calculateEMI();
    });
}

if (loanTenure && loanTenureRange) {
    loanTenure.addEventListener('input', function() {
        loanTenureRange.value = this.value;
        calculateEMI();
    });
    
    loanTenureRange.addEventListener('input', function() {
        loanTenure.value = this.value;
        calculateEMI();
    });
}

// Calculate on page load if calculator exists
if (loanAmount) {
    calculateEMI();
}

// Contact Form Validation and Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (contactForm.checkValidity()) {
            const formMessage = document.getElementById('formMessage');
            formMessage.innerHTML = '<div class="alert alert-success">Thank you! Your message has been sent successfully. We will get back to you soon.</div>';
            contactForm.reset();
            contactForm.classList.remove('was-validated');
            
            // Scroll to message
            formMessage.scrollIntoView({ behavior: 'smooth' });
            
            // Clear message after 5 seconds
            setTimeout(() => {
                formMessage.innerHTML = '';
            }, 5000);
        } else {
            contactForm.classList.add('was-validated');
        }
    });
}

// Login Form - Password Toggle
const togglePassword = document.getElementById('togglePassword');
const loginPassword = document.getElementById('loginPassword');
const eyeIcon = document.getElementById('eyeIcon');

if (togglePassword && loginPassword) {
    togglePassword.addEventListener('click', function() {
        const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        loginPassword.setAttribute('type', type);
        
        // Toggle eye icon
        if (type === 'password') {
            eyeIcon.classList.remove('fa-eye-slash');
            eyeIcon.classList.add('fa-eye');
        } else {
            eyeIcon.classList.remove('fa-eye');
            eyeIcon.classList.add('fa-eye-slash');
        }
    });
}

// Login Form Validation and Submission
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (loginForm.checkValidity()) {
            // Simulate login (in real app, this would be an API call)
            alert('Login functionality would be implemented with backend integration.');
            // Redirect to dashboard or home page
            // window.location.href = 'index.html';
        } else {
            loginForm.classList.add('was-validated');
        }
    });
}

// Mega Menu Hover Effect (Desktop Only)
if (window.innerWidth > 991) {
    const megaDropdowns = document.querySelectorAll('.mega-dropdown');
    
    megaDropdowns.forEach(dropdown => {
        dropdown.addEventListener('mouseenter', function() {
            const dropdownMenu = this.querySelector('.dropdown-menu');
            if (dropdownMenu) {
                dropdownMenu.classList.add('show');
            }
        });
        
        dropdown.addEventListener('mouseleave', function() {
            const dropdownMenu = this.querySelector('.dropdown-menu');
            if (dropdownMenu) {
                dropdownMenu.classList.remove('show');
            }
        });
    });
}

// Animate Elements on Scroll
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

// Apply fade-in animation to cards and sections
document.querySelectorAll('.account-card, .loan-card, .testimonial-card, .investment-card, .offer-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
    animateOnScroll.observe(element);
});

// Bootstrap Carousel Auto-play
const heroCarousel = document.querySelector('#heroCarousel');
if (heroCarousel) {
    const carousel = new bootstrap.Carousel(heroCarousel, {
        interval: 5000,
        wrap: true,
        keyboard: true,
        pause: 'hover'
    });
}

// Prevent default on empty links
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
    });
});

// Toast Notification Function
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#00563f' : '#ffc107'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add CSS for toast animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Show toast on form button clicks (for demo purposes)
document.querySelectorAll('.btn-primary-custom, .btn-account').forEach(btn => {
    if (!btn.closest('form')) { // Exclude form submit buttons
        btn.addEventListener('click', function(e) {
            const text = this.textContent.trim();
            if (text.includes('Apply') || text.includes('Open') || text.includes('Get')) {
                e.preventDefault();
                showToast('Thank you for your interest! Our team will contact you shortly.');
            }
        });
    }
});

// Loading Animation on Page Load
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const navbar = document.querySelector('.navbar');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarCollapse && !navbar.contains(event.target) && navbarCollapse.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
    }
});

// Lazy Loading for Images (if images are added later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// Form Field Validation Feedback
document.querySelectorAll('.form-control, .form-select').forEach(field => {
    field.addEventListener('blur', function() {
        if (this.checkValidity()) {
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
        } else {
            this.classList.remove('is-valid');
            this.classList.add('is-invalid');
        }
    });
});

// Console Welcome Message
console.log('%c Welcome to Teztecch Bank! ', 'background: #00563f; color: white; font-size: 20px; padding: 10px;');
console.log('%c Your Trusted Financial Partner ', 'background: #ffc107; color: black; font-size: 14px; padding: 5px;');

// Mobile Device Detection
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
if (isMobile) {
    document.body.classList.add('mobile-device');
}

// Performance Optimization - Debounce Scroll Events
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

// Optimized Scroll Handler
const optimizedScrollHandler = debounce(function() {
    // Any additional scroll-based animations can go here
}, 100);

window.addEventListener('scroll', optimizedScrollHandler);

// Initialize all tooltips (if Bootstrap is being used for tooltips)
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

console.log('Teztecch Bank website initialized successfully!');
function togglePassword() {
  const password = document.getElementById("password");
  const icon = document.querySelector(".toggle-password i");

  if (password.type === "password") {
    password.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    password.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}
