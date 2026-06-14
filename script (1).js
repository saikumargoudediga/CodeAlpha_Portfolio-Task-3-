// 1. Dynamic Active Links Tracker during Window Scrolling
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Check if the section is currently in viewport view frame
        if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
    
    // Auto-trigger skill progress bars filling animation when user scans down
    if (current === 'skills') {
        animateSkills();
    }
});

// 2. Skill progress percentages activation pipeline
function animateSkills() {
    const progressBars = document.querySelectorAll('.skill-progress');
    progressBars.forEach(bar => {
        const widthTarget = bar.getAttribute('data-width');
        bar.style.width = widthTarget;
    });
}

// 3. Simple Client-Side Contact Form Confirmation Handling
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! Sai Kumar will get back to you shortly.');
    document.getElementById('contactForm').reset();
});