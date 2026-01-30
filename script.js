// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

document.documentElement.setAttribute('data-theme', currentTheme);
themeToggle.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// Project Modal
const viewBtns = document.querySelectorAll('.view-btn');
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-description');
const modalLink = document.getElementById('modal-link');
const closeModal = document.query

// Contact Form Submission
const contactForm = document.getElementById('contact-form');
const successPopup = document.getElementById('success-popup');
const closePopup = document.querySelector('.close-popup');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success popup
        successPopup.style.display = 'block';
        
        // Reset form
        contactForm.reset();
        
        // Hide popup after 5 seconds
        setTimeout(() => {
            successPopup.style.display = 'none';
        }, 5000);
    });
}

// Close popup when clicking the close button
if (closePopup) {
    closePopup.addEventListener('click', () => {
        successPopup.style.display = 'none';
    });
}

// Close popup when clicking outside the popup
if (successPopup) {
    window.addEventListener('click', (e) => {
        if (e.target === successPopup) {
            successPopup.style.display = 'none';
        }
    });
}