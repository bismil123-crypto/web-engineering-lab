
        // --- DATA ---
        const products = [
            { id: 1, title: "AJ-1 Lows Travis Scott (Olive)", price: 15000, oldPrice: 18000, badge: "Save 17%", img: "https://shoesrepublic.pk/cdn/shop/files/CEF964C8-07C9-4E89-BCCB-CF41DD345279.jpg?v=1745264541&width=800", hoverImg: "https://shoesrepublic.pk/cdn/shop/files/53CFF0B5-7F4F-4EBA-A03E-50919949C6A1.jpg?v=1745264679&width=800", sizes: [40,41,42,43,44,45] },
            { id: 2, title: "AJ-1 Lows (Chinese New Year)", price: 15000, oldPrice: 18000, badge: "Save 17%", img: "https://shoesrepublic.pk/cdn/shop/files/77A1E311-8A9F-4AFA-8F1C-2A2AD9C74693.jpg?v=1745264546&width=800", hoverImg: "https://shoesrepublic.pk/cdn/shop/files/25D1EDBE-B9EA-435E-B371-3D354FDA36D0.jpg?v=1745264644&width=800", sizes: [40,41,42,43,44,45] },
            { id: 3, title: "AJ-1 Lows (Sport Blue GYM Red)", price: 15000, oldPrice: 18000, badge: "Save 17%", img: "https://shoesrepublic.pk/cdn/shop/files/E2943D68-F923-497D-8487-069AA0157104.jpg?v=1745264611&width=800", hoverImg: "https://shoesrepublic.pk/cdn/shop/files/6A6B0C66-8B0D-4DCC-B77C-1AE464EB8FA3.jpg?v=1745264611&width=800", sizes: [40,41,42,43,44,45] },
            { id: 4, title: "AJ-1 Lows Panda - Premium", price: 15000, oldPrice: 20000, badge: "Save 25%", img: "https://shoesrepublic.pk/cdn/shop/files/8DF7E6FE-5A2A-4103-AC16-4DB8840DC058.jpg?v=1745264479&width=800", hoverImg: "https://shoesrepublic.pk/cdn/shop/files/B2CF3981-4BEC-426D-A75C-4E69FEF6E738.jpg?v=1745264479&width=800", sizes: [40,41,42,43,44,45] },
            { id: 5, title: "Skechers Slip-Ins Memory Foam", price: 9800, oldPrice: null, badge: null, img: "https://shoesrepublic.pk/cdn/shop/files/9AAD661D-17AF-45A6-9F6D-0947FA7AA4F1.jpg?v=1742002686&width=800", hoverImg: "https://shoesrepublic.pk/cdn/shop/files/8506B2E5-0E84-4F3D-8A46-747DD20FC94B.jpg?v=1742002686&width=800", sizes: [40,41,42,43] },
    
        ];

        const categories = [
            { title: "7A PREMIUM", img: "https://shoesrepublic.pk/cdn/shop/files/IMG_0855.jpg?v=1734802919&width=800" },
            { title: "NEW ARRIVALS", img: "https://shoesrepublic.pk/cdn/shop/files/IMG_0856.jpg?v=1734802920&width=800" },
            { title: "RUNNERS", img: "https://shoesrepublic.pk/cdn/shop/files/IMG_0857.jpg?v=1734802919&width=800" },
            { title: "SNEAKERS", img: "https://shoesrepublic.pk/cdn/shop/files/IMG_0858.jpg?v=1734802920&width=800" }
        ];

        const featuredProduct = {
            id: 999,
            title: "Joyriide Runn Flykniit (Black Neon)",
            price: 5500,
            oldPrice: 7500,
            badge: "Save 27%",
            sizes: [40,41,42,43,44,45],
            images: [
                "https://shoesrepublic.pk/cdn/shop/files/Joyriide_Runn_Flykniit_Black_Neon_-_ShoesRepublic_-2870471.jpg?v=1724945255&width=1000",
                "https://shoesrepublic.pk/cdn/shop/files/Joyriide_Runn_Flykniit_Black_Neon_-_ShoesRepublic_-2870478.jpg?v=1724945266&width=1000",
                "https://shoesrepublic.pk/cdn/shop/files/Joyriide_Runn_Flykniit_Black_Neon_-_ShoesRepublic_-2870482.jpg?v=1724945275&width=1000",
                "https://shoesrepublic.pk/cdn/shop/files/Joyriide_Runn_Flykniit_Black_Neon_-_ShoesRepublic_-2870487.jpg?v=1724945285&width=1000"
            ]
        };


    
        // --- STATE ---
        let cart = [];
        let featSelectedSize = featuredProduct.sizes[0];
        let featQty = 1;

        // --- INITIALIZATION ---
        $(document).ready(function(){
            renderCategories();
            renderProducts();
            renderFeatured();
        });

        // --- RENDERING ---
        function renderCategories() {
            const html = categories.map(cat => `
                <div class="col-6 col-md-3">
                    <div class="category-card">
                        <img src="${cat.img}" alt="${cat.title}">
                        <div class="category-overlay">
                            <div class="d-flex justify-content-between align-items-center w-100 text-white">
                                <h6 class="mb-0 fw-bold" style="font-size:0.9rem;">${cat.title}</h6>
                                <div class="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center" style="width:28px; height:28px;">
                                    <i class="fas fa-arrow-right small"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
            $('#categoryGrid').html(html);
        }

        function renderProducts() {
            const html = products.map(p => `
                <div class="product-card">
                    <div class="product-img-wrap">
                        ${p.badge ? `<span class="position-absolute top-0 start-0 m-2 badge bg-danger rounded-1 z-2">${p.badge}</span>` : ''}
                        <img src="${p.img}" class="img-main">
                        <img src="${p.hoverImg}" class="img-hover">
                        <button class="btn btn-black quick-add-btn shadow-sm border-0" onclick="addToCart(${p.id}, '${p.sizes[0]}')">
                            <i class="fas fa-plus me-1"></i> Quick Add
                        </button>
                    </div>
                    <div class="text-center mt-3">
                        <h6 class="fw-bold mb-1 text-truncate px-2">${p.title}</h6>
                        <div>
                            <span class="text-danger fw-bold">Rs. ${p.price.toLocaleString()}</span>
                            ${p.oldPrice ? `<span class="text-muted small text-decoration-line-through ms-1">Rs. ${p.oldPrice.toLocaleString()}</span>` : ''}
                        </div>
                    </div>
                </div>
            `).join('');
            $('#productSlider').html(html);
        }

        function renderFeatured() {
            $('#featTitle').text(featuredProduct.title);
            $('#featPrice').text('Rs. ' + featuredProduct.price.toLocaleString());
            $('#featOldPrice').text('Rs. ' + featuredProduct.oldPrice.toLocaleString());
            $('#featBadge').text(featuredProduct.badge);
            $('#featSelectedSize').text(featSelectedSize);
            $('#mainFeaturedImg').attr('src', featuredProduct.images[0]);

            // Sizes
            const sizesHtml = featuredProduct.sizes.map(s => `
                <button class="size-btn ${s === featSelectedSize ? 'active' : ''}" onclick="selectFeatSize('${s}', this)">${s}</button>
            `).join('');
            $('#featSizes').html(sizesHtml);

            // Thumbs
            const thumbsHtml = featuredProduct.images.map((img, i) => `
                <img src="${img}" class="thumb-img ${i===0 ? 'active' : ''}" onclick="changeFeatImg('${img}', this)">
            `).join('');
            $('#featuredThumbnails').html(thumbsHtml);
        }

        // --- FEATURED INTERACTIONS ---
        window.selectFeatSize = function(size, btn) {
            featSelectedSize = size;
            $('#featSelectedSize').text(size);
            $('.size-btn').removeClass('active');
            $(btn).addClass('active');
        }

        window.changeFeatImg = function(src, el) {
            $('#mainFeaturedImg').attr('src', src);
            $('.thumb-img').removeClass('active');
            $(el).addClass('active');
        }

        window.updateFeatQty = function(change) {
            featQty = Math.max(1, featQty + change);
            $('#featQty').val(featQty);
        }

        window.addFeaturedToCart = function() {
            addToCart(featuredProduct.id, featSelectedSize, featQty);
        }

        window.buyFeaturedNow = function() {
            addToCart(featuredProduct.id, featSelectedSize, featQty);
            const cartCanvas = new bootstrap.Offcanvas(document.getElementById('cartDrawer'));
            cartCanvas.show();
            // Short delay then open checkout
            setTimeout(() => {
                cartCanvas.hide();
                openCheckout();
            }, 500);
        }

        window.toggleCart = function() {
             const cartCanvas = new bootstrap.Offcanvas(document.getElementById('cartDrawer'));
             cartCanvas.toggle();
        }
           window.openSearch = function() {
            const modal = new bootstrap.Modal(document.getElementById('searchModal'));
            modal.show();
        }

        window.openLogin = function() {
            const modal = new bootstrap.Modal(document.getElementById('loginModal'));
            modal.show();
        }

        // --- CART LOGIC ---
        window.addToCart = function(id, size, qty = 1) {
            let product;
            if(id === 999) product = featuredProduct;
            else product = products.find(p => p.id === id);

            const existingItem = cart.find(i => i.id === id && i.size === size);
            if(existingItem) {
                existingItem.qty += qty;
            } else {
                cart.push({ ...product, size, qty });
            }
            updateCartUI();
            
            // Show drawer
            const cartEl = document.getElementById('cartDrawer');
            const cartCanvas = bootstrap.Offcanvas.getInstance(cartEl) || new bootstrap.Offcanvas(cartEl);
            cartCanvas.show();
        }

        function updateCartUI() {
            const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
            const badge = $('#cartBadge');
            
            if(cartCount > 0) {
                badge.text(cartCount).removeClass('d-none');
                $('#cartFooter').show();
            } else {
                badge.addClass('d-none');
                $('#cartFooter').hide();
            }

            const container = $('#cartItemsContainer');
            if(cart.length === 0) {
                container.html(`
                    <div class="h-100 d-flex flex-column align-items-center justify-content-center text-muted">
                        <i class="fas fa-shopping-basket fa-3x mb-3 opacity-25"></i>
                        <p class="fw-medium">Your cart is empty</p>
                        <button class="btn btn-outline-dark btn-sm rounded-pill px-4 mt-2" data-bs-dismiss="offcanvas">Start Shopping</button>
                    </div>
                `);
                $('#cartTotal').text('Rs. 0');
                return;
            }

            let total = 0;
            const html = cart.map((item, index) => {
                total += item.price * item.qty;
                const img = Array.isArray(item.images) ? item.images[0] : item.img;
                
                return `
                    <div class="d-flex gap-3 mb-4 animate__animated animate__fadeIn">
                        <img src="${img}" class="cart-item-img">
                        <div class="flex-grow-1">
                            <div class="d-flex justify-content-between align-items-start">
                                <h6 class="fw-bold mb-1" style="font-size: 0.9rem;">${item.title}</h6>
                                <button class="btn btn-link text-muted p-0" onclick="removeFromCart(${index})"><i class="fas fa-trash-alt"></i></button>
                            </div>
                            <p class="small text-muted mb-2">Size: ${item.size}</p>
                            <div class="d-flex justify-content-between align-items-end">
                                <div class="quantity-control p-1">
                                    <button class="quantity-btn" onclick="changeCartQty(${index}, -1)">-</button>
                                    <input class="quantity-input bg-transparent" value="${item.qty}" readonly>
                                    <button class="quantity-btn" onclick="changeCartQty(${index}, 1)">+</button>
                                </div>
                                <span class="fw-bold small">Rs. ${(item.price * item.qty).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            container.html(html);
            $('#cartTotal').text('Rs. ' + total.toLocaleString());
            $('#checkoutTotal').text('Rs. ' + total.toLocaleString());
        }

        window.removeFromCart = function(index) {
            cart.splice(index, 1);
            updateCartUI();
        }

        window.changeCartQty = function(index, change) {
            const item = cart[index];
            item.qty += change;
            if(item.qty <= 0) cart.splice(index, 1);
            updateCartUI();
        }

        // --- CHECKOUT ---
        window.openCheckout = function() {
            // Close cart
            const cartEl = document.getElementById('cartDrawer');
            const cartCanvas = bootstrap.Offcanvas.getInstance(cartEl);
            if(cartCanvas) cartCanvas.hide();

            // Open Modal
            const modal = new bootstrap.Modal(document.getElementById('checkoutModal'));
            modal.show();
        }

        window.processPayment = function(e) {
            e.preventDefault();
            const modalEl = document.getElementById('checkoutModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            
            // Show Loader
            $('#loader').css('display', 'flex');
            modal.hide();

            // Simulate API
            setTimeout(() => {
                $('#loader').hide();
                // Clear Cart
                cart = [];
                updateCartUI();
                $('#checkoutForm')[0].reset();
                
                // Show Success
                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();
            }, 2000);
        }
    