// I-Pro Solutions Website JavaScript - Complete Implementation

// Global variables
let currentSection = 'home';
let isTransitioning = false;
let countersAnimated = false;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('I-Pro Solutions website loaded successfully');
    
    // Initialize functionality
    initNavigation();
    initMobileMenu();
    initContactForm();
    initScrollAnimations();
    initDropdownNavigation();
    
    // Handle initial page load
    handleInitialLoad();
    
    // Initialize hero animations
    setTimeout(() => {
        if (currentSection === 'home') {
            initHeroAnimations();
        }
    }, 500);
    
    console.log('All functionality initialized');
});

// Initialize navigation functionality
function initNavigation() {
    console.log('Initializing navigation...');
    
    // Add event listeners to all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const onclick = this.getAttribute('onclick');
            if (onclick && onclick.includes('showSection')) {
                const sectionMatch = onclick.match(/showSection\('([^']+)'\)/);
                if (sectionMatch) {
                    showSection(sectionMatch[1]);
                }
            }
        });
    });
    
    // Initialize brand click
    const navBrand = document.querySelector('.nav-brand');
    if (navBrand) {
        navBrand.addEventListener('click', function() {
            showSection('home');
        });
    }
    
    // Initialize all clickable elements
    initializeOnClickButtons();
}

// Initialize all buttons with onclick attributes
function initializeOnClickButtons() {
    const buttons = document.querySelectorAll('[onclick]');
    buttons.forEach(button => {
        const onclickAttr = button.getAttribute('onclick');
        
        // Handle showSection calls
        if (onclickAttr.includes('showSection')) {
            const sectionMatch = onclickAttr.match(/showSection\('([^']+)'\)/);
            if (sectionMatch) {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    showSection(sectionMatch[1]);
                });
            }
        }
        
        // Handle WhatsApp calls
        if (onclickAttr.includes('openWhatsApp')) {
            const messageMatch = onclickAttr.match(/openWhatsApp\('([^']+)'\)/);
            if (messageMatch) {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    openWhatsApp(messageMatch[1]);
                });
            }
        }
    });
}

// Enhanced navigation function with smooth transitions
function showSection(sectionId) {
    if (isTransitioning || currentSection === sectionId) return;
    
    console.log('Navigating to section:', sectionId);
    isTransitioning = true;
    
    // Close all dropdowns when navigating
    closeAllDropdowns();
    
    // Update navigation active states
    updateNavigationState(sectionId);
    
    // Get current and target sections
    const currentSectionEl = document.querySelector('.section.active');
    const targetSection = document.getElementById(sectionId);
    
    if (!targetSection) {
        console.error('Section not found:', sectionId);
        isTransitioning = false;
        return;
    }
    
    // Add transition animation to current section
    if (currentSectionEl) {
        currentSectionEl.style.transform = 'translateY(-20px)';
        currentSectionEl.style.opacity = '0';
        
        setTimeout(() => {
            currentSectionEl.classList.remove('active');
            currentSectionEl.style.display = 'none';
            currentSectionEl.style.transform = '';
            currentSectionEl.style.opacity = '';
        }, 300);
    }
    
    // Show target section with animation
    setTimeout(() => {
        targetSection.style.opacity = '0';
        targetSection.style.transform = 'translateY(20px)';
        targetSection.style.display = 'block';
        
        requestAnimationFrame(() => {
            targetSection.classList.add('active');
            targetSection.style.opacity = '1';
            targetSection.style.transform = 'translateY(0)';
            
            setTimeout(() => {
                targetSection.style.opacity = '';
                targetSection.style.transform = '';
                isTransitioning = false;
                
                // Initialize hero animations if navigating to home
                if (sectionId === 'home') {
                    setTimeout(() => {
                        initHeroAnimations();
                    }, 300);
                }
            }, 400);
        });
        
        currentSection = sectionId;
        updateURL(sectionId);
        closeMobileMenu();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
    }, currentSectionEl ? 150 : 0);
}

// Update navigation active states
function updateNavigationState(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link');
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    
    // Clear all active states
    navLinks.forEach(link => link.classList.remove('active'));
    dropdownItems.forEach(item => item.classList.remove('active'));
    
    // Set active state for regular nav links
    navLinks.forEach(link => {
        const onclickAttr = link.getAttribute('onclick');
        if (onclickAttr && onclickAttr.includes(`'${sectionId}'`)) {
            link.classList.add('active');
        }
    });
    
    // Set active state for dropdown items
    dropdownItems.forEach(item => {
        const onclickAttr = item.getAttribute('onclick');
        if (onclickAttr && onclickAttr.includes(`'${sectionId}'`)) {
            item.classList.add('active');
            // Also mark the parent dropdown as active
            const parentDropdown = item.closest('.nav-dropdown');
            if (parentDropdown) {
                const parentLink = parentDropdown.querySelector('.nav-link');
                if (parentLink) {
                    parentLink.classList.add('active');
                }
            }
        }
    });
}

// Initialize dropdown navigation
function initDropdownNavigation() {
    console.log('Initializing dropdown navigation...');
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-dropdown')) {
            closeAllDropdowns();
        }
    });
    
    // Close dropdowns when pressing Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllDropdowns();
        }
    });
}

