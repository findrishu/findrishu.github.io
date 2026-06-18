// Theme Initialization
const savedTheme = localStorage.getItem('selectedTheme') || 'paper-pink';
document.documentElement.setAttribute('data-theme', savedTheme);

document.addEventListener('DOMContentLoaded', () => {
    // Theme Switcher Logic
    const themeBtn = document.getElementById('themeBtn');
    const themeDropdown = document.getElementById('themeDropdown');
    const themeOptions = document.querySelectorAll('.theme-option');

    if (themeBtn && themeDropdown) {
        themeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            themeDropdown.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!themeDropdown.contains(e.target) && e.target !== themeBtn) {
                themeDropdown.classList.remove('show');
            }
        });

        themeOptions.forEach(option => {
            option.addEventListener('click', () => {
                const newTheme = option.getAttribute('data-set-theme');
                document.documentElement.setAttribute('data-theme', newTheme);
                localStorage.setItem('selectedTheme', newTheme);
                themeDropdown.classList.remove('show');
            });
        });
    }

    // Update timestamp
    const timeEl = document.getElementById('current-time');
    const dateEl = document.getElementById('current-date');
    
    function updateTime() {
        const now = new Date();
        timeEl.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        dateEl.textContent = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    
    setInterval(updateTime, 1000);
    updateTime();

    // Smooth scrolling for navigation stickers
    document.querySelectorAll('.sticker-tab').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#home') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });


    // Add active highlight to tabs when scrolling
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.sticker-tab');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.boxShadow = '3px 3px 0 var(--shadow)'; // Reset
            if (link.getAttribute('href').substring(1) === current) {
                link.style.boxShadow = '5px 5px 0 var(--accent-lightpink)';
            }
        });
    });
});
