document.addEventListener('DOMContentLoaded', function() {
    localStorage.removeItem('cart');
   
   
// Get all required elements

    //wishlist and cart buttons
    const wishBtns = document.getElementsByClassName('wishlist-btn');
    const wishBtnNav = document.getElementById('wishlist');
    const cartBtns = document.getElementsByClassName('cart-btn');
    const cartBtnNav = document.getElementById('cart');
    const closeWish = document.getElementById('close-wishlist');
    const closeCart = document.getElementById('close-cart');
    const wishPage = document.getElementsByClassName('wishlist-page')[0];
    const cartPage = document.getElementsByClassName('cart-page')[0];
    const wishItems = document.getElementById('wishlist-item');
    const cartItems = document.getElementById('cart-item');



    // Filter slide
    const applyFilterBtn = document.getElementById("apply-filter");
    const resetFilterBtn = document.getElementById("reset-filter");

    const sizeMinInput = document.getElementById("size-min");
    const sizeMaxInput = document.getElementById("size-max");

    const filterOpenBtn = document.getElementById("filter-open");
    const filterCloseBtn = document.getElementById("filter-close");
    const overlay = document.getElementById('overlay');
    const filterSidebar = document.getElementById('filter-sidebar');


    // Search bar
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const products = Array.from(document.getElementsByClassName('product'));
    
    // Create shopData object with localStorage integration
    window.shopData = {
        wishlist: JSON.parse(localStorage.getItem('wishlist')) || [],
        cart: JSON.parse(localStorage.getItem('cart')) || [],
        
        // Save data to localStorage
        saveData: function() {
            localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
            localStorage.setItem('cart', JSON.stringify(this.cart));
        },

        // Add to wishlist with persistence
        addToWishlist: function(product) {
            if (!this.wishlist.some(item => item.id === product.id)) {
                this.wishlist.push(product);
                this.saveData();
                updateWishlistUI();
                return true;
            }
            return false;
        },
        
        // Add to cart with persistence
        addToCart: function(product) {
            const cartItem = this.cart.find(item => item.id === product.id);
            if (!cartItem) {
                product.quantity = 1;
                this.cart.push(product);
                this.saveData();
                updateCartUI();
                return true;
            }
            return false;
        },

        // Remove from wishlist
        removeFromWishlist: function(productId) {
            this.wishlist = this.wishlist.filter(item => item.id !== productId);
            this.saveData();
            updateWishlistUI();
        },

        // Remove from cart
        removeFromCart: function(productId) {
            this.cart = this.cart.filter(item => item.id !== productId);
            this.saveData();
            updateCartUI();
        },

        // Update cart item quantity
        updateCartQuantity: function(productId, quantity) {
            const item = this.cart.find(item => item.id === productId);
            if (item) {
                item.quantity = quantity;
                this.saveData();
                updateCartUI();
            }
        },
        
        openWishlist: function() {
            wishPage.classList.add('open');
            cartPage.classList.remove('open');
            showOverlay();
        },
        
        openCart: function() {
            cartPage.classList.add('open');
            wishPage.classList.remove('open');
            showOverlay();
        }
    };

    // Use the shopData object
    let wishlist = window.shopData.wishlist;
    let cart = window.shopData.cart;
    
    // Open the wishlist page
    function openWishlist() {
        wishPage.classList.add('open');
        cartPage.classList.remove('open');
        filterSidebar.classList.remove('open');
        showOverlay();
    }
    
    // Open the cart page
    function openCart() {
        cartPage.classList.add('open');
        wishPage.classList.remove('open');
        filterSidebar.classList.remove('open');
        showOverlay();
    }
    
    // Close wishlist and cart panels
    function closePanels() {
        wishPage.classList.remove('open');
        cartPage.classList.remove('open');
        filterSidebar.classList.remove('open');
        hideOverlay();
    }
    
    // open overlay
    function showOverlay() {
        overlay.classList.add('active');
    }
    function hideOverlay() {
        overlay.classList.remove('active');
    }

    // Open filter sidebar
    if (filterOpenBtn) filterOpenBtn.addEventListener('click', function() {
        filterSidebar.classList.add('open');
        wishPage.classList.remove('open');
        cartPage.classList.remove('open');
        showOverlay();
    });
    if (filterCloseBtn) filterCloseBtn.addEventListener('click', function() {
        filterSidebar.classList.remove('open');
        hideOverlay();
    });

    // Open wishlist
    if (wishBtnNav) wishBtnNav.addEventListener('click', openWishlist);
    if (closeWish) closeWish.addEventListener('click', function() {
        wishPage.classList.remove('open');
        hideOverlay();
    });
    
    // Open cart
    if (cartBtnNav) cartBtnNav.addEventListener('click', openCart);
    if (closeCart) closeCart.addEventListener('click', function() {
        cartPage.classList.remove('open');
        hideOverlay();
    });

    // Ensure overlay click closes all panels and itself
    if (overlay) {
        overlay.addEventListener('click', function() {
            wishPage.classList.remove('open');
            cartPage.classList.remove('open');
            filterSidebar.classList.remove('open');
            hideOverlay();
        });
    }

    
    // Add event listeners for all wish buttons
    Array.from(wishBtns).forEach(button => {
        button.addEventListener('click', function() {
            const product = this.closest('.product');
            const productId = product.dataset.id;

            // Check if product is already in wishlist
            if (!window.shopData.wishlist.some(item => item.id === productId)) {
                const item = {
                    id: product.dataset.id,
                    name: product.dataset.name,
                    price: product.dataset.price,
                    img: product.dataset.img
                };
                window.shopData.addToWishlist(item);
                wishlist = window.shopData.wishlist;

                // Update button after adding to wishlist
                this.innerHTML = '&#10004;';
                this.classList.add('added');

                // Show popup
                showPopup('Added to wishlist!');
            } else {
                // If already in wishlist, open the wishlist panel
                openWishlist();
            }
        });
    });

    // Add event listeners for all cart buttons
    Array.from(cartBtns).forEach(button => {
        button.addEventListener('click', function() {
            const product = this.closest('.product');
            const productId = product.dataset.id;

            // Check if product is already in cart
            const cartItem = window.shopData.cart.find(item => item.id === productId);
            if (!cartItem) {
                const item = {
                    id: productId,
                    name: product.dataset.name,
                    price: product.dataset.price,
                    img: product.dataset.img,
                    quantity: 1
                };
                window.shopData.addToCart(item);
                cart = window.shopData.cart;

                // Update button state
                this.textContent = 'Added to cart';
                this.style.fontSize = '15px';
                this.classList.add('added');

                // Show popup
                showPopup('Added to cart!');
            } else {
                // Open cart panel
                openCart();
            }
        });
    });
    
    // Update wishlist UI
    function updateWishlistUI() {
        if (!wishItems) return;
        
        if (wishlist.length === 0) {
            wishItems.innerHTML = '<div class="empty-msg">Your wishlist is empty</div>';
            return;
        }
        
        wishItems.innerHTML = '';
        wishlist.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('item');
            itemElement.innerHTML = `
                <img src="${item.img}" alt="${item.name}" height="80">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>${item.price}</p>
                </div>
                <button class="item-remove" data-id="${item.id}">&times;</button>
            `;
            wishItems.appendChild(itemElement);
            // Add 'remove' eventlistener
            itemElement.querySelector('.item-remove').addEventListener('click', function() {
                const itemId = this.dataset.id;
                // Reset button on product card BEFORE removing (so UI is not re-rendered before this runs)
                const productButton = document.querySelector(`.product[data-id="${itemId}"] .wishlist-btn`);
                if (productButton) {
                    productButton.innerHTML = '&#9825;';
                    productButton.classList.remove('added');
                }
                // Remove from wishlist and update array
                window.shopData.removeFromWishlist(itemId);
                wishlist = window.shopData.wishlist;
            });
        });
        // Update wishlist buttons state
        updateWishlistButtonsState();
    }
    
