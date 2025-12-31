/**
 * Cookie Clicker - Christmas Edition
 * Main Entry Point (Mockup Demo)
 */

// Simple demo functionality for the mockup
document.addEventListener('DOMContentLoaded', () => {
    const cookieButton = document.getElementById('mainCookie');
    const cookieCountEl = document.getElementById('cookieCount');
    const clickParticles = document.getElementById('clickParticles');
    
    let cookies = 1234567;
    
    // Cookie click handler with particle effect
    cookieButton.addEventListener('click', (e) => {
        cookies += 1;
        cookieCountEl.textContent = cookies.toLocaleString();
        
        // Create click particle
        createParticle(e.clientX, e.clientY);
        
        // Add satisfying click feedback
        cookieButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            cookieButton.style.transform = '';
        }, 100);
    });
    
    // Create floating +1 particle
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'click-particle';
        particle.textContent = '+1';
        particle.style.left = `${x - 20}px`;
        particle.style.top = `${y - 20}px`;
        document.body.appendChild(particle);
        
        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
    
    // Simulate cookies per second counter
    setInterval(() => {
        cookies += 1234;
        cookieCountEl.textContent = cookies.toLocaleString();
    }, 1000);
    
    // Add hover effects to cards
    document.querySelectorAll('.upgrade-card:not(.locked), .autoclicker-card:not(.locked)').forEach(card => {
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        });
    });
    
    // Theme button handlers (demo only)
    document.querySelectorAll('.theme-btn:not(.locked)').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    console.log('Cookie Clicker Christmas Edition loaded!');
});
