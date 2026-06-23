document.addEventListener('DOMContentLoaded', () => {
    const burgerToggle = document.getElementById('burger-toggle');
    const navLinksMenu = document.getElementById('nav-links-menu');
    const siteHeader = document.querySelector('.site-header');

    // Toggle mobile navigation menu
    if (burgerToggle && navLinksMenu) {
        burgerToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            burgerToggle.classList.toggle('active');
            navLinksMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside of it
    document.addEventListener('click', (event) => {
        if (navLinksMenu && navLinksMenu.classList.contains('active')) {
            const isClickInsideMenu = navLinksMenu.contains(event.target);
            const isClickInsideToggle = burgerToggle.contains(event.target);
            
            if (!isClickInsideMenu && !isClickInsideToggle) {
                burgerToggle.classList.remove('active');
                navLinksMenu.classList.remove('active');
            }
        }
    });

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (burgerToggle && navLinksMenu) {
                burgerToggle.classList.remove('active');
                navLinksMenu.classList.remove('active');
            }
        });
    });

    // Handle site header glassmorphism/shadow styling on scroll
    const handleScroll = () => {
        if (window.scrollY > 20) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check on page load
    handleScroll();
});