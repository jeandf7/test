// Interactive functionality
document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('actionBtn');
    const message = document.getElementById('message');
    let clickCount = 0;
    
    const messages = [
        "Excellent! 🎉",
        "Bravo! Vous maîtrisez JavaScript! 💪",
        "Continuez comme ça! 🚀",
        "Vous êtes incroyable! ⭐",
        "HTML + CSS + JS = ❤️"
    ];
    
    button.addEventListener('click', function() {
        clickCount++;
        
        // Show message with animation
        message.textContent = messages[clickCount % messages.length];
        message.className = 'message success show';
        
        // Add a fun animation to the button
        button.style.animation = 'none';
        setTimeout(() => {
            button.style.animation = '';
        }, 10);
        
        // Hide message after 3 seconds
        setTimeout(() => {
            message.classList.remove('show');
        }, 3000);
    });
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Console greeting
    console.log('%cCoucou! 👋', 'font-size: 24px; color: #667eea; font-weight: bold;');
    console.log('%cVotre projet HTML est prêt à être personnalisé!', 'font-size: 14px; color: #764ba2;');
});
