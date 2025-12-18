const options = {
    accessibility: true,
    prevNextButtons: true,
    pageDots: true,
    setGallerySize: false,
    arrowShape: {
        x0: 1,
        x1: 58,
        y1: 62,
        x2: 55,
        y2: 48,
        x3: 18
    },
};

// Function to set background position forr slides
function setBgPosition(slide, index) {
    const x = -(slide.target + flkty.x) / 3;
    slides[index].style.backgroundPosition = `${x}px`;
}

// Slides initialization
const carousel = document.querySelector('[carousel]');
const slides = Array.from(document.getElementsByClassName('carousel-cell'));
const flkty = new Flickity(carousel, options);

// Event listener using bg position

flkty.slides.forEach(setBgPosition);

flkty.on('scroll', () => {
    flkty.slides.forEach(setBgPosition);
});

// Hamburger menu toggle
const hum = document.querySelector('.humburger_menu');
const navLinks = document.querySelector('.nav_links');

if (hum && navLinks) {
    hum.setAttribute('role', 'button');
    hum.setAttribute('aria-expanded', 'false');
    hum.setAttribute('aria-controls', 'navLinks');

    hum.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hum.classList.toggle('active', isOpen);
        hum.setAttribute('aria-expanded', String(isOpen));
    });

    hum.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            hum.click();
        }
    });

    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hum.classList.remove('active');
        hum.setAttribute('aria-expanded', 'false');
    }));

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1200) {
            navLinks.classList.remove('open');
            hum.classList.remove('active');
            hum.setAttribute('aria-expanded', 'false');
        }
    });
}

var servicesFlkty = new Flickity('.services_carousel', {
    cellAlign: 'left',
    contain: true,
    wrapAround: true,
    autoPlay: 3000,
    pauseAutoPlayOnHover: true,
    pageDots: false,
    prevNextButtons: true
});