// Function to toggle dropdown menus
function toggleDropdown(dropdownId) {
    console.log('Toggling dropdown:', dropdownId);
    
    const dropdown = document.getElementById(dropdownId);
    const navDropdown = dropdown ? dropdown.parentElement : null;
    
    if (dropdown && navDropdown) {
        // Close all other dropdowns first
        closeAllDropdowns(dropdownId);
        
        // Toggle current dropdown
        const isActive = dropdown.classList.contains('active');
        
        if (isActive) {
            dropdown.classList.remove('active');
            navDropdown.classList.remove('active');
        } else {
            dropdown.classList.add('active');
            navDropdown.classList.add('active');
        }
    }
}

// Function to close all dropdowns except the specified one
function closeAllDropdowns(exceptId = null) {
    const dropdowns = document.querySelectorAll('.dropdown-menu');
    const navDropdowns = document.querySelectorAll('.nav-dropdown');
    
    dropdowns.forEach(dropdown => {
        if (!exceptId || dropdown.id !== exceptId) {
            dropdown.classList.remove('active');
        }
    });
    
    navDropdowns.forEach(navDropdown => {
        const dropdown = navDropdown.querySelector('.dropdown-menu');
        if (!exceptId || !dropdown || dropdown.id !== exceptId) {
            navDropdown.classList.remove('active');
        }
    });
}

// WhatsApp function
function openWhatsApp(message, phone = '919324090425') {
    console.log('Opening WhatsApp with message:', message);
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phone}?text=${encodedMessage}`;
    
    // Open in new window
    window.open(whatsappURL, '_blank');
}

// Mobile menu functionality
function initMobileMenu() {
    console.log('Initializing mobile menu...');
    
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                if (navMenu.classList.contains('active')) {
                    closeMobileMenu();
                }
            }
        });
        
        // Close menu when clicking on nav links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(closeMobileMenu, 100);
            });
        });
    }
}

function toggleMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        const isActive = navMenu.classList.contains('active');
        
        if (isActive) {
            closeMobileMenu();
        } else {
            navMenu.classList.add('active');
            navToggle.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
}

function closeMobileMenu() {
    console.log('Closing mobile menu');
    
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
        closeAllDropdowns();
    }
}

// Initialize hero banner animations
function initHeroAnimations() {
    console.log('Initializing hero animations...');
    
    // Ensure we're on the home section
    const homeSection = document.getElementById('home');
    if (!homeSection || !homeSection.classList.contains('active')) {
        return;
    }
    
    // Animate counter statistics
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length > 0 && !countersAnimated) {
        statNumbers.forEach(statNumber => {
            animateCounter(statNumber);
        });
        countersAnimated = true;
    }
}

// Counter animation for statistics
function animateCounter(element) {
    const target = element.textContent;
    const numberMatch = target.match(/\d+/);
    if (!numberMatch) return;
    
    const targetNumber = parseInt(numberMatch[0]);
    const suffix = target.replace(/\d+/, '');
    let current = 0;
    const increment = Math.ceil(targetNumber / 50);
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= targetNumber) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = current + suffix;
        }
    }, 30);
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmit(this);
        });
    }
}

function handleContactFormSubmit(form) {
    console.log('Handling contact form submit');
    
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const service = formData.get('service');
    const message = formData.get('message');
    
    // Create WhatsApp message
    const whatsappMessage = `Hi! I'm ${name}.\\n\\nEmail: ${email}\\nPhone: ${phone}\\nService: ${service}\\n\\nMessage: ${message}`;
    
    // Open WhatsApp
    openWhatsApp(whatsappMessage);
    
    // Show success message
    showNotification('Thank you! Your message will be sent via WhatsApp.', 'success');
    
    // Reset form
    form.reset();
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate in
    const animateElements = document.querySelectorAll('.service-card, .package-card, .testimonial-card, .benefit-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 16px 24px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                animation: slideInRight 0.3s ease-out;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            }
            .notification-success {
                background: linear-gradient(135deg, #10b981, #059669);
            }
            .notification-error {
                background: linear-gradient(135deg, #ef4444, #dc2626);
            }
            .notification-info {
                background: linear-gradient(135deg, #10b981, #059669);
            }
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Update URL without page reload
function updateURL(sectionId) {
    const url = new URL(window.location);
    url.hash = sectionId;
    window.history.pushState({}, '', url);
}

// Handle initial page load
function handleInitialLoad() {
    console.log('Handling initial page load...');
    
    // Check for hash in URL
    const hash = window.location.hash.substring(1);
    const initialSection = hash && document.getElementById(hash) ? hash : 'home';
    
    // Show initial section
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.display = 'none';
        section.classList.remove('active');
    });
    
    const homeSection = document.getElementById(initialSection);
    if (homeSection) {
        homeSection.style.display = 'block';
        homeSection.classList.add('active');
        currentSection = initialSection;
        updateNavigationState(initialSection);
    }
    
    console.log('Initial page load handled, showing section:', initialSection);
}

// Handle browser back/forward
window.addEventListener('popstate', function(e) {
    const hash = window.location.hash.substring(1);
    const targetSection = hash || 'home';
    if (targetSection !== currentSection) {
        showSection(targetSection);
    }
});

// Handle keyboard navigation
document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        closeMobileMenu();
        closeAllDropdowns();
    }
});

// Make functions globally available
window.showSection = showSection;
window.openWhatsApp = openWhatsApp;
window.toggleDropdown = toggleDropdown;
window.closeAllDropdowns = closeAllDropdowns;

// Debug function
function debugCurrentState() {
    console.log('Current section:', currentSection);
    console.log('Is transitioning:', isTransitioning);
    console.log('Active section:', document.querySelector('.section.active'));
}

window.debugCurrentState = debugCurrentState;