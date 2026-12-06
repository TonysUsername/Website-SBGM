// ==================== SMOOTH SCROLLING FOR NAVIGATION LINKS ====================
// This makes clicking on navigation links scroll smoothly to the section
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== ACTIVE NAVIGATION LINK HIGHLIGHTING ====================
// This highlights the current section in the navigation menu based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    
    // Check which section is currently in view
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    // Update active class on navigation links
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== HELP BUTTON FUNCTION ====================
// This function is called when the help button is clicked
// Customize the alert message here with your contact information
function showHelp() {
    alert('Need help? Contact us at:\n\nEmail: info@businesspro.com\nPhone: (555) 123-4567\n\nOr click "Get a Quote" to get started!');
}

// ==================== PAGE LOAD ANIMATIONS ====================
// Add entrance animations when the page loads
window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 0.8s ease-out';
    }
    
    if (heroImage) {
        heroImage.style.animation = 'fadeInRight 0.8s ease-out 0.2s both';
    }
});

// ==================== ADDITIONAL INTERACTIVE FEATURES ====================
// You can add more JavaScript functionality here as needed

// Example: Log when buttons are clicked (useful for tracking)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        console.log('Button clicked:', this.textContent.trim());
    });
});

// Example: Add parallax effect on scroll (optional - uncomment to enable)
/*
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});
*/
// ==================== FOOTER: AUTO-UPDATE COPYRIGHT YEAR ====================
const yearSpan = document.getElementById('current-year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ===== Quote popup =====
const quoteModal = document.getElementById('quote-modal');
const quoteForm = document.getElementById('quote-form');

function openQuote() {
    quoteModal.classList.add('open');
    quoteModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closeQuote() {
    quoteModal.classList.remove('open');
    quoteModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

// Open from any button with class "open-quote"
document.querySelectorAll('.open-quote').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        openQuote();
    });
});

// Close with the X button
document.getElementById('modal-close').addEventListener('click', closeQuote);

// Close by clicking the dark area outside the form
quoteModal.addEventListener('click', function (e) {
    if (e.target === quoteModal) closeQuote();
});

// Close with the Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeQuote();
});

// Handle submit (see note below)
quoteForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thanks! We received your request and will be in touch soon.');
    quoteForm.reset();
    closeQuote();
});