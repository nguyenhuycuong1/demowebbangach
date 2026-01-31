// Product Database (Mock)
const products = [
    {
        id: 1,
        name: "Gạch Marble Beige Premium",
        category: "Gạch Lát Nền",
        price: 450000,
        old_price: 550000,
        image: "images/tile1.png",
        description: "Gạch Marble Beige cao cấp với bề mặt bóng kính, vân đá tự nhiên sắc nét. Phù hợp cho phòng khách, sảnh khách sạn.",
        specs: {
            "Kích thước": "80x80 cm",
            "Bề mặt": "Bóng kính",
            "Chất liệu": "Granite",
            "Xuất xứ": "Ý"
        }
    },
    {
        id: 2,
        name: "Gạch Mosaic Lục Giác Trắng",
        category: "Gạch Trang Trí",
        price: 320000,
        old_price: null,
        image: "images/tile2.png",
        description: "Gạch Mosaic lục giác màu trắng vân mây, tạo điểm nhấn hiện đại cho phòng tắm hoặc bếp.",
        specs: {
            "Kích thước": "30x30 cm (vỉ)",
            "Bề mặt": "Mờ",
            "Chất liệu": "Ceramic",
            "Xuất xứ": "Việt Nam"
        }
    },
    {
        id: 3,
        name: "Gạch Vân Đá Grey 80x80",
        category: "Gạch Lát Nền",
        price: 420000,
        old_price: 480000,
        image: "images/tile1.png",
        description: "Tông màu xám trung tính, hiện đại. Vân đá random không trùng lặp.",
        specs: {
            "Kích thước": "80x80 cm",
            "Bề mặt": "Matt",
            "Chất liệu": "Granite",
            "Xuất xứ": "Tây Ban Nha"
        }
    },
    {
        id: 4,
        name: "Gạch Bông Men Cổ Điển",
        category: "Gạch Ốp Tường",
        price: 280000,
        old_price: 350000,
        image: "images/tile2.png",
        description: "Họa tiết hoa văn cổ điển, mang lại vẻ đẹp hoài cổ và sang trọng.",
        specs: {
            "Kích thước": "20x20 cm",
            "Bề mặt": "Men Matt",
            "Chất liệu": "Ceramic",
            "Xuất xứ": "Việt Nam"
        }
    },
    {
        id: 5,
        name: "Gạch Sân Vườn Chống Trơn",
        category: "Gạch Ngoại Thất",
        price: 195000,
        old_price: null,
        image: "images/tile1.png",
        description: "Bề mặt nhám định hình, chống trơn trượt tối ưu cho sân vườn, ban công.",
        specs: {
            "Kích thước": "40x40 cm",
            "Bề mặt": "Nhám",
            "Chất liệu": "Ceramic",
            "Xuất xứ": "Việt Nam"
        }
    }
];

// Formatting Currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// Cart Logic
const Cart = {
    get() {
        return JSON.parse(localStorage.getItem('luxetile_cart')) || [];
    },

    add(product, quantity = 1) {
        let cart = this.get();
        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }

        localStorage.setItem('luxetile_cart', JSON.stringify(cart));
        this.updateBadge();
        showToast(`Đã thêm ${quantity} sản phẩm vào giỏ!`);
    },

    update(id, quantity) {
        let cart = this.get();
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity = parseInt(quantity);
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
        }
        localStorage.setItem('luxetile_cart', JSON.stringify(cart));
        this.updateBadge();
        return cart;
    },

    remove(id) {
        let cart = this.get();
        cart = cart.filter(i => i.id !== id);
        localStorage.setItem('luxetile_cart', JSON.stringify(cart));
        this.updateBadge();
        return cart;
    },

    clear() {
        localStorage.removeItem('luxetile_cart');
        this.updateBadge();
    },

    count() {
        const cart = this.get();
        return cart.reduce((total, item) => total + item.quantity, 0);
    },

    updateBadge() {
        const badge = document.getElementById('quote-count');
        if (badge) {
            const count = this.count();
            badge.textContent = count;
            if (count > 0) badge.classList.remove('hidden');
            else badge.classList.add('hidden');
        }
    }
};

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
}

document.addEventListener('DOMContentLoaded', function () {

    // Initialize Cart Badge
    Cart.updateBadge();

    // Mobile Menu Toggle
    // Mobile Menu Toggle
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon from bars to times (x)
            const icon = toggleBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
                body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
                body.style.overflow = 'auto';
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = toggleBtn.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
                body.style.overflow = 'auto';
            });
        });
    }

    // --- HOME PAGE LOGIC ---
    if (document.querySelector('.hero-slider')) {
        initHeroSlider();
        renderFeaturedProducts();
    }

    // --- PRODUCT DETAIL PAGE LOGIC ---
    if (document.getElementById('product-detail-container')) {
        initProductDetail();
    }

    // --- CART PAGE LOGIC ---
    if (document.getElementById('cart-table-body')) {
        initCartPage();
    }
});

