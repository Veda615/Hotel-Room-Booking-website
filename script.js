// Toggle navigation menu on hamburger click
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navlinks = document.querySelector('.navlinks');

    hamburger.addEventListener('click', function() {
        navlinks.classList.toggle('show'); // Toggle the display of navigation links
    });
});

// Subscribe Form
function emailfun() {
    var email = document.getElementById("email").value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === '') {
        alert('Please enter an email address.');
    } else if (!emailPattern.test(email)) {
        alert('Invalid email address.');
    } else {
        alert('You have subscribed!');
    }
}
const themeToggle = document.getElementById('themeToggle');
const toggleIcon = document.getElementById('toggle-icon');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDarkMode = document.body.classList.contains('dark');
    
    // Toggle the icon between sun and moon
    if (isDarkMode) {
        toggleIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        toggleIcon.classList.replace('fa-sun', 'fa-moon');
    }
});
