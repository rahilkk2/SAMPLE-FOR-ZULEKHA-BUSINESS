// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Handle staggered animations for collection cards
            if (entry.target.classList.contains('collections')) {
                const cards = entry.target.querySelectorAll('.stagger-item');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 150 * index);
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select elements to animate
document.addEventListener('DOMContentLoaded', () => {
    // Add base styles for staggered items
    const staggerItems = document.querySelectorAll('.stagger-item');
    staggerItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });

    const animatedElements = document.querySelectorAll('.fade-in, .slide-up, .collections');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add visible class to hero elements immediately
    setTimeout(() => {
        document.querySelector('.hero-content.fade-in')?.classList.add('visible');
        document.querySelector('.hero-graphic.slide-up')?.classList.add('visible');
    }, 100);
});
