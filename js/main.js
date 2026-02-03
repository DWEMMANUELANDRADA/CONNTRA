// Navbar scroll effect
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('#mainNav');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Close mobile menu on link click
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // Functional Contact Form Simulation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get values
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;

            // Simple validation check (HTML5 covers most)
            if (nombre && email) {
                // Simulate sending
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;

                submitBtn.disabled = true;
                submitBtn.innerText = 'ENVIANDO...';

                setTimeout(() => {
                    alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje. Nos pondremos en contacto contigo pronto en ${email}.`);
                    contactForm.reset();
                    submitBtn.innerText = 'ENVIADO';
                    submitBtn.classList.remove('btn-primary', 'neon-button');
                    submitBtn.classList.add('btn-success');

                    setTimeout(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerText = originalText;
                        submitBtn.classList.remove('btn-success');
                        submitBtn.classList.add('btn-primary', 'neon-button');
                    }, 3000);
                }, 1500);
            }
        });
    }

    // Scroll Reveal Animation (Simple version)
    // Select all elements with class 'fade-in' or similar if added. 
    // Currently using CSS animation on Hero, but we can add more here if needed.

    // Article "Read More" Toggle
    const toggleButtons = document.querySelectorAll('.toggle-article');
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const content = button.previousElementSibling; // The div with class .article-content
            if (content.classList.contains('d-none')) {
                content.classList.remove('d-none');
                content.classList.add('fade-in-text'); // Optional animation helper
                button.innerText = 'Leer menos';
            } else {
                content.classList.add('d-none');
                button.innerText = 'Leer más';
            }
        });
    });
    // Theme Switcher Logic
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement; // or document.body if using that

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        if (theme === 'light') {
            htmlElement.setAttribute('data-theme', 'light');
            themeIcon.classList.remove('bi-sun-fill');
            themeIcon.classList.add('bi-moon-fill');
            themeToggle.classList.remove('btn-outline-light');
            themeToggle.classList.add('btn-outline-dark');
        } else {
            htmlElement.removeAttribute('data-theme'); // Default is dark
            themeIcon.classList.remove('bi-moon-fill');
            themeIcon.classList.add('bi-sun-fill');
            themeToggle.classList.remove('btn-outline-dark');
            themeToggle.classList.add('btn-outline-light');
        }
        localStorage.setItem('theme', theme);
    }
});
