// Highlight current project in the navigation (if needed)
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('.project-list a');
    links.forEach(link => {
        if (window.location.pathname.includes(link.getAttribute('href'))) {
            link.classList.add('active');
        }
    });
});
