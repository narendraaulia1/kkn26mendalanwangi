// Navbar HTML
const navbarHTML = `
<nav id="navbar">
    <div class="nav-wrapper">
        <!-- Desktop Navigation -->
        <div class="nav-desktop">
            <a href="/" class="nav-logo-box">
                <img src="logo.svg" alt="Logo KKN 26 Mendalanwangi" id="logo-img">
                <span>KKN 26</span>
            </a>
            <div class="nav-menu-box">
                <a href="/" class="nav-link">Home</a>
                <a href="program.html" class="nav-link">Our Program</a>
                <a href="team.html" class="nav-link">Our Team</a>
            </div>
        </div>
        
        <!-- Mobile Navigation -->
        <div class="nav-mobile">
            <a href="/" class="nav-logo-mobile">
                <img src="logo.svg" alt="Logo KKN 26 Mendalanwangi">
                <span>KKN 26 Mendalanwangi</span>
            </a>
            <div class="mobile-tabs">
                <a href="/" class="mobile-tab">
                    <span>Home</span>
                </a>
                <a href="program.html" class="mobile-tab">
                    <span>Program</span>
                </a>
                <a href="team.html" class="mobile-tab">
                    <span>Team</span>
                </a>
            </div>
        </div>
    </div>
</nav>
`;

// Footer HTML
const footerHTML = `
<footer id="footer">
    <div class="footer-container">
        <div class="footer-content">
            <div class="footer-section">
                <a href="/" class="footer-logo">
                    <img src="logo.svg" alt="Logo KKN 26 Mendalanwangi">
                    <h3>KKN 26 Desa Mendalanwangi</h3>
                </a>
                <p>Kuliah Kerja Nyata - Mengabdi untuk Indonesia</p>
            </div>
            
            <div class="footer-section">
                <h4>Lokasi</h4>
                <p>📍 Dusun Sukoanyar<br>Desa Mendalanwangi, Wagir<br>Kabupaten Malang, Jawa Timur</p>
            </div>
            
            <div class="footer-section">
                <h4>Ikuti Kami</h4>
                <div class="footer-social">
                    <a href="https://www.instagram.com/kkn.mendalanwangi26/" target="_blank" title="Instagram">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                    </a>
                    <a href="https://www.tiktok.com/@kkn26_mendalanwangi" target="_blank" title="TikTok">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                        </svg>
                    </a>
                    <a href="#" target="_blank" title="YouTube">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                    </a>
                </div>
            </div>
            
            <div class="footer-section">
                <h4>Peta Lokasi</h4>
                <div class="footer-map">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d246.9086314466006!2d112.60058848252868!3d-8.04646194820449!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1770564081440!5m2!1sid!2sid" width="100%" height="150" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                </div>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p>&copy; 2026 KKN 26 Desa Mendalanwangi. All Rights Reserved.</p>
        </div>
    </div>
</footer>
`;

// Insert navbar and footer when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Insert navbar
    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer) {
        navbarContainer.innerHTML = navbarHTML;
    }
    
    // Insert footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = footerHTML;
    }
    
    // Initialize navbar functionality after insertion
    initNavbar();
});

// Navbar functionality
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileTabs = document.querySelectorAll('.mobile-tab');
    
    // Check current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const isHomePage = currentPage === 'index.html' || currentPage === '';
    
    // If not home page, make navbar solid from start
    if (!isHomePage) {
        navbar.classList.add('solid-nav');
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Set active link for desktop
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (href === '/' && (currentPage === 'index.html' || currentPage === ''))) {
            link.classList.add('active');
        }
    });
    
    // Set active tab for mobile
    mobileTabs.forEach(tab => {
        const href = tab.getAttribute('href');
        if (href === currentPage || (href === '/' && (currentPage === 'index.html' || currentPage === ''))) {
            tab.classList.add('active');
        }
    });
}

// Mobile popup navigation - removed as we now use inline tabs
function initMobilePopup() {
    // This function is no longer needed
}