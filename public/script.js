document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('main-nav');
    const heroBg = document.querySelector('.hero-bg');
    const revealElements = document.querySelectorAll('.reveal-text, .reveal-text-slow, .project-card');

    // Navigation scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '1rem 0';
            nav.style.background = 'rgba(5, 5, 5, 0.9)';
        } else {
            nav.style.padding = '1.5rem 0';
            nav.style.background = 'transparent';
        }
    });

    // Parallax effect for Hero Background
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        heroBg.style.transform = `scale(1.1) translateY(${scrolled * 0.3}px)`;
    });

    // Reveal animations on scroll
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;

            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    // Add CSS for reveal animations dynamically or in style.css
    // I'll add them here for convenience in this specific case
    const style = document.createElement('style');
    style.textContent = `
        .reveal-text, .reveal-text-slow {
            opacity: 0;
            transform: translateY(30px);
            transition: all 1s ease-out;
        }
        .reveal-text.active, .reveal-text-slow.active {
            opacity: 1;
            transform: translateY(0);
        }
        .reveal-text-slow {
            transition-delay: 0.3s;
        }
        .project-card {
            opacity: 0;
            transform: scale(0.9);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .project-card.active {
            opacity: 1;
            transform: scale(1);
        }
    `;
    document.head.appendChild(style);

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load

    // Project Cards Hover Depth Effect
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
});
