// Tailwind Configuration
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#4b7c60",
                "lilac": "#C9A0DC",
                "gold": "#E8B23C",
                "background-light": "#f9fafa",
                "background-dark": "#161c19",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"],
                "serif": ["'Playfair Display'", "serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
}

// Interactivity
document.addEventListener('DOMContentLoaded', () => {
    // Dark mode toggle (optional, but good to have)
    const toggleDarkMode = () => {
        document.documentElement.classList.toggle('dark');
    };

    // Mobile menu logic (can be expanded)
    console.log('Lilac Greenscape Loaded');

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
});
