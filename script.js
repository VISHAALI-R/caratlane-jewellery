/* ===================================================================
   LuxeGlow — Fine Jewellery
   Interactive JavaScript
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ======================== DATA ========================
    const products = [
        { id: 1, name: 'Mickey Mouse Gold Textured Nazaria', price: 21420, originalPrice: 25800, category: 'bracelets', badge: '', img: 'ring' },
        { id: 2, name: 'Little Mermaid Personalised Pearl Pendant', price: 8444, originalPrice: 10500, category: 'pendants', badge: '', img: 'necklace' },
        { id: 3, name: 'Mickey Mouse Cute Personalised Necklace', price: 27839, originalPrice: 32000, category: 'necklaces', badge: 'engravable', img: 'earring' },
        { id: 4, name: 'Mickey Mouse Golden Face Pendant', price: 6288, originalPrice: null, category: 'pendants', badge: '', img: 'ring' },
        { id: 5, name: 'Minnie Mouse Bow Earrings', price: 13141, originalPrice: 15500, category: 'earrings', badge: '', img: 'earring' },
        { id: 6, name: 'Éternelle Rose Gold Diamond Ring', price: 35720, originalPrice: 38865, category: 'rings', badge: 'new', img: 'ring' },
        { id: 7, name: 'Celestial Sparkle Drop Earrings', price: 7359, originalPrice: null, category: 'earrings', badge: '', img: 'earring' },
        { id: 8, name: 'Royal Heritage Kundan Necklace Set', price: 19270, originalPrice: null, category: 'necklaces', badge: '', img: 'necklace' },
        { id: 9, name: 'Timeless Elegance Solitaire Ring', price: 39828, originalPrice: 44121, category: 'rings', badge: 'bestseller', img: 'ring' },
        { id: 10, name: 'Subtle Glow Diamond Bangle', price: 25050, originalPrice: null, category: 'bracelets', badge: '', img: 'ring' },
        { id: 11, name: 'Polki Diamond Jhumka Earrings', price: 18750, originalPrice: 22000, category: 'earrings', badge: 'new', img: 'earring' },
        { id: 12, name: 'Eternal Love Mangalsutra Pendant', price: 14200, originalPrice: null, category: 'pendants', badge: '', img: 'necklace' },
        { id: 13, name: 'Champagne Dreams Tennis Bracelet', price: 42500, originalPrice: 48000, category: 'bracelets', badge: 'limited', img: 'ring' },
        { id: 14, name: 'Starlight Cluster Diamond Ring', price: 22890, originalPrice: 26500, category: 'rings', badge: '', img: 'ring' },
        { id: 15, name: 'Aurora Borealis Layered Necklace', price: 31200, originalPrice: null, category: 'necklaces', badge: 'new', img: 'necklace' },
        { id: 16, name: 'Delicate Vine Gold Chain Bracelet', price: 9800, originalPrice: 12000, category: 'bracelets', badge: '', img: 'ring' },
        { id: 17, name: 'Classic Pearl Drop Stud Earrings', price: 11400, originalPrice: null, category: 'earrings', badge: '', img: 'earring' },
        { id: 18, name: 'Regal Emerald Cut Solitaire Ring', price: 55200, originalPrice: 62000, category: 'rings', badge: 'exclusive', img: 'ring' },
        { id: 19, name: 'Moonstone Magic Pendant Necklace', price: 16800, originalPrice: null, category: 'pendants', badge: '', img: 'necklace' },
        { id: 20, name: 'Golden Feather Wrap Ring', price: 8900, originalPrice: 10500, category: 'rings', badge: '', img: 'ring' },
    ];

    // Product color gradients as placeholder images
    const productGradients = [
        'linear-gradient(135deg, #F7E7CE 0%, #E8D1AF 50%, #D4A574 100%)',
        'linear-gradient(135deg, #FFF3E4 0%, #F7E7CE 50%, #E8C89E 100%)',
        'linear-gradient(135deg, #F5EDE3 0%, #E8DDD3 50%, #D4A574 100%)',
        'linear-gradient(135deg, #FFF8F0 0%, #F7E7CE 50%, #B76E79 100%)',
        'linear-gradient(135deg, #F7E7CE 0%, #D4A574 50%, #B76E79 100%)',
    ];

    const productIcons = {
        ring: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#B76E79" stroke-width="1" opacity="0.6"><circle cx="12" cy="14" r="8"/><path d="M9 6l3-4 3 4"/><path d="M8 14a4 4 0 0 1 8 0"/></svg>`,
        necklace: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#D4A574" stroke-width="1" opacity="0.6"><path d="M4 12a8 8 0 0 1 16 0"/><circle cx="12" cy="16" r="3"/><path d="M12 13V5"/></svg>`,
        earring: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#B76E79" stroke-width="1" opacity="0.6"><path d="M12 2C8 2 6 5 6 8c0 4 6 14 6 14s6-10 6-14c0-3-2-6-6-6z"/><circle cx="12" cy="8" r="2"/></svg>`,
    };

    // ======================== STATE ========================
    let wishlist = new Set();
    let cart = [];
    let currentSlide = 0;
    let sliderInterval;

    // ======================== ELEMENTS ========================
    const topHeader = document.getElementById('topHeader');
    const searchInput = document.getElementById('searchInput');
    const searchWrapper = document.getElementById('searchWrapper');
    const heroSlider = document.getElementById('heroSlider');
    const sliderDots = document.getElementById('sliderDots');
    const slideCurrentNum = document.getElementById('slideCurrentNum');
    const productGrid = document.getElementById('productGrid');
    const sortDropdown = document.getElementById('sortDropdown');
    const sortBtn = document.getElementById('sortBtn');
    const quickViewModal = document.getElementById('quickViewModal');
    const backToTop = document.getElementById('backToTop');
    const filterSidebar = document.getElementById('filterSidebar');
    const mobileFilterBtn = document.getElementById('mobileFilterBtn');
    const wishlistCount = document.getElementById('wishlistCount');
    const cartCount = document.getElementById('cartCount');

    // ======================== HEADER SCROLL ========================
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            topHeader.classList.add('scrolled');
        } else {
            topHeader.classList.remove('scrolled');
        }

        // Back to top
        if (scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        lastScrollY = scrollY;
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ======================== SEARCH ========================
    searchInput.addEventListener('focus', () => {
        searchWrapper.classList.add('active');
    });

    searchInput.addEventListener('blur', () => {
        setTimeout(() => searchWrapper.classList.remove('active'), 200);
    });

    // Trending tags click
    document.querySelectorAll('.trending-tags .tag').forEach(tag => {
        tag.addEventListener('click', () => {
            searchInput.value = tag.textContent;
            searchWrapper.classList.remove('active');
        });
    });

    // ======================== HERO SLIDER ========================
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        slideCurrentNum.textContent = currentSlide + 1;
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % totalSlides);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    }

    document.getElementById('sliderNext').addEventListener('click', () => {
        nextSlide();
        resetSliderInterval();
    });

    document.getElementById('sliderPrev').addEventListener('click', () => {
        prevSlide();
        resetSliderInterval();
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.dataset.slide));
            resetSliderInterval();
        });
    });

    function startSliderInterval() {
        sliderInterval = setInterval(nextSlide, 5000);
    }

    function resetSliderInterval() {
        clearInterval(sliderInterval);
        startSliderInterval();
    }

    startSliderInterval();

    // ======================== PRODUCT GRID ========================
    function formatPrice(price) {
        return '₹' + price.toLocaleString('en-IN');
    }

    function renderProducts(productList) {
        productGrid.innerHTML = '';
        productList.forEach((product, index) => {
            const gradient = productGradients[index % productGradients.length];
            const icon = productIcons[product.img] || productIcons.ring;
            const isWishlisted = wishlist.has(product.id);
            const hasRealImg = product.id === 1; // Only first has real image

            let badgeHtml = '';
            if (product.badge) {
                const badgeClass = product.badge === 'engravable' ? 'engravable' : '';
                badgeHtml = `<span class="product-card-badge ${badgeClass}">${product.badge}</span>`;
            }

            let originalPriceHtml = '';
            if (product.originalPrice) {
                originalPriceHtml = `<span class="original-price">${formatPrice(product.originalPrice)}</span>`;
            }

            const card = document.createElement('div');
            card.className = 'product-card';
            card.dataset.id = product.id;
            card.innerHTML = `
                <div class="product-img-wrap">
                    ${badgeHtml}
                    <div class="product-img" style="background: ${gradient}; display: flex; align-items: center; justify-content: center;">
                        ${hasRealImg ? '' : icon}
                    </div>
                    ${hasRealImg ? `<div class="product-img" style="background-image: url('images/product_ring.png'); background-size: cover; background-position: center; position: absolute; inset: 0;"></div>` : ''}
                    <button class="quick-view-btn" data-id="${product.id}">Quick View</button>
                    <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                </div>
                <div class="product-card-info">
                    <div class="product-card-price">
                        <span class="current-price">${formatPrice(product.price)}</span>
                        ${originalPriceHtml}
                    </div>
                    <p class="product-card-name">${product.name}</p>
                    <span class="product-delivery">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                        Check Delivery Date
                    </span>
                </div>
                <div class="product-card-nav">
                    <div class="product-nav-arrows">
                        <button>‹</button>
                        <button>›</button>
                    </div>
                    <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" style="position: static; width: 28px; height: 28px; box-shadow: none; background: transparent;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                </div>
            `;

            // Stagger animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 80);

            productGrid.appendChild(card);
        });

        // Attach event listeners
        attachProductListeners();
    }

    function attachProductListeners() {
        // Wishlist buttons
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                toggleWishlist(id);
            });
        });

        // Quick view buttons
        document.querySelectorAll('.quick-view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                openQuickView(id);
            });
        });
    }

    renderProducts(products);

    // ======================== WISHLIST ========================
    function toggleWishlist(id) {
        if (wishlist.has(id)) {
            wishlist.delete(id);
        } else {
            wishlist.add(id);
        }
        updateWishlistCount();
        updateWishlistButtons(id);
    }

    function updateWishlistCount() {
        wishlistCount.textContent = wishlist.size;
        wishlistCount.classList.add('bump');
        setTimeout(() => wishlistCount.classList.remove('bump'), 400);
    }

    function updateWishlistButtons(id) {
        document.querySelectorAll(`.wishlist-btn[data-id="${id}"]`).forEach(btn => {
            const svg = btn.querySelector('svg path');
            if (wishlist.has(id)) {
                btn.classList.add('active');
                svg.setAttribute('fill', 'currentColor');
            } else {
                btn.classList.remove('active');
                svg.setAttribute('fill', 'none');
            }
        });
    }

    // ======================== CART ========================
    function addToCart(id) {
        const product = products.find(p => p.id === id);
        if (product) {
            cart.push(product);
            cartCount.textContent = cart.length;
            cartCount.classList.add('bump');
            setTimeout(() => cartCount.classList.remove('bump'), 400);

            // Show mini notification
            showNotification(`${product.name} added to bag!`);
        }
    }

    function showNotification(message) {
        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 28px;
            background: #2D2019;
            color: #F7E7CE;
            padding: 14px 24px;
            border-radius: 12px;
            font-size: 13px;
            font-weight: 500;
            z-index: 3000;
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.3s ease;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
            max-width: 300px;
        `;
        document.body.appendChild(notif);
        notif.textContent = message;

        requestAnimationFrame(() => {
            notif.style.opacity = '1';
            notif.style.transform = 'translateY(0)';
        });

        setTimeout(() => {
            notif.style.opacity = '0';
            notif.style.transform = 'translateY(10px)';
            setTimeout(() => notif.remove(), 300);
        }, 2500);
    }

    // ======================== QUICK VIEW MODAL ========================
    function openQuickView(id) {
        const product = products.find(p => p.id === id);
        if (!product) return;

        const gradient = productGradients[id % productGradients.length];
        const icon = productIcons[product.img] || productIcons.ring;

        document.getElementById('modalProductName').textContent = product.name;
        document.getElementById('modalPrice').textContent = formatPrice(product.price);

        const mainImg = document.getElementById('modalMainImg');
        if (id === 1) {
            mainImg.style.backgroundImage = "url('images/product_ring.png')";
            mainImg.style.background = '';
            mainImg.style.backgroundImage = "url('images/product_ring.png')";
            mainImg.style.backgroundSize = 'cover';
            mainImg.style.backgroundPosition = 'center';
            mainImg.innerHTML = '';
        } else {
            mainImg.style.background = gradient;
            mainImg.style.backgroundImage = 'none';
            mainImg.innerHTML = icon.replace('width="50"', 'width="80"').replace('height="50"', 'height="80"');
        }

        if (product.originalPrice) {
            document.getElementById('modalOriginalPrice').textContent = formatPrice(product.originalPrice);
            const discount = Math.round((1 - product.price / product.originalPrice) * 100);
            document.getElementById('modalDiscount').textContent = `${discount}% OFF`;
            document.getElementById('modalOriginalPrice').style.display = '';
            document.getElementById('modalDiscount').style.display = '';
        } else {
            document.getElementById('modalOriginalPrice').style.display = 'none';
            document.getElementById('modalDiscount').style.display = 'none';
        }

        if (product.badge) {
            document.getElementById('modalTag').textContent = product.badge.toUpperCase();
            document.getElementById('modalTag').style.display = '';
        } else {
            document.getElementById('modalTag').style.display = 'none';
        }

        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Add to cart from modal
        document.getElementById('modalAddToCart').onclick = () => {
            addToCart(id);
            closeQuickView();
        };

        document.getElementById('modalAddToWishlist').onclick = () => {
            toggleWishlist(id);
        };
    }

    function closeQuickView() {
        quickViewModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.getElementById('modalClose').addEventListener('click', closeQuickView);
    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) closeQuickView();
    });

    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeQuickView();
            sortDropdown.classList.remove('active');
        }
    });

    // ======================== SORT DROPDOWN ========================
    sortBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sortDropdown.classList.toggle('active');
    });

    document.querySelectorAll('.sort-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.sort-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            sortBtn.querySelector('strong').textContent = option.textContent;
            sortDropdown.classList.remove('active');

            // Sort products
            let sorted = [...products];
            switch (option.textContent) {
                case 'Price: Low to High':
                    sorted.sort((a, b) => a.price - b.price);
                    break;
                case 'Price: High to Low':
                    sorted.sort((a, b) => b.price - a.price);
                    break;
                case 'New Arrivals':
                    sorted.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
                    break;
                default:
                    break;
            }
            renderProducts(sorted);
        });
    });

    document.addEventListener('click', () => {
        sortDropdown.classList.remove('active');
    });

    // ======================== FILTER SIDEBAR ========================
    // Toggle filter groups
    document.querySelectorAll('.filter-group-title').forEach(title => {
        title.addEventListener('click', () => {
            title.closest('.filter-group').classList.toggle('open');
        });
    });

    // Mobile filter toggle
    if (mobileFilterBtn) {
        mobileFilterBtn.addEventListener('click', () => {
            filterSidebar.classList.toggle('active');
        });
    }

    // Clear all filters
    document.getElementById('clearAllFilters').addEventListener('click', () => {
        document.querySelectorAll('.filter-option input').forEach(input => {
            input.checked = false;
        });
        document.getElementById('activeFilters').innerHTML = '';
        document.getElementById('filterCount').textContent = '0';
        showNotification('All filters cleared');
    });

    // Remove individual filter tags
    document.querySelectorAll('.remove-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.active-filter-tag').remove();
            const count = document.querySelectorAll('.active-filter-tag').length;
            document.getElementById('filterCount').textContent = count;
        });
    });

    // Filter checkboxes
    document.querySelectorAll('.filter-option input').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const activeFilters = document.getElementById('activeFilters');
            const label = checkbox.closest('label').textContent.trim().split('(')[0].trim();

            if (checkbox.checked) {
                const tag = document.createElement('span');
                tag.className = 'active-filter-tag';
                tag.dataset.value = checkbox.value;
                tag.innerHTML = `${label} <button class="remove-filter" data-value="${checkbox.value}">×</button>`;
                tag.querySelector('.remove-filter').addEventListener('click', () => {
                    checkbox.checked = false;
                    tag.remove();
                    updateFilterCount();
                });
                activeFilters.appendChild(tag);
            } else {
                const tag = activeFilters.querySelector(`[data-value="${checkbox.value}"]`);
                if (tag) tag.remove();
            }
            updateFilterCount();
        });
    });

    function updateFilterCount() {
        const count = document.querySelectorAll('.active-filter-tag').length;
        document.getElementById('filterCount').textContent = count;
    }

    // ======================== LOAD MORE ========================
    document.getElementById('loadMoreBtn').addEventListener('click', () => {
        // Generate more products
        const moreProducts = products.map(p => ({
            ...p,
            id: p.id + 100,
            price: Math.round(p.price * (0.8 + Math.random() * 0.4)),
            name: p.name + ' (New)',
        }));

        moreProducts.forEach((product, index) => {
            const gradient = productGradients[index % productGradients.length];
            const icon = productIcons[product.img] || productIcons.ring;

            const card = document.createElement('div');
            card.className = 'product-card';
            card.dataset.id = product.id;
            card.innerHTML = `
                <div class="product-img-wrap">
                    <div class="product-img" style="background: ${gradient}; display: flex; align-items: center; justify-content: center;">
                        ${icon}
                    </div>
                    <button class="quick-view-btn" data-id="${product.id}">Quick View</button>
                    <button class="wishlist-btn" data-id="${product.id}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                </div>
                <div class="product-card-info">
                    <div class="product-card-price">
                        <span class="current-price">${formatPrice(product.price)}</span>
                    </div>
                    <p class="product-card-name">${product.name}</p>
                    <span class="product-delivery">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                        Check Delivery Date
                    </span>
                </div>
                <div class="product-card-nav">
                    <div class="product-nav-arrows">
                        <button>‹</button>
                        <button>›</button>
                    </div>
                    <button class="wishlist-btn" data-id="${product.id}" style="position: static; width: 28px; height: 28px; box-shadow: none; background: transparent;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                </div>
            `;

            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            productGrid.appendChild(card);

            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 80);
        });

        attachProductListeners();
        showNotification('20 more products loaded!');

        // Update count
        const totalCards = productGrid.children.length;
        document.querySelector('.results-count').innerHTML = `Showing <strong>1-${totalCards}</strong> of <strong>342</strong> results`;
    });

    // ======================== NEWSLETTER ========================
    document.getElementById('newsletterBtn').addEventListener('click', () => {
        const email = document.getElementById('newsletterInput').value;
        if (email && email.includes('@')) {
            showNotification('Thank you for subscribing! ✨');
            document.getElementById('newsletterInput').value = '';
        } else {
            showNotification('Please enter a valid email address');
        }
    });

    // ======================== CATEGORY CARDS ANIMATION ========================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Animate category cards
    document.querySelectorAll('.category-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`;
        observer.observe(card);
    });

    // Animate trending cards
    document.querySelectorAll('.trending-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Animate collection banners
    document.querySelectorAll('.collection-banner').forEach((banner, index) => {
        banner.style.opacity = '0';
        banner.style.transform = 'translateY(20px)';
        banner.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
        observer.observe(banner);
    });

    // Animate trust items
    document.querySelectorAll('.trust-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // ======================== SMOOTH SCROLL FOR NAV LINKS ========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const headerOffset = 120;
                const elementPosition = target.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: elementPosition - headerOffset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ======================== CHAT FAB ========================
    document.getElementById('chatFab').addEventListener('click', () => {
        showNotification('Chat support coming soon! 💬');
    });

    // ======================== SERVICES BUTTON ========================
    document.getElementById('servicesBtn').addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Services: Try at Home, Custom Design, Jewellery Insurance');
    });

    // ======================== PARALLAX EFFECT ON HERO ========================
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroBgs = document.querySelectorAll('.hero-bg');
        heroBgs.forEach(bg => {
            bg.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
        });
    });

    // ======================== SHOW MORE BUTTONS ========================
    document.querySelectorAll('.show-more-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.textContent.includes('+')) {
                btn.textContent = 'Show Less';
                // In a real app, this would show hidden options
            } else {
                btn.textContent = '+ More';
            }
        });
    });

    console.log('%c✨ LuxeGlow Fine Jewellery — Loaded Successfully', 'color: #B76E79; font-size: 14px; font-weight: bold;');
});
