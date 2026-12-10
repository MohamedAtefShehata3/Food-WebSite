/**
 * ========================================================================
 * GOURMET HAVEN - LUXURY RESTAURANT WEBSITE INTERACTION ENGINE
 * ========================================================================
 * Tech: Modern ES6 Vanilla JavaScript
 * Features: Dynamic Cart, Category Filtering, Testimonial Carousel,
 *           Masonry Lightbox, Scrollspy Active Links, Form Confirmation
 * ========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. STATE VARIABLES
    // ==========================================
    let cart = [];
    const taxRate = 0.10; // 10% VAT/Service Tax
    let currentSlide = 0;
    let reviewsInterval = null;
    let currentLightboxIndex = 0;
    const galleryImages = [];

    // Select all gallery images details for lightbox navigation
    document.querySelectorAll('.gallery-item img').forEach((img, idx) => {
        galleryImages.push({
            src: img.getAttribute('src'),
            caption: img.parentElement.querySelector('.gallery-caption').textContent || 'Gourmet Haven Delight'
        });
    });

    // ==========================================
    // 2. DOM ELEMENTS SELECTORS
    // ==========================================
    
    // Header & Navigation
    const header = document.getElementById('main-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navbar = document.getElementById('main-navbar');
    const navLinks = document.querySelectorAll('.navbar-link');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    // Cart Drawer Elements
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartDrawer = document.getElementById('shopping-cart-drawer');
    const cartDrawerCloseBtn = document.getElementById('cart-drawer-close-btn');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartBadgeCount = document.getElementById('cart-badge-count');
    const cartSubtotalPrice = document.getElementById('cart-subtotal-price');
    const cartTaxPrice = document.getElementById('cart-tax-price');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutActionBtn = document.getElementById('cart-checkout-action-btn');

    // Category Menu Filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    // Testimonials Carousel
    const reviewsSliderTrack = document.getElementById('reviews-slider-track');
    const reviewSlides = document.querySelectorAll('.review-slide');
    const sliderPrevBtn = document.getElementById('slider-prev-btn');
    const sliderNextBtn = document.getElementById('slider-next-btn');
    const carouselDotsContainer = document.getElementById('carousel-dots-container');

    // Gallery Lightbox
    const galleryLightboxPanel = document.getElementById('gallery-lightbox-panel');
    const lightboxMainImg = document.getElementById('lightbox-main-img');
    const lightboxMainCaption = document.getElementById('lightbox-main-caption');
    const lightboxCloseTrigger = document.getElementById('lightbox-close-trigger');
    const lightboxPrevTrigger = document.getElementById('lightbox-prev-trigger');
    const lightboxNextTrigger = document.getElementById('lightbox-next-trigger');

    // Booking Reservation & Success Modal
    const bookingForm = document.getElementById('booking-reservation-form');
    const successModal = document.getElementById('system-success-modal');
    const successModalHeading = document.getElementById('success-modal-heading');
    const successModalDesc = document.getElementById('success-modal-desc');
    const successModalCloseBtn = document.getElementById('success-modal-close-btn');
    const mainOverlay = document.getElementById('main-overlay');


    // ==========================================
    // 3. STICKY HEADER & ACTIVE SCROLLSPY & TO-TOP
    // ==========================================
    
    // Sticky Header Scroll Listener
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back-to-Top Button Toggle
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }

        highlightActiveNavLink();
    });

    // Back to Top Click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Scrollspy to highlight navbar link of current viewport section
    function highlightActiveNavLink() {
        let currentSectionId = '';
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 120; // Offset for sticky navbar height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }


    // ==========================================
    // 4. MOBILE NAVBAR HAMBURGER TOGGLE
    // ==========================================
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navbar.classList.toggle('open');
        const isOpened = navbar.classList.contains('open');
        mobileMenuBtn.innerHTML = isOpened ? '<i class="fa-solid fa-times"></i>' : '<i class="fa-solid fa-bars"></i>';
        
        if (isOpened) {
            openOverlay();
        } else {
            closeOverlay();
        }
    });

    // Close mobile navbar when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
            mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            closeOverlay();
        });
    });

    // ==========================================
    // 5. BACKDROP OVERLAY INTERACTIONS
    // ==========================================
    function openOverlay() {
        mainOverlay.classList.add('active');
    }

    function closeOverlay() {
        mainOverlay.classList.remove('active');
        navbar.classList.remove('open');
        cartDrawer.classList.remove('open');
        successModal.classList.remove('active');
        galleryLightboxPanel.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

    mainOverlay.addEventListener('click', closeOverlay);


    // ==========================================
    // 6. DYNAMIC CART DRAWER SYSTEM
    // ==========================================

    // Initialize cart from localStorage if present
    if (localStorage.getItem('gourmet_haven_cart')) {
        try {
            cart = JSON.parse(localStorage.getItem('gourmet_haven_cart'));
            updateCartUI();
        } catch(e) {
            cart = [];
        }
    }

    // Toggle Drawer Open
    cartToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        cartDrawer.classList.toggle('open');
        if (cartDrawer.classList.contains('open')) {
            openOverlay();
        } else {
            closeOverlay();
        }
    });

    // Close Drawer
    cartDrawerCloseBtn.addEventListener('click', closeOverlay);

    // Event Delegation: Add to Cart from Menu Cards
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            const img = btn.getAttribute('data-img');

            addItemToCart(id, name, price, img);
        });
    });

    // Add Item logic
    function addItemToCart(id, name, price, img) {
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ id, name, price, img, qty: 1 });
        }

        // Pulse cart badge zoom
        cartBadgeCount.classList.add('bump');
        setTimeout(() => {
            cartBadgeCount.classList.remove('bump');
        }, 300);

        updateCartUI();
        
        // Auto slide open the cart drawer to give direct feedback to user
        setTimeout(() => {
            cartDrawer.classList.add('open');
            openOverlay();
        }, 150);
    }

    // Render Cart Listing
    function updateCartUI() {
        // Sync to LocalStorage
        localStorage.setItem('gourmet_haven_cart', JSON.stringify(cart));

        // Total Count
        const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadgeCount.textContent = totalItemsCount;

        // Clear view
        cartItemsList.innerHTML = '';

        if (cart.length === 0) {
            cartItemsList.innerHTML = `
                <div class="cart-empty-message">
                    <i class="fa-solid fa-shopping-basket"></i>
                    <p>Your culinary cart is empty.<br>Start adding rich delicacies!</p>
                </div>
            `;
            cartSubtotalPrice.textContent = '$0.00';
            cartTaxPrice.textContent = '$0.00';
            cartTotalPrice.textContent = '$0.00';
            checkoutActionBtn.disabled = true;
            checkoutActionBtn.style.opacity = '0.5';
            checkoutActionBtn.style.cursor = 'not-allowed';
            return;
        }

        checkoutActionBtn.disabled = false;
        checkoutActionBtn.style.opacity = '1';
        checkoutActionBtn.style.cursor = 'pointer';

        let subtotal = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;

            const cartItemDiv = document.createElement('div');
            cartItemDiv.classList.add('cart-item');
            cartItemDiv.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="cart-qty-btn decrease-qty" data-id="${item.id}">-</button>
                    <span class="cart-qty-value">${item.qty}</span>
                    <button class="cart-qty-btn increase-qty" data-id="${item.id}">+</button>
                    <button class="cart-remove-btn" data-id="${item.id}" aria-label="Remove item">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            cartItemsList.appendChild(cartItemDiv);
        });

        const tax = subtotal * taxRate;
        const grandTotal = subtotal + tax;

        cartSubtotalPrice.textContent = `$${subtotal.toFixed(2)}`;
        cartTaxPrice.textContent = `$${tax.toFixed(2)}`;
        cartTotalPrice.textContent = `$${grandTotal.toFixed(2)}`;

        // Attach listeners inside drawer Controls
        attachCartItemsListeners();
    }

    function attachCartItemsListeners() {
        // Increase Qty
        cartItemsList.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const item = cart.find(i => i.id === id);
                if (item) {
                    item.qty += 1;
                    updateCartUI();
                }
            });
        });

        // Decrease Qty
        cartItemsList.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const item = cart.find(i => i.id === id);
                if (item) {
                    item.qty -= 1;
                    if (item.qty <= 0) {
                        cart = cart.filter(i => i.id !== id);
                    }
                    updateCartUI();
                }
            });
        });

        // Remove Item completely
        cartItemsList.querySelectorAll('.cart-remove-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                cart = cart.filter(i => i.id !== id);
                updateCartUI();
            });
        });
    }

    // Checkout Form Order Placed Action
    checkoutActionBtn.addEventListener('click', () => {
        const totalPaid = cartTotalPrice.textContent;
        cart = [];
        updateCartUI();
        closeOverlay();

        // Launch Elegant Success Modal
        setTimeout(() => {
            successModalHeading.textContent = "Order Placed Successfully!";
            successModalDesc.innerHTML = `
                Your exquisite order totalling <strong>${totalPaid}</strong> has been secured. 
                Our executive chefs have started preparation, and a courier will deliver your meal hot within 40 minutes!
            `;
            successModal.classList.add('active');
            openOverlay();
        }, 300);
    });


    // ==========================================
    // 7. MENU CATEGORY FILTER SYSTEM
    // ==========================================
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active styling tabs
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hide');
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                    item.classList.add('hide');
                }
            });
        });
    });


    // ==========================================
    // 8. TESTIMONIALS CAROUSEL SLIDER
    // ==========================================
    function initReviewsSlider() {
        const slideWidth = 100; // percent
        const totalSlides = reviewSlides.length;

        // Create Indicators dynamically (already in html, but let's sync them)
        const dots = document.querySelectorAll('.carousel-dot');

        function showSlide(index) {
            if (index >= totalSlides) {
                currentSlide = 0;
            } else if (index < 0) {
                currentSlide = totalSlides - 1;
            } else {
                currentSlide = index;
            }

            reviewsSliderTrack.style.transform = `translateX(-${currentSlide * slideWidth}%)`;

            // Sync dots
            dots.forEach(dot => dot.classList.remove('active'));
            const currentDot = carouselDotsContainer.querySelector(`.carousel-dot[data-index="${currentSlide}"]`);
            if (currentDot) {
                currentDot.classList.add('active');
            }
        }

        // Next Slide Trigger
        function nextSlide() {
            showSlide(currentSlide + 1);
        }

        // Previous Slide Trigger
        function prevSlide() {
            showSlide(currentSlide - 1);
        }

        // Wire Event controls
        sliderNextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });

        sliderPrevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.getAttribute('data-index'));
                showSlide(idx);
                resetAutoplay();
            });
        });

        // Set Interval for automatic cycle
        function startAutoplay() {
            reviewsInterval = setInterval(nextSlide, 6000);
        }

        function resetAutoplay() {
            clearInterval(reviewsInterval);
            startAutoplay();
        }

        startAutoplay();
    }

    if (reviewSlides.length > 0) {
        initReviewsSlider();
    }


    // ==========================================
    // 9. FULLSCREEN MASONRY GALLERY LIGHTBOX
    // ==========================================
    
    // Open Lightbox
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.getAttribute('data-index'));
            openLightbox(index);
        });
    });

    function openLightbox(index) {
        currentLightboxIndex = index;
        const currentImgInfo = galleryImages[index];

        lightboxMainImg.setAttribute('src', currentImgInfo.src);
        lightboxMainCaption.textContent = currentImgInfo.caption;

        galleryLightboxPanel.classList.add('active');
        openOverlay();
    }

    // Lightbox Controls
    lightboxCloseTrigger.addEventListener('click', closeOverlay);

    lightboxPrevTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(-1);
    });

    lightboxNextTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(1);
    });

    function navigateLightbox(direction) {
        let newIndex = currentLightboxIndex + direction;
        
        if (newIndex >= galleryImages.length) {
            newIndex = 0;
        } else if (newIndex < 0) {
            newIndex = galleryImages.length - 1;
        }

        currentLightboxIndex = newIndex;
        const currentImgInfo = galleryImages[newIndex];

        // Fade effect smooth transition
        lightboxMainImg.style.opacity = '0';
        setTimeout(() => {
            lightboxMainImg.setAttribute('src', currentImgInfo.src);
            lightboxMainCaption.textContent = currentImgInfo.caption;
            lightboxMainImg.style.opacity = '1';
        }, 150);
    }

    // Keyboard support for Lightbox
    document.addEventListener('keydown', (e) => {
        if (galleryLightboxPanel.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeOverlay();
            } else if (e.key === 'ArrowRight') {
                navigateLightbox(1);
            } else if (e.key === 'ArrowLeft') {
                navigateLightbox(-1);
            }
        }
    });


    // ==========================================
    // 10. RESERVATION FORM & SUCCESS POPUP
    // ==========================================
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Fetch user data
        const guestName = document.getElementById('booking-name').value;
        const phone = document.getElementById('booking-phone').value;
        const date = document.getElementById('booking-date').value;
        const time = document.getElementById('booking-time').value;
        const guests = document.getElementById('booking-guests').value;
        const type = document.getElementById('booking-type').value;

        // Customise dates formatting
        const formattedDate = new Date(date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Trigger Success Modal Details
        successModalHeading.textContent = "Reservation Confirmed!";
        successModalDesc.innerHTML = `
            Dear <strong>${guestName}</strong>, your premium <strong>${type}</strong> table booking for 
            <strong>${guests} ${parseInt(guests) === 1 ? 'person' : 'people'}</strong> on 
            <strong>${formattedDate}</strong> at <strong>${time}</strong> has been saved. 
            A reservations supervisor has sent a confirmation text to <strong>${phone}</strong>. 
            We look forward to welcoming you!
        `;

        // Clear Form inputs
        bookingForm.reset();

        // Launch Modal
        successModal.classList.add('active');
        openOverlay();
    });

    // Close Success Modal Button Click
    successModalCloseBtn.addEventListener('click', closeOverlay);

});