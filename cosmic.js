// Check for saved theme preference or default to 'light'
const theme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', theme);

// Initialize particles only if in light theme
if (theme === 'light') {
    particlesJS('particles-js', {
        particles: {
            number: { value: 100 },
            color: { value: '#ffffff' },
            shape: {
                type: 'circle',
            },
            opacity: {
                value: 0.5,
                random: true,
            },
            size: {
                value: 2,
                random: true,
            },
            move: {
                enable: true,
                speed: 1,
                direction: 'none',
                random: true,
                out_mode: 'out',
            }
        },
        interactivity: {
            events: {
                onhover: {
                    enable: true,
                    mode: 'repulse'
                }
            }
        }
    });
}

// Theme toggle function
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Reload particles when switching to light theme
    if (newTheme === 'light') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 100 },
                color: { value: '#ffffff' },
                shape: {
                    type: 'circle',
                },
                opacity: {
                    value: 0.5,
                    random: true,
                },
                size: {
                    value: 2,
                    random: true,
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    out_mode: 'out',
                }
            },
            interactivity: {
                events: {
                    onhover: {
                        enable: true,
                        mode: 'repulse'
                    }
                }
            }
        });
    }
}

// Parallax effect
document.addEventListener('mousemove', (e) => {
    const depth = 5;
    const moveX = (e.clientX - window.innerWidth / 2) / depth;
    const moveY = (e.clientY - window.innerHeight / 2) / depth;

    document.querySelectorAll('.galaxy-card').forEach(card => {
        card.style.transform = `perspective(1000px) translate3d(${moveX}px, ${moveY}px, 0)`;
    });
});

// Add solar system parallax effect
document.addEventListener('mousemove', (e) => {
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
        const solarSystem = document.querySelector('.solar-system');
        const rect = solarSystem.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const moveX = (e.clientX - centerX) / 50;
        const moveY = (e.clientY - centerY) / 50;
        
        solarSystem.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
    }
});

// Add random twinkling stars
function createStar() {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.cssText = `
        position: fixed;
        width: 2px;
        height: 2px;
        background: white;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
        animation: twinkle ${1 + Math.random() * 4}s infinite;
    `;
    document.body.appendChild(star);
}

for(let i = 0; i < 50; i++) {
    createStar();
}

// Falling stars animation for light theme
function createFallingStar() {
    if (document.documentElement.getAttribute('data-theme') !== 'light') return;
    
    const star = document.createElement('div');
    star.className = 'falling-star';
    
    // Random position and duration
    const startX = Math.random() * window.innerWidth;
    const duration = 1 + Math.random() * 2;
    const delay = Math.random() * 3;
    
    star.style.cssText = `
        left: ${startX}px;
        animation: fallingStar ${duration}s linear ${delay}s;
    `;
    
    document.body.appendChild(star);
    
    // Remove star after animation
    setTimeout(() => {
        star.remove();
    }, (duration + delay) * 1000);
}

// Create falling stars periodically in light theme
function startFallingStars() {
    setInterval(createFallingStar, 2000);
}

// Theme toggle functionality
document.addEventListener('DOMContentLoaded', () => {
    const themeSwitch = document.getElementById('theme-switch');
    
    // Check saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeSwitch.checked = savedTheme === 'light';
    
    if (savedTheme === 'light') {
        startFallingStars();
    }

    // Handle theme switch
    themeSwitch.addEventListener('change', () => {
        const theme = themeSwitch.checked ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (theme === 'light') {
            startFallingStars();
        } else {
            const solarSystem = document.querySelector('.solar-system');
            solarSystem.style.transform = 'translate(-50%, -50%)';
        }
    });
});

// Add highlight effect for about card
document.addEventListener('DOMContentLoaded', () => {
    const aboutCard = document.querySelector('.about-card');
    if (!aboutCard) return;

    aboutCard.addEventListener('mousemove', (e) => {
        const rect = aboutCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        aboutCard.style.setProperty('--x', `${x}px`);
        aboutCard.style.setProperty('--y', `${y}px`);
    });
});