// Update cart UI
    function updateCartUI() {
        if (!cartItems) return;

        if (cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-msg">Your cart is empty</div>';
            // Remove any existing total bar
            const oldTotal = document.querySelector('.cart-total-fixed');
            if (oldTotal) oldTotal.remove();
            updateCartCount();
            return;
        }

        cartItems.innerHTML = '';
        cart.forEach(item => {
            // Calculate total price for this item
            let priceNum = 0;
            if (item.price) {
                // Remove commas, then match all numbers with optional decimals
                const matches = item.price.replace(/,/g, '').match(/\d+(\.\d+)?/g);
                if (matches && matches.length > 0) {
                    // Use the largest number found (to avoid picking "1" from "Rs. 1,000.00")
                    priceNum = Math.max(...matches.map(Number));
                }
            }
            const totalPrice = (priceNum * item.quantity).toFixed(2);

            const itemElement = document.createElement('div');
            itemElement.classList.add('item');
            itemElement.innerHTML = `
                <img src="${item.img}" alt="${item.name}" height="80">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>Price: ${item.price}</p>
                    <div>
                        <button class="qty-decrease" data-id="${item.id}" style="width:28px;">-</button>
                        <span class="qty-count" style="margin:0 8px;">${item.quantity}</span>
                        <button class="qty-increase" data-id="${item.id}" style="width:28px;">+</button>
                    </div>
                    <p>Total: Rs. ${totalPrice}</p>
                </div>
                <button class="item-remove" data-id="${item.id}">&times;</button>
            `;
            cartItems.appendChild(itemElement);

            // Quantity increase/decrease handlers
            itemElement.querySelector('.qty-increase').addEventListener('click', function() {
                window.shopData.updateCartQuantity(item.id, item.quantity + 1);
            });
            itemElement.querySelector('.qty-decrease').addEventListener('click', function() {
                if (item.quantity > 1) {
                    window.shopData.updateCartQuantity(item.id, item.quantity - 1);
                }
            });

            // Remove event listener
            itemElement.querySelector('.item-remove').addEventListener('click', function() {
                const itemId = this.dataset.id;
                // Reset button on product card BEFORE removing (so UI is not re-rendered before this runs)
                const productButton = document.querySelector(`.product[data-id="${itemId}"] .cart-btn`);
                if (productButton) {
                    productButton.innerHTML = '<img src="../icons/1.png" alt="Cart" style="height: 60px; width: 60px; object-fit: contain; vertical-align: middle;" />';
                    productButton.classList.remove('Added');
                }
                // Remove from cart and update array
                window.shopData.removeFromCart(itemId);
                cart = window.shopData.cart;
            });
        });
        // After rendering, reset all cart buttons for removed items
        document.querySelectorAll('.cart-btn').forEach(btn => {
            const productId = btn.closest('.product')?.dataset.id;
            if (productId && !cart.some(item => item.id === productId)) {
                btn.innerHTML = '<img src="../icons/1.png" alt="Cart" style="height: 60px; width: 60px; object-fit: contain; vertical-align: middle;" />';
                btn.classList.remove('Added');
                btn.classList.remove('added');
            }
        });

        // Remove any existing total bar before adding a new one
        const oldTotal = document.querySelector('.cart-total-fixed');
        if (oldTotal) oldTotal.remove();

        // show cart total at the bottom (fixed)
        const total = cart.reduce((sum, item) => {
            let priceNum = 0;
            if (item.price) {
                const matches = item.price.replace(/,/g, '').match(/\d+(\.\d+)?/g);
                if (matches && matches.length > 0) {
                    priceNum = Math.max(...matches.map(Number));
                }
            }
            return sum + priceNum * item.quantity;
        }, 0);
        const totalDiv = document.createElement('div');
        totalDiv.className = 'cart-total-fixed';
        totalDiv.textContent = `Cart Total: Rs. ${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        cartPage.appendChild(totalDiv);

        updateCartCount();
    }

    function updateCartCount() {
        const cartBtnNav = document.getElementById('cart');
        if (!cartBtnNav) return;
        // Remove existing badge if any
        let badge = cartBtnNav.querySelector('.cart-count-badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cart-count-badge';
            cartBtnNav.appendChild(badge);
        }
        // Calculate total quantity
        const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalQty > 0 ? totalQty : '';
        badge.style.display = totalQty > 0 ? 'inline-block' : 'none';
    }

    // Update wishlist buttons state
    function updateWishlistButtonsState() {
        Array.from(document.getElementsByClassName('wishlist-btn')).forEach(btn => {
            const productId = btn.closest('.product')?.dataset.id;
            if (productId && wishlist.some(item => item.id === productId)) {
                btn.innerHTML = '&#10004;';
                btn.classList.add('added');
            }
        });
    }

    // Update cart buttons state
    function updateCartButtonsState() {
        Array.from(document.getElementsByClassName('cart-btn')).forEach(btn => {
            const productId = btn.closest('.product')?.dataset.id;
            if (productId && cart.some(item => item.id === productId)) {
                btn.innerHTML = '&#10004;';
                btn.classList.add('added');
            }
        });
    }

    // Search function
    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim().toLowerCase();
            products.forEach(product => {
                const name = (product.dataset.name || '').toLowerCase();
                if (name.includes(query)) {
                    product.style.display = '';
                } else {
                    product.style.display = 'none';
                }
            });
        });



        searchInput.addEventListener('input', function() {
            if (searchInput.value.trim() === '') {
                products.forEach(product => product.style.display = '');
            }
        });
    }

    // Filter functionality
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const minSize = parseInt(sizeMinInput.value, 10) || 0;
            const maxSize = parseInt(sizeMaxInput.value, 10) || 1000;

            // filter selected price sort
            const priceSort = document.querySelector('input[name="price"]:checked');
            const priceSortValue = priceSort ? priceSort.value : null;

            // filter selected colors
            const checkedColors = Array.from(document.querySelectorAll('input[name="color"]:checked')).map(cb => cb.value.toLowerCase());

            // Filter products
            products.forEach(product => {
                // Size filter
                const sizes = (product.dataset.size || '').split(',').map(s => parseInt(s.trim(), 10));
                const hasSize = sizes.some(size => size >= minSize && size <= maxSize);

                // Color filter
                const colors = (product.dataset.color || '').split(',').map(c => c.trim().toLowerCase());
                const hasColor = checkedColors.length === 0 || checkedColors.some(color => colors.includes(color));

                let show = hasSize && hasColor;

                product.style.display = show ? '' : 'none';
            });

            // Price sort (fix: always use DOM order for visible products)
            if (priceSortValue) {
                const grid = document.getElementById('products');
                // Get visible products from DOM (not from original array)
                const visibleProducts = Array.from(grid.children).filter(p => p.style.display !== 'none');
                // Sort by price extracted from data-price
                visibleProducts.sort((a, b) => {
                    const priceA = parseFloat((a.dataset.price || '').replace(/[^0-9.]/g, '')) || 0;
                    const priceB = parseFloat((b.dataset.price || '').replace(/[^0-9.]/g, '')) || 0;
                    return priceSortValue === 'low to high' ? priceA - priceB : priceB - priceA;
                });
                // Re-append in sorted order
                visibleProducts.forEach(p => grid.appendChild(p));
            }

            // Close filter sidebar and overlay after applying filter
            filterSidebar.classList.remove('open');
            overlay.classList.remove('active');
        });
    }

    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Reset all filter inputs
            if (sizeMinInput) sizeMinInput.value = '';
            if (sizeMaxInput) sizeMaxInput.value = '';
            document.querySelectorAll('input[name="price"]').forEach(r => r.checked = false);
            document.querySelectorAll('input[name="color"]').forEach(c => c.checked = false);
            // Show all products
            products.forEach(product => product.style.display = '');
        });
    }

    // Initialize empty panels
    updateWishlistUI();
    updateCartUI();

// Scroll to Top Button functionality
const scrollToTopBtn = document.getElementById('scrollToTopBtn');
if (scrollToTopBtn) {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 200) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
});