        // Product Data
        const products = [
            {
                id: 1,
                name: "Golden Necklace",
                category: "necklace",
                price: 15999,
                originalPrice: 19999,
                image: "https://assets0.mirraw.com/images/5761943/1208-1_zoom.jpg?1706545147",
                rating: 5,
                badge: "new",
                description: "Exquisite golden necklace with intricate detailing, perfect for special occasions.",
                images: [
                    "https://assets0.mirraw.com/images/5761943/1208-1_zoom.jpg?1706545147",
                    "https://assets0.mirraw.com/images/5761943/1208-2_zoom.jpg?1706545147"
                ],
                details: "Premium gold-plated design with cubic zirconia stones. Length: 18-20 inches adjustable.",
                sizes: ["16 inches", "18 inches", "20 inches"],
                related: [2, 3, 4]
            },
            {
                id: 2,
                name: "Diamond Solitaire Ring",
                category: "ring",
                price: 45999,
                originalPrice: 55999,
                image: "https://assets.ajio.com/medias/sys_master/root/20241218/36su/6762a8350f47f80c8709776f/-473Wx593H-469193629-white-MODEL.jpg",
                rating: 4,
                badge: "popular",
                description: "Classic diamond solitaire ring with timeless elegance.",
                images: [
                    "https://assets.ajio.com/medias/sys_master/root/20241218/36su/6762a8350f47f80c8709776f/-473Wx593H-469193629-white-MODEL.jpg",
                    "https://assets.ajio.com/medias/sys_master/root/20241218/36su/6762a8350f47f80c8709776f/-473Wx593H-469193629-white-MODEL.jpg"
                ],
                details: "18kt gold with certified diamond stone. Perfect for engagements and special moments.",
                sizes: ["5", "6", "7", "8", "9", "10"],
                related: [1, 3, 5]
            },
            {
                id: 3,
                name: "Pearl Drop Earrings",
                category: "earring",
                price: 8999,
                originalPrice: 11999,
                image: "https://assets0.mirraw.com/images/11944238/CLJWSEERMK23006_1_zoom.jpg?1706786886",
                rating: 4,
                badge: "new",
                description: "Elegant pearl earrings that add sophistication to any look.",
                images: [
                    "https://assets0.mirraw.com/images/11944238/CLJWSEERMK23006_1_zoom.jpg?1706786886",
                    "https://assets0.mirraw.com/images/11944238/CLJWSEERMK23006_2_zoom.jpg?1706786886"
                ],
                details: "Freshwater pearls with gold-plated settings. Hypoallergenic and lightweight.",
                sizes: ["Standard"],
                related: [1, 4, 6]
            },
            {
                id: 4,
                name: "Emerald Bangle Set",
                category: "bangle",
                price: 22999,
                originalPrice: 29999,
                image: "https://vrikshamindia.com/cdn/shop/files/IMG_8401_b135c6b3-1fa4-4373-a541-a41742e40a23.jpg?v=1754465432",
                rating: 5,
                badge: "popular",
                description: "Traditional emerald bangles with modern design elements.",
                images: [
                    "https://vrikshamindia.com/cdn/shop/files/IMG_8401_b135c6b3-1fa4-4373-a541-a41742e40a23.jpg?v=1754465432",
                    "https://vrikshamindia.com/cdn/shop/files/IMG_8402_b135c6b3-1fa4-4373-a541-a41742e40a23.jpg?v=1754465432"
                ],
                details: "Set of 2 bangles in 22kt gold with emerald stones. Diameter: 2.6 inches.",
                sizes: ["2.4 inches", "2.6 inches", "2.8 inches"],
                related: [2, 3, 5]
            },
            {
                id: 5,
                name: "Golden Earrings",
                category: "earring",
                price: 14999,
                originalPrice: 19999,
                image: "https://www.dazzlesjewellery.in/cdn/shop/files/IMG_0448_f6990acc-6d0a-4f2a-825c-e4257cbba46e.jpg?v=1719298484",
                rating: 5,
                badge: "new",
                description: "Exquisite golden earrings with intricate detailing, perfect for special occasions.",
                images: [
                    "https://www.dazzlesjewellery.in/cdn/shop/files/IMG_0448_f6990acc-6d0a-4f2a-825c-e4257cbba46e.jpg?v=1719298484",
                    "https://www.dazzlesjewellery.in/cdn/shop/files/IMG_0449_f6990acc-6d0a-4f2a-825c-e4257cbba46e.jpg?v=1719298484"
                ],
                details: "Premium gold-plated design with cubic zirconia stones. Length: 18-20 inches adjustable.",
                sizes: ["16 inches", "18 inches", "20 inches"],
                related: [2, 3, 4]
            },
            {
                id: 6,
                name: "Sapphire Statement Ring",
                category: "ring",
                price: 34999,
                originalPrice: 44999,
                image: "https://www.voylla.com/cdn/shop/files/PCJAI70934_CS.jpg?v=1762948113",
                rating: 4,
                badge: null,
                description: "Bold sapphire ring for those who love to make a statement.",
                images: [
                    "https://www.voylla.com/cdn/shop/files/PCJAI70934_CS.jpg?v=1762948113",
                    "https://www.voylla.com/cdn/shop/files/PCJAI70934_CS.jpg?v=1762948113"
                ],
                details: "18kt gold with natural sapphire and diamond accents.",
                sizes: ["5", "6", "7", "8", "9", "10"],
                related: [2, 1, 4]
            },
            {
                id: 7,
                name: "Ruby Pendant Necklace",
                category: "necklace",
                price: 28999,
                originalPrice: 35999,
                image: "https://assets0.mirraw.com/images/6811338/580A-2_zoom.jpg?1731407855",
                rating: 5,
                badge: "new",
                description: "Luxurious ruby pendant necklace with intricate gold work.",
                images: [
                    "https://assets0.mirraw.com/images/6811338/580A-2_zoom.jpg?1731407855",
                    "https://assets0.mirraw.com/images/6811338/580A-2_zoom.jpg?1731407855"
                ],
                details: "Natural ruby stone with 18kt gold chain. Length: 18-20 inches adjustable.",
                sizes: ["16 inches", "18 inches", "20 inches"],
                related: [1, 3, 4]
            },
            {
                id: 8,
                name: "Crystal Stud Earrings",
                category: "earring",
                price: 4999,
                originalPrice: 6999,
                image: "https://rubans.in/cdn/shop/files/rhodium-plated-statement-stud-earrings-with-large-princess-cut-cubic-zirconia-stud-earrings-1175106148.jpg?v=1755717440&width=610",
                rating: 4,
                badge: "popular",
                description: "Sparkling crystal studs perfect for everyday wear.",
                images: [
                    "https://rubans.in/cdn/shop/files/rhodium-plated-statement-stud-earrings-with-large-princess-cut-cubic-zirconia-stud-earrings-1175106148.jpg?v=1755717440&width=610",
                    "https://rubans.in/cdn/shop/files/rhodium-plated-statement-stud-earrings-with-large-princess-cut-cubic-zirconia-stud-earrings-1175106148.jpg?v=1755717440&width=610"
                ],
                details: "Premium cubic zirconia with silver-plated settings. Lightweight and comfortable.",
                sizes: ["Standard"],
                related: [3, 1, 6]
            },
            {
                id: 9,
                name: "Gold Bangle Duo",
                category: "bangle",
                price: 18999,
                originalPrice: 24999,
                image: "https://d25g9z9s77rn4i.cloudfront.net/uploads/product/1552/1728719668_e903cf2dff9c27f19764.jpg",
                rating: 5,
                badge: null,
                description: "Sleek gold bangles with contemporary design.",
                images: [
                    "https://d25g9z9s77rn4i.cloudfront.net/uploads/product/1552/1728719668_e903cf2dff9c27f19764.jpg",
                    "https://d25g9z9s77rn4i.cloudfront.net/uploads/product/1552/1728719668_e903cf2dff9c27f19764.jpg"
                ],
                details: "Set of 2 bangles in pure gold. Diameter: 2.6 inches. Lightweight design.",
                sizes: ["2.4 inches", "2.6 inches", "2.8 inches"],
                related: [4, 2, 1]
            }
        ];

        // Cart Management
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        function updateCartUI() {
            const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cart-count').textContent = cartCount;
            updateCartModal();
        }

        function addToCart(productId, quantity = 1) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity,
                    size: document.getElementById('size-select')?.value || 'Standard'
                });
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            showNotification('Product added to cart');
        }

        function updateCartModal() {
            const container = document.getElementById('cart-items-container');
            const summary = document.getElementById('cart-summary');

            if (cart.length === 0) {
                container.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
                summary.style.display = 'none';
                return;
            }

            let html = '';
            cart.forEach(item => {
                html += `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">Rs ${item.price.toLocaleString()}</div>
                            <div class="quantity-control">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                                <input type="number" class="quantity-input" value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                            </div>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">×</button>
                    </div>
                `;
            });

            container.innerHTML = html;

            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shipping = subtotal > 50000 ? 0 : 500;
            const total = subtotal + shipping;

            document.getElementById('subtotal').textContent = `Rs ${subtotal.toLocaleString()}`;
            document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : `Rs ${shipping}`;
            document.getElementById('total').textContent = `Rs ${total.toLocaleString()}`;
            summary.style.display = 'block';
        }

        function updateQuantity(productId, newQuantity) {
            const item = cart.find(i => i.id === productId);
            if (item) {
                item.quantity = Math.max(1, parseInt(newQuantity));
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        }

        function toggleCart() {
            document.getElementById('cart-modal').classList.toggle('active');
        }

        // Navigation
        function navigateTo(page) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(`${page}-page`).classList.add('active');

            if (page === 'product-details') return;

            document.querySelector('.hamburger')?.classList.remove('active');
            document.querySelector('.nav-menu')?.classList.remove('active');

            window.scrollTo(0, 0);
        }

        function viewProduct(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            let imagesHtml = product.images.map((img, idx) => `
                <img src="${img}" alt="Product Image" class="thumbnail ${idx === 0 ? 'active' : ''}" onclick="updateMainImage(this)">
            `).join('');

            let relatedHtml = product.related.map(relatedId => {
                const relatedProduct = products.find(p => p.id === relatedId);
                return `
                    <div class="product-card sparkle">
                        <div class="product-image">
                            <img src="${relatedProduct.image}" alt="${relatedProduct.name}">
                            ${relatedProduct.badge ? `<span class="product-badge ${relatedProduct.badge}">${relatedProduct.badge.toUpperCase()}</span>` : ''}
                        </div>
                        <div class="product-info">
                            <a href="#" class="product-name" onclick="viewProduct(${relatedProduct.id})">${relatedProduct.name}</a>
                            <div class="product-rating">
                                ${Array.from({length: relatedProduct.rating}).map(() => '<i class="fas fa-star star"></i>').join('')}
                                ${Array.from({length: 5 - relatedProduct.rating}).map(() => '<i class="fas fa-star star empty"></i>').join('')}
                            </div>
                            <div class="product-price">
                                ${relatedProduct.originalPrice ? `<span class="original">Rs ${relatedProduct.originalPrice.toLocaleString()}</span>` : ''}
                                Rs ${relatedProduct.price.toLocaleString()}
                            </div>
                            <button class="add-to-cart-btn" onclick="addToCart(${relatedProduct.id})">Add to Cart</button>
                        </div>
                    </div>
                `;
            }).join('');

            let sizesHtml = product.sizes.map(size => `
                <option value="${size}">${size}</option>
            `).join('');

            const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

            const html = `
                <div style="padding: 60px 20px 80px;">
                    <div class="product-details">
                        <div class="gallery">
                            <img src="${product.image}" alt="${product.name}" class="main-image" id="main-image">
                            <div class="thumbnail-gallery">
                                ${imagesHtml}
                            </div>
                        </div>

                        <div class="product-details-info">
                            <h1>${product.name}</h1>

                            <div class="product-details-rating">
                                <div>
                                    ${Array.from({length: product.rating}).map(() => '<i class="fas fa-star star"></i>').join('')}
                                    ${Array.from({length: 5 - product.rating}).map(() => '<i class="fas fa-star star empty"></i>').join('')}
                                </div>
                                <span style="color: #666; font-size: 14px;">${product.rating} out of 5</span>
                            </div>

                            <div class="product-details-price">
                                ${product.originalPrice ? `<span class="original">Rs ${product.originalPrice.toLocaleString()}</span>` : ''}
                                Rs ${product.price.toLocaleString()}
                                ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
                            </div>

                            <div class="product-description">
                                ${product.description}
                            </div>

                            <p style="color: #666; margin-bottom: 20px; font-size: 14px;">
                                ${product.details}
                            </p>

                            <div class="product-options">
                                ${product.sizes.length > 1 ? `
                                    <div class="option-group">
                                        <label for="size-select">Select Size</label>
                                        <select id="size-select">
                                            ${sizesHtml}
                                        </select>
                                    </div>
                                ` : ''}

                                <div class="option-group">
                                    <label for="quantity-select">Quantity</label>
                                    <input type="number" id="quantity-select" value="1" min="1" max="10">
                                </div>
                            </div>

                            <div class="add-to-cart-section">
                                <button class="btn" onclick="addToCart(${product.id}, parseInt(document.getElementById('quantity-select').value))">Add to Cart</button>
                                <button class="wishlist-btn" title="Add to Wishlist">
                                    <i class="fas fa-heart"></i>
                                </button>
                            </div>

                            <div style="padding-top: 20px; border-top: 1px solid var(--border-color); color: #666; font-size: 13px;">
                                <p><strong>Free Shipping:</strong> On orders above Rs 50,000</p>
                                <p><strong>30-Day Returns:</strong> Hassle-free returns</p>
                                <p><strong>Certified Quality:</strong> All items certified</p>
                            </div>
                        </div>
                    </div>

                    <div class="related-products">
                        <h2 class="section-title">Related Products</h2>
                        <div class="products-grid">
                            ${relatedHtml}
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('product-detail-content').innerHTML = html;
            navigateTo('product-details');
        }

        function updateMainImage(thumbnail) {
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            thumbnail.classList.add('active');
            document.getElementById('main-image').src = thumbnail.src;
        }

        // Product Display
        function displayProducts(productsToDisplay, containerId) {
            const container = document.getElementById(containerId);
            let html = '';

            productsToDisplay.forEach(product => {
                html += `
                    <div class="product-card sparkle">
                        <div class="product-image">
                            <img src="${product.image}" alt="${product.name}">
                            ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge.toUpperCase()}</span>` : ''}
                        </div>
                        <div class="product-info">
                            <a href="#" class="product-name" onclick="viewProduct(${product.id})">${product.name}</a>
                            <div class="product-rating">
                                ${Array.from({length: product.rating}).map(() => '<i class="fas fa-star star"></i>').join('')}
                                ${Array.from({length: 5 - product.rating}).map(() => '<i class="fas fa-star star empty"></i>').join('')}
                            </div>
                            <div class="product-price">
                                ${product.originalPrice ? `<span class="original">Rs ${product.originalPrice.toLocaleString()}</span>` : ''}
                                Rs ${product.price.toLocaleString()}
                            </div>
                            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                        </div>
                    </div>
                `;
            });

            container.innerHTML = html;
        }

        function initializeShop() {
            displayProducts(products.slice(0, 5), 'trending-products');
            displayProducts(products, 'shop-products');
        }

        // Menu Toggle
        function toggleMenu() {
            document.querySelector('.hamburger').classList.toggle('active');
            document.querySelector('.nav-menu').classList.toggle('active');
        }

        function toggleSearch() {
            alert('Search functionality coming soon');
        }
        function togglewishlist() {
            alert('Wishlist functionality coming soon');
        }

        // Notifications
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = 'position: fixed; top: 20px; right: 20px; background: var(--primary-color); color: white; padding: 15px 25px; border-radius: 4px; z-index: 3000; animation: slideInRight 0.3s ease-out;';
            notification.textContent = message;
            document.body.appendChild(notification);

            setTimeout(() => {
                notification.remove();
            }, 2000);
        }

        // Contact Form
        function submitContactForm(event) {
            event.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                showNotification('Message sent successfully. We will contact you soon.');
                document.getElementById('contact-form').reset();
            }
        }

        // Checkout
        function checkout() {
            if (cart.length === 0) {
                showNotification('Your cart is empty');
                return;
            }

            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 500;
            showNotification(`Proceeding to checkout. Total: Rs ${total.toLocaleString()}`);
            toggleCart();

            setTimeout(() => {
                cart = [];
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();
                showNotification('Order placed successfully!');
            }, 1500);
        }

        // Initialize on Load
        document.addEventListener('DOMContentLoaded', () => {
            initializeShop();
            updateCartUI();
        });

        // Close mobile menu when clicking on a nav link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                document.querySelector('.hamburger').classList.remove('active');
                document.querySelector('.nav-menu').classList.remove('active');
            });
        });

        // Close cart modal when clicking outside
        document.getElementById('cart-modal').addEventListener('click', (e) => {
            if (e.target.id === 'cart-modal') {
                toggleCart();
            }
        });