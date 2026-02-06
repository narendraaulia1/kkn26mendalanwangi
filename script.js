// Slider functionality
let slideIndex = 0;
let slideTimer;

function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (!slides.length) return;
    
    if (n >= slides.length) {
        slideIndex = 0;
    }
    if (n < 0) {
        slideIndex = slides.length - 1;
    }
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[slideIndex].classList.add('active');
    if (dots[slideIndex]) {
        dots[slideIndex].classList.add('active');
    }
}

function changeSlide(n) {
    clearInterval(slideTimer);
    slideIndex += n;
    showSlide(slideIndex);
    startSlideTimer();
}

function currentSlide(n) {
    clearInterval(slideTimer);
    slideIndex = n;
    showSlide(slideIndex);
    startSlideTimer();
}

function startSlideTimer() {
    slideTimer = setInterval(() => {
        slideIndex++;
        showSlide(slideIndex);
    }, 5000); // Change slide every 5 seconds
}

// Auto-play slider
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.hero-slider')) {
        showSlide(slideIndex);
        startSlideTimer();
    }
});

// Scroll to top functionality
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Team member detail modal
function showMemberDetail(element) {
    const name = element.querySelector('h3').textContent;
    const position = element.querySelector('.position').textContent;
    const photo = element.querySelector('img').src;
    const instagram = element.getAttribute('data-ig');
    
    document.getElementById('modalName').textContent = name;
    document.getElementById('modalPosition').textContent = position;
    document.getElementById('modalPhoto').src = photo;
    
    const instagramBtn = document.getElementById('modalInstagram');
    if (instagram && instagram !== '') {
        instagramBtn.href = instagram;
        instagramBtn.style.display = 'flex';
    } else {
        instagramBtn.style.display = 'none';
    }
    
    document.getElementById('memberModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeMemberDetail() {
    document.getElementById('memberModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('memberModal');
    if (event.target === modal) {
        closeMemberDetail();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeMemberDetail();
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Animate elements on scroll
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function animateOnScroll() {
    const elements = document.querySelectorAll('.card, .program-card, .team-member, .social-card');
    elements.forEach(element => {
        if (isInViewport(element)) {
            element.classList.add('fade-in');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);
