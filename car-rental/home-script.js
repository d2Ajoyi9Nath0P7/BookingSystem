// home-script.js

document.addEventListener('DOMContentLoaded', function () {

    // ========================================
    // 1. NAVIGATION MENU FUNCTIONALITY
    // ========================================

    // Active nav item handling
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
        });
    });

    // ========================================
    // 2. MENU BUTTON (Profile/Login)
    // ========================================

    const menuBtn = document.querySelector('.menu-btn');
    if (menuBtn) {
        menuBtn.addEventListener('click', function () {
            // Already has onclick in HTML, but you can add more functionality here
            console.log('Menu button clicked - redirecting to login');
        });
    }

    // ========================================
    // 3. BECOME A HOST BUTTON
    // ========================================

    const becomeHostBtn = document.querySelector('.become-host');
    if (becomeHostBtn) {
        becomeHostBtn.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Become a host feature - Would open host registration form');
        });
    }

    // ========================================
    // 4. GLOBE BUTTON (Language/Region)
    // ========================================

    const globeBtn = document.querySelector('.icon-btn');
    if (globeBtn) {
        globeBtn.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Language/Region selector would open here');
        });
    }

    // ========================================
    // 5. SEARCH SECTION - WHERE INPUT & DROPDOWN
    // ========================================

    const whereInput = document.getElementById('whereInput');
    const whereSection = document.getElementById('whereSection');
    const suggestionsDropdown = document.getElementById('suggestionsDropdown');
    const suggestionItems = document.querySelectorAll('.suggestion-item');

    // Show dropdown when input is focused
    if (whereInput) {
        whereInput.addEventListener('focus', function () {
            suggestionsDropdown.classList.add('show');
        });

        // Filter suggestions based on input
        whereInput.addEventListener('input', function () {
            const searchValue = this.value.toLowerCase();
            suggestionItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchValue)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // Handle suggestion item clicks
    suggestionItems.forEach(item => {
        item.addEventListener('click', function () {
            const locationText = this.querySelector('h5').textContent;
            whereInput.value = locationText;
            suggestionsDropdown.classList.remove('show');
            console.log('Selected location:', locationText);
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function (e) {
        if (!whereSection.contains(e.target)) {
            suggestionsDropdown.classList.remove('show');
        }
    });

    // ========================================
    // 6. SEARCH BUTTON
    // ========================================

    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function (e) {
            e.preventDefault();

            const where = document.querySelector('#whereInput').value;
            const checkIn = document.querySelectorAll('.search-item input')[1].value;
            const checkOut = document.querySelectorAll('.search-item input')[2].value;
            const guests = document.querySelectorAll('.search-item input')[3].value;

            if (!where) {
                alert('Please select a destination');
                return;
            }

            console.log('Search Parameters:', {
                destination: where,
                checkIn: checkIn,
                checkOut: checkOut,
                guests: guests
            });

            alert(`Searching for properties in ${where || 'all locations'}`);
        });
    }

    // ========================================
    // 7. DATE INPUTS (Check-in/Check-out)
    // ========================================

    const dateInputs = document.querySelectorAll('.search-item input[type="text"]');
    dateInputs.forEach((input, index) => {
        if (index === 1 || index === 2) { // Check-in and Check-out
            input.addEventListener('focus', function () {
                this.type = 'date';
            });

            input.addEventListener('blur', function () {
                if (!this.value) {
                    this.type = 'text';
                }
            });
        }
    });

    // ========================================
    // 8. GUESTS INPUT
    // ========================================

    const guestsInput = document.querySelectorAll('.search-item input')[3];
    if (guestsInput) {
        guestsInput.addEventListener('focus', function () {
            this.type = 'number';
            this.min = '1';
            this.max = '16';
            this.placeholder = '1';
        });

        guestsInput.addEventListener('blur', function () {
            if (!this.value) {
                this.type = 'text';
                this.placeholder = 'Add guests';
            }
        });
    }

    // ========================================
    // 9. HOME CARDS - HEART BUTTON (Favorite)
    // ========================================

    const heartBtns = document.querySelectorAll('.heart-btn');
    heartBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation(); // Prevent card click

            if (this.textContent === '♡') {
                this.textContent = '♥';
                this.style.color = '#ff385c';
                console.log('Added to favorites');
            } else {
                this.textContent = '♡';
                this.style.color = '#fff';
                console.log('Removed from favorites');
            }
        });
    });

    // ========================================
    // 10. HOME CARDS - CLICK NAVIGATION
    // ========================================

    const homeCards = document.querySelectorAll('.home-card');
    homeCards.forEach(card => {
        card.addEventListener('click', function () {
            console.log('Navigating to property details...');
            // onclick already handled in HTML
        });
    });

    // ========================================
    // 11. NAVIGATION ARROW (Right Arrow)
    // ========================================

    const navArrowRight = document.querySelector('.nav-arrow-right');
    const homesContainer = document.querySelector('.homes-container');

    if (navArrowRight && homesContainer) {
        navArrowRight.addEventListener('click', function () {
            homesContainer.scrollBy({
                left: 300,
                behavior: 'smooth'
            });
        });
    }

    // ========================================
    // 12. HORIZONTAL SCROLL FOR HOMES
    // ========================================

    if (homesContainer) {
        let isDown = false;
        let startX;
        let scrollLeft;

        homesContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            homesContainer.style.cursor = 'grabbing';
            startX = e.pageX - homesContainer.offsetLeft;
            scrollLeft = homesContainer.scrollLeft;
        });

        homesContainer.addEventListener('mouseleave', () => {
            isDown = false;
            homesContainer.style.cursor = 'grab';
        });

        homesContainer.addEventListener('mouseup', () => {
            isDown = false;
            homesContainer.style.cursor = 'grab';
        });

        homesContainer.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - homesContainer.offsetLeft;
            const walk = (x - startX) * 2;
            homesContainer.scrollLeft = scrollLeft - walk;
        });
    }

    // ========================================
    // 13. FOOTER LINKS
    // ========================================

    const footerLinks = document.querySelectorAll('.footer-column a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const linkText = this.textContent;
            console.log('Footer link clicked:', linkText);
            alert(`${linkText} page would open here`);
        });
    });

    // ========================================
    // 14. SMOOTH SCROLL TO TOP
    // ========================================

    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add shadow to header when scrolled
        const header = document.querySelector('header');
        if (scrollTop > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // ========================================
    // 15. RESPONSIVE MENU FOR MOBILE
    // ========================================

    function handleResponsive() {
        if (window.innerWidth < 768) {
            console.log('Mobile view activated');
            // Add mobile-specific functionality here
        }
    }

    window.addEventListener('resize', handleResponsive);
    handleResponsive(); // Initial check

    // ========================================
    // 16. PREVENT FORM SUBMISSION ON ENTER
    // ========================================

    const searchInputs = document.querySelectorAll('.search-item input');
    searchInputs.forEach(input => {
        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchBtn.click();
            }
        });
    });

    // ========================================
    // 17. LOADING ANIMATION FOR CARDS
    // ========================================

    homeCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // ========================================
    // 18. LAZY LOADING IMAGES
    // ========================================

    const images = document.querySelectorAll('.card-image img');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // ========================================
    // CONSOLE MESSAGE
    // ========================================

    console.log('✅ Home page JavaScript loaded successfully!');
    console.log('📍 All features are now functional');
});