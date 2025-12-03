document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');

            // Update aria-expanded if you want to be accessible
            const isExpanded = navLinks.classList.contains('open');
            mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('open')) {
                navLinks.classList.remove('open');
            }
        });
    });

    // Custom Smooth Scroll Function
    const smoothScrollTo = (target, duration = 1500) => {
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };

        // New easing function (easeInOutSine) pour scroll fluide et homogène
        const ease = (t, b, c, d) => {
            return -c / 2 * (Math.cos(Math.PI * t / d) - 1) + b;
        };

        requestAnimationFrame(animation);
    };

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                smoothScrollTo(targetElement, 500); // 1.5s duration for poetic feel
            }
        });
    });

    // Timeline Floating Button Logic
    const timelineBtn = document.getElementById('timeline-scroll-btn');
    if (timelineBtn) {
        timelineBtn.addEventListener('click', () => {
            const timelineItems = document.querySelectorAll('.timeline-item');
            const windowHeight = window.innerHeight;
            let targetItem = null;

            for (let item of timelineItems) {
                const rect = item.getBoundingClientRect();
                if (rect.top > windowHeight / 2) {
                    targetItem = item;
                    break;
                }
            }

            if (!targetItem) {
                const sortedItems = Array.from(timelineItems).sort((a, b) => a.offsetTop - b.offsetTop);
                const currentScroll = window.pageYOffset + windowHeight / 2;
                targetItem = sortedItems.find(item => item.offsetTop > currentScroll);
            }

            if (targetItem) {
                const targetPosition = targetItem.getBoundingClientRect().top + window.pageYOffset - (windowHeight / 2) + (targetItem.offsetHeight / 2);
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                let startTime = null;
                const duration = 500; 
                const animation = (currentTime) => {
                    if (startTime === null) startTime = currentTime;
                    const timeElapsed = currentTime - startTime;

                    // Même easing pour le bouton timeline
                    const ease = (t, b, c, d) => {
                        return -c / 2 * (Math.cos(Math.PI * t / d) - 1) + b;
                    };

                    const run = ease(timeElapsed, startPosition, distance, duration);
                    window.scrollTo(0, run);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                };
                requestAnimationFrame(animation);
            }
        });
    }
});
