document.addEventListener("DOMContentLoaded", () => {
    // Select elements
    const menuBtn = document.getElementById("hamburger"); // Updated to match your HTML
    const navLinks = document.getElementById("menulist"); // Your navigation links list
    const menuBtnIcon = menuBtn.querySelector("span"); // Assuming you're using span for icon
  
    // Check if elements exist
    if (menuBtn && navLinks && menuBtnIcon) {
      menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
  
        const isOpen = navLinks.classList.contains("open");
        menuBtnIcon.classList.toggle("ri-close-line", isOpen);
        menuBtnIcon.classList.toggle("ri-menu-line", !isOpen);
      });
  
      navLinks.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtnIcon.classList.remove("ri-close-line");
        menuBtnIcon.classList.add("ri-menu-line");
      });
    }
  
    const scrollRevealOption = {
      distance: "50px",
      origin: "bottom",
      duration: 1000,
    };
  
    // ScrollReveal animations
    ScrollReveal().reveal(".header__container .section__subheader", scrollRevealOption);
    ScrollReveal().reveal(".header__container h1", { ...scrollRevealOption, delay: 500 });
    ScrollReveal().reveal(".header__container .btn", { ...scrollRevealOption, delay: 1000 });
    ScrollReveal().reveal(".room__card", { ...scrollRevealOption, interval: 500 });
    ScrollReveal().reveal(".feature__card", { ...scrollRevealOption, interval: 500 });
    ScrollReveal().reveal(".news__card", { ...scrollRevealOption, interval: 500 });
  });
  let isSpeaking = false; // Track whether the speech synthesis is currently active
    
      function readTextAloud() {
         if (isSpeaking) {
             window.speechSynthesis.cancel(); // Stop any ongoing speech
             isSpeaking = false; // Update the state to not speaking
         } else {
             const textElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span,a, button,span');
             const utterance = new SpeechSynthesisUtterance();
    
             // Combine text content of selected elements into a single string
             utterance.text = Array.prototype.map.call(textElements, (element) => element.textContent).join(' ');
             utterance.voice = window.speechSynthesis.getVoices()[0]; // Set the voice (default)
             utterance.lang = 'en-US'; // Set language
    
             // Event listener to update the speaking state when the speech starts or ends
             utterance.onstart = function() {
                 isSpeaking = true; // Update state to speaking
             };
    
             utterance.onend = function() {
                 isSpeaking = false; // Update state to not speaking when finished
             };
    
             // Start speaking
             window.speechSynthesis.speak(utterance);
            }
        }
        const screenReaderButton = document.getElementById('screen-reader-button');
        screenReaderButton.addEventListener('click', readTextAloud);
        // Toggle navigation menu on hamburger click
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navlinks = document.querySelector('.navlinks');

  hamburger.addEventListener('click', function() {
      navlinks.classList.toggle('show'); // Toggle the display of navigation links
  });
});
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


