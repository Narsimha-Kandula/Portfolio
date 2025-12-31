document.addEventListener('DOMContentLoaded', () => {
    // Basic JS: Add a simple class to the header on scroll to make it stand out
    const header = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // We can also add a smooth scroll behavior for older browsers (though CSS handles most now)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

// Add the 'scrolled' class styling to your CSS for effect:
/* .navbar.scrolled {
    background-color: #fff; 
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}
*/