function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    let currentSlide = 0;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    // Auto play
    let slideInterval = setInterval(nextSlide, 5000);

    // Controls
    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        resetTimer();
    });

    function resetTimer() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }
}

function renderFeaturedProducts() {
    const container = document.getElementById('featured-products-grid');
    if (!container) return;

    // Render first 4 for manual "slider" or all for grid
    // For this simple demo we just render 4 random or first 4
    products.slice(0, 4).forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="btn-view-detail" onclick="window.location.href='product-detail.html?id=${product.id}'">Xem Chi Tiết</button>
                    <button class="btn-add-quote" onclick="Cart.add(products.find(p => p.id === ${product.id}))">Thêm vào Giỏ</button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-cat">${product.category}</span>
                <h4>${product.name}</h4>
                <div class="price-box">
                    <span class="price">${formatCurrency(product.price)}</span>
                    ${product.old_price ? `<span class="old-price">${formatCurrency(product.old_price)}</span>` : ''}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function initProductDetail() {
    // Get Product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        document.querySelector('.product-detail-container').innerHTML = '<p>Sản phẩm không tồn tại.</p>';
        return;
    }

    // Populate Data
    document.getElementById('detail-img').src = product.image;
    document.getElementById('detail-name').textContent = product.name;
    document.getElementById('detail-price').textContent = formatCurrency(product.price);
    document.getElementById('detail-desc').textContent = product.description;

    // Breadcrumb
    const breadcrumbName = document.getElementById('breadcrumb-name');
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    // Specs
    const specsTable = document.getElementById('specs-table');
    if (specsTable && product.specs) {
        let rows = '';
        for (const [key, val] of Object.entries(product.specs)) {
            rows += `<tr><td>${key}</td><td>${val}</td></tr>`;
        }
        specsTable.innerHTML = rows;
    }

    // Add to Cart Logic
    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        const qty = parseInt(document.getElementById('qty-input').value) || 1;
        Cart.add(product, qty);
    });

    // Quantity Input
    const qtyInput = document.getElementById('qty-input');
    document.querySelector('.qty-minus').addEventListener('click', () => {
        if (qtyInput.value > 1) qtyInput.value--;
    });
    document.querySelector('.qty-plus').addEventListener('click', () => {
        qtyInput.value++;
    });
}

function initCartPage() {
    renderCartTable();

    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (Cart.count() === 0) {
            alert('Giỏ hàng trống!');
        } else {
            alert('Cảm ơn bạn đã báo giá! Chúng tôi sẽ liên hệ sớm.');
            Cart.clear();
            renderCartTable();
        }
    });
}

function renderCartTable() {
    const tbody = document.getElementById('cart-table-body');
    const emptyMsg = document.getElementById('empty-cart-msg');
    const cartTable = document.getElementById('cart-table');
    const cartSummary = document.getElementById('cart-summary');

    const cart = Cart.get();

    if (cart.length === 0) {
        cartTable.classList.add('hidden');
        cartSummary.classList.add('hidden');
        emptyMsg.classList.remove('hidden');
        return;
    }

    cartTable.classList.remove('hidden');
    cartSummary.classList.remove('hidden');
    emptyMsg.classList.add('hidden');

    tbody.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td data-label="Sản Phẩm">
                <div class="cart-item-info">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p>${formatCurrency(item.price)}</p>
                    </div>
                </div>
            </td>
            <td data-label="Số Lượng">
                <div class="quantity-control" style="margin:0">
                    <input type="number" class="qty-input" value="${item.quantity}" min="1" onchange="updateCartItem(${item.id}, this.value)">
                </div>
            </td>
            <td data-label="Thành Tiền">${formatCurrency(subtotal)}</td>
            <td data-label="Xóa"><button onclick="removeCartItem(${item.id})" style="border:none;background:none;color:red;cursor:pointer"><i class="fa-solid fa-trash"></i></button></td>
        `;
        tbody.appendChild(row);
    });

    document.getElementById('cart-total').textContent = formatCurrency(total);
}

// Global scope functions for inline event handlers
window.updateCartItem = function (id, qty) {
    Cart.update(id, qty);
    renderCartTable();
};

window.removeCartItem = function (id) {
    Cart.remove(id);
    renderCartTable();
};
