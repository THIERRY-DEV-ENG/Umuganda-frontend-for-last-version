// Global Scripts: Menu, Scroll Animation, Gallery Zoom

function toggleMenu() {
    document.querySelector('nav').classList.toggle('active');
}

// Scroll Animation
window.addEventListener('scroll', () => {
    document.querySelectorAll('.welcome, .section').forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (sectionTop < windowHeight - 100) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// On Load: Trigger scroll + Gallery tooltips + zoom
window.addEventListener('load', () => {
    window.dispatchEvent(new Event('scroll'));

    const images = document.querySelectorAll('.welcome .gallery img');
    images.forEach((img, index) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = index === 0 ? 'Joining Umuganda Community' : 'Community Work in Action';
        img.appendChild(tooltip);

        img.addEventListener('click', () => {
            img.classList.toggle('zoomed');
        });
    });
});


// Add this inside the scroll event listener
document.querySelectorAll('.about-container').forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (sectionTop < windowHeight - 100) {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
    }
});

window.addEventListener('scroll', () => {
    // Existing: welcome, section
    document.querySelectorAll('.welcome, .section, .about-container').forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (sectionTop < windowHeight - 100) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});


// main.js – global UI helpers (menu, scroll animation)
function toggleMenu() {
  const nav = document.querySelector('nav');
  nav.classList.toggle('active');
}

// Insert mobile menu button on small screens
window.addEventListener('load', () => {
  if (window.innerWidth <= 600) {
    const btn = document.createElement('button');
    btn.className = 'menu-btn';
    btn.innerHTML = 'Menu';
    btn.onclick = toggleMenu;
    document.querySelector('header').insertBefore(btn, document.querySelector('nav'));
  }
});

// Fade-in on scroll
window.addEventListener('scroll', () => {
  document.querySelectorAll(`
    .welcome, .section, .about-container,
    .support-container, .dashboard-container,
    .admin-container, .upload-container,
    .login-container, .register-container
  `).forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
});