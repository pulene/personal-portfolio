document.addEventListener('DOMContentLoaded', () => {
    const mainNavLinks = document.querySelectorAll('.nav-link');
    const sectionsToObserve = document.querySelectorAll('#home, #projects, #contacts');

    // Modal elements
    const openModalBtn = document.getElementById('open-about-modal');
    const closeModalBtn = document.getElementById('close-about-modal');
    const modalOverlay = document.getElementById('about-modal-overlay');
    
    // Check if critical elements exist before proceeding
    if (!openModalBtn || !closeModalBtn || !modalOverlay) {
        console.error("Modal elements not found. Cannot set up modal functionality.");
    } else {
        // MODAL LOGIC (For About Me) 

        function openModal() {
            modalOverlay.style.display = 'flex';
            document.body.style.overflow = 'hidden'; 
            void modalOverlay.offsetWidth;
            modalOverlay.classList.add('active');

            mainNavLinks.forEach(l => l.classList.remove('active'));
        }

        // Function to close modal
        function closeModal() {
            modalOverlay.classList.remove('active');
            setTimeout(() => {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = ''; 
            }, 300);
        }

        openModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });

        closeModalBtn.addEventListener('click', closeModal);

        // Close modal when clicking outside (on the overlay)
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        // Close modal using ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                closeModal();
            }
        });

        // Initial check on load to ensure scrolling is enabled
        if (!modalOverlay.classList.contains('active')) {
            document.body.style.overflow = ''; 
        }
    }


    // SMOOTH SCROLLING 
    mainNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (e.target.closest('a').getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = e.target.closest('a').getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 110, 
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // SCROLL OBSERVER
    const observerOptions = {
        root: null,
        rootMargin: '-110px 0px -50% 0px', 
        threshold: 0 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!document.getElementById('about-modal-overlay').classList.contains('active')) {
                    mainNavLinks.forEach(link => link.classList.remove('active'));
                    
                    const activeLink = document.querySelector(`a[href="#${entry.target.id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            }
        });
    }, observerOptions);

    sectionsToObserve.forEach(section => {
        observer.observe(section);
    });
    
});

// DARK MODE TOGGLE LOGIC

const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeIconImg = document.getElementById('theme-icon-img');
const body = document.body;

// NEW ICON SOURCES
const LIGHT_MODE_ICON_SRC = 'pictures/mode-light.png'; // Icon to show when Dark Mode is active
const DARK_MODE_ICON_SRC = 'pictures/mode-dark.png';   // Icon to show when Light Mode is active

let currentTheme = localStorage.getItem('theme') || 'light'; 

if (themeIconImg) {
    if (currentTheme === 'dark') {
        // Theme is dark: button should show the light icon (action: switch to light)
        themeIconImg.src = LIGHT_MODE_ICON_SRC;
    } else {
        // Theme is light: button should show the dark icon (action: switch to dark)
        themeIconImg.src = DARK_MODE_ICON_SRC; 
    }
}


// 2. Toggle Functionality
if (themeToggleBtn && themeIconImg) {
    themeToggleBtn.addEventListener('click', () => {
        let theme = body.getAttribute('data-theme');
        
        if (theme === 'dark') {
            body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            
            themeIconImg.src = DARK_MODE_ICON_SRC; 
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');

            themeIconImg.src = LIGHT_MODE_ICON_SRC; 
        }
    });
}
