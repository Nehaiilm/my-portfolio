/**
 * PORTFOLIO CORE INTERACTION SCRIPT (2026)
 * Handles Theme Toggle, Contact Form Validation, and Custom Animation States
 */

document.addEventListener('DOMContentLoaded', () => {
    initThemeEngine();
    initContactForm();
    initScrollAnimations();
});

/**
 * 🌙 DARK / LIGHT MODE ENGINE
 * Synchronizes browser local storage with system preferences
 */
function initThemeEngine() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    if (!themeToggleBtn || !themeIcon) return;

    // Apply initial icon state based on what HTML applied
    if (document.documentElement.classList.contains('dark')) {
        themeIcon.className = 'fa-solid fa-moon text-purple-400';
    } else {
        themeIcon.className = 'fa-solid fa-sun text-yellow-500';
    }

    // Toggle click event
    themeToggleBtn.addEventListener('click', () => {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
            themeIcon.className = 'fa-solid fa-sun text-yellow-500';
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
            themeIcon.className = 'fa-solid fa-moon text-purple-400';
        }
    });
}

/**
 * 📧 CONTACT FORM TRANSMISSION HANDLER
 * Intercepts submission for custom validation or API forwarding
 */
function initContactForm() {
    const contactForm = document.querySelector('#contact form');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevents page reload
        
        // Extract inputs securely
        const name = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const message = this.querySelector('textarea').value.trim();
        const submitBtn = this.querySelector('button[type="submit"]');

        if (!name || !email || !message) {
            alert('Please fill out all transmission fields.');
            return;
        }

        // Visual feedback during "sending" state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch animate-spin mr-2"></i> Encrypting & Sending...`;

        // Simulate network API delay (Replace this with real EmailJS / Formspree endpoints later)
        setTimeout(() => {
            alert(`Connection Initialized successfully! Thank you, ${name}.`);
            this.reset(); // Clear the form fields
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }, 1500);
    });
}

/**
 * 📊 PROGRESS BAR & INTERACTIVE GRAPHICS ANIMATION
 * Triggers bar filling styles dynamically when scrolled into view
 */
function initScrollAnimations() {
    const progressBars = document.querySelectorAll('#skills .w-full > div');
    
    if (!progressBars.length) return;

    const observerOptions = {
        root: null,
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Read the target layout width preset from style and trigger presentation transition
                const targetWidth = entry.target.style.width;
                entry.target.style.width = '0%';
                
                setTimeout(() => {
                    entry.target.style.width = targetWidth;
                }, 100);
                
                observer.unobserve(entry.target); // Run animation once
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => observer.observe(bar));
}