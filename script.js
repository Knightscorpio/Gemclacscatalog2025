// Complete Product Data with ALL Series
let products = [
    {
        id: 1,
        name: "HUSH Shorts",
        code: "GC-SHO-001",
        price: "12000",
        category: "shorts",
        series: "HUSH",
        description: "Premium comfort shorts with perfect fit and timeless design.",
        badge: "Bestseller",
        images: [
            "Hush shorts/001.jpg",
            "Hush shorts/002.jpg",
            "Hush shorts/003.jpg",
            "Hush shorts/004.jpg",
            "Hush shorts/005.jpg",
            "Hush shorts/006.jpg"
        ]
    },
    {
        id: 2,
        name: "SERENITY Pants",
        code: "GC-PAN-001",
        price: "25000",
        category: "pants",
        series: "SERENITY",
        description: "Classy pants with perfect fit and premium fabric for maximum comfort.",
        badge: "New Arrival",
        images: [
            "Serenity pants/001.jpg",
            "Serenity pants/002.jpg",
            "Serenity pants/003.jpg",
            "Serenity pants/004.jpg",
            "Serenity pants/005.jpg",
            "Serenity pants/006.jpg"
        ]
    },
    {
        id: 3,
        name: "PEACE Sweatpants",
        code: "GC-SWP-001",
        price: "25000",
        category: "sweatpants",
        series: "PEACE",
        description: "Comfortable sweatpants for everyday wear with a stylish design.",
        badge: "Popular",
        images: [
            "Peace sweatpants/001.jpg",
            "Peace sweatpants/002.jpg",
            "Peace sweatpants/003.jpg",
            "Peace sweatpants/004.jpg",
            "Peace sweatpants/005.jpg",
            "Peace sweatpants/006.jpg"
        ]
    },
    {
        id: 4,
        name: "STILLNESS Sleeveless",
        code: "GC-SLV-001",
        price: "12000",
        category: "sleeveless",
        series: "STILLNESS",
        description: "Sleek sleeveless tops for a stylish and comfortable look.",
        badge: "Summer Essential",
        images: [
            "Stillness sleeveless/001.jpg",
            "Stillness sleeveless/002.jpg",
            "Stillness sleeveless/003.jpg",
            "Stillness sleeveless/004.jpg",
            "Stillness sleeveless/005.jpg",
            "Stillness sleeveless/006.jpg"
        ]
    },
    {
        id: 5,
        name: "RETINENCE Roundneck",
        code: "GC-RDN-001",
        price: "18000",
        category: "roundneck",
        series: "RETINENCE",
        description: "Classic roundneck tops with premium fabric and perfect fit.",
        badge: "Customer Favorite",
        images: [
            "Retinence roundneck/001.jpg",
            "Retinence roundneck/002.jpg",
            "Retinence roundneck/003.jpg",
            "Retinence roundneck/004.jpg",
            "Retinence roundneck/005.jpg",
            "Retinence roundneck/006.jpg"
        ]
    },
    {
        id: 6,
        name: "GEMCLASCS Cap",
        code: "GC-CAP-001",
        price: "8000",
        category: "caps",
        series: "",
        description: "Stylish cap with premium embroidery and comfortable fit.",
        badge: "New Arrival",
        images: [
            "Caps/001.jpg",
            "Caps/002.jpg",
            "Caps/003.jpg",
            "Caps/004.jpg",
            "Caps/005.jpg",
            "Caps/006.jpg"
        ]
    }
];

// WhatsApp numbers
const whatsappNumbers = {
    support: "+2348125809847",
    about: "+2348125809847"
};

// Load products when page loads
document.addEventListener('DOMContentLoaded', function () {
    displayProducts(products);
    setupEventListeners();
    setupWhatsAppLinks();
});

// Display products
function displayProducts(productsToShow) {
    const catalog = document.getElementById('productCatalog');
    catalog.innerHTML = '';

    if (productsToShow.length === 0) {
        catalog.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search" style="font-size: 48px; margin-bottom: 20px; color: #666;"></i>
                <h3>No Products Found</h3>
                <p>Try adjusting your search or filter</p>
            </div>
        `;
        return;
    }

    productsToShow.forEach(product => {
        const productHTML = `
            <div class="product-card" data-category="${product.category}">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <div class="product-image" onclick="open360Viewer(${product.id})">
                    <img src="${product.images[0]}" alt="${product.name}">
                    <div class="view-360"><i class="fas fa-rotate"></i> 360° View</div>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    ${product.series ? `<span class="series">${product.series} Series</span>` : ''}
                    <p>${product.description}</p>
                    <div class="product-meta">
                        <div class="product-price">₦${parseInt(product.price).toLocaleString()}</div>
                        <div class="product-code">${product.code}</div>
                    </div>
                    <button class="btn btn-primary" onclick="orderProduct('${product.name}')">Order Now</button>
                </div>
            </div>
        `;
        catalog.innerHTML += productHTML;
    });
}

// Order product - opens Linktree
function orderProduct(productName) {
    window.open('https://linktr.ee/gemclascs', '_blank');
}

// Open 360 viewer - SIMPLE AND WORKING
function open360Viewer(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    console.log('Opening 360 viewer for:', product.name);
    console.log('Available images:', product.images);

    document.getElementById('viewerProductName').textContent = product.name;
    document.getElementById('viewerProductCode').textContent = `${product.code} | ₦${parseInt(product.price).toLocaleString()}`;
    document.getElementById('viewerModal').style.display = 'flex';

    const panorama = document.getElementById('panorama');
    panorama.innerHTML = '';

    // Create simple 360 viewer
    const viewer = document.createElement('div');
    viewer.style.width = '100%';
    viewer.style.height = '100%';
    viewer.style.position = 'relative';
    viewer.style.overflow = 'hidden';
    viewer.style.background = '#000';

    const image = document.createElement('img');
    image.src = product.images[0];
    image.style.width = '100%';
    image.style.height = '100%';
    image.style.objectFit = 'contain';
    image.style.transition = 'opacity 0.5s ease-in-out';

    let currentImageIndex = 0;

    // Create controls
    const controls = document.createElement('div');
    controls.style.position = 'absolute';
    controls.style.bottom = '20px';
    controls.style.left = '50%';
    controls.style.transform = 'translateX(-50%)';
    controls.style.display = 'flex';
    controls.style.gap = '15px';
    controls.style.background = 'rgba(0,0,0,0.8)';
    controls.style.padding = '15px 20px';
    controls.style.borderRadius = '30px';
    controls.style.backdropFilter = 'blur(10px)';
    controls.style.border = '1px solid rgba(255,255,255,0.2)';

    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.style.background = 'rgba(255,255,255,0.1)';
    prevBtn.style.border = 'none';
    prevBtn.style.color = 'white';
    prevBtn.style.padding = '12px';
    prevBtn.style.borderRadius = '50%';
    prevBtn.style.cursor = 'pointer';
    prevBtn.style.fontSize = '16px';

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.style.background = 'rgba(255,255,255,0.1)';
    nextBtn.style.border = 'none';
    nextBtn.style.color = 'white';
    nextBtn.style.padding = '12px';
    nextBtn.style.borderRadius = '50%';
    nextBtn.style.cursor = 'pointer';
    nextBtn.style.fontSize = '16px';

    // Auto rotate button
    const autoBtn = document.createElement('button');
    autoBtn.innerHTML = '<i class="fas fa-play"></i> Auto';
    autoBtn.style.background = '#FF3A2D';
    autoBtn.style.border = 'none';
    autoBtn.style.color = 'white';
    autoBtn.style.padding = '12px 20px';
    autoBtn.style.borderRadius = '25px';
    autoBtn.style.cursor = 'pointer';
    autoBtn.style.fontSize = '14px';
    autoBtn.style.fontWeight = 'bold';

    // Image counter
    const counter = document.createElement('div');
    counter.style.color = 'white';
    counter.style.padding = '12px 20px';
    counter.style.fontSize = '14px';
    counter.style.fontWeight = 'bold';
    counter.style.background = 'rgba(255,255,255,0.1)';
    counter.style.borderRadius = '20px';
    counter.textContent = `1 / ${product.images.length}`;

    let autoRotateInterval;
    let isAutoRotating = false;

    // Function to show image
    function showImage(index) {
        image.style.opacity = '0';
        setTimeout(() => {
            image.src = product.images[index];
            image.style.opacity = '1';
            counter.textContent = `${index + 1} / ${product.images.length}`;
        }, 200);
    }

    // Next image function
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % product.images.length;
        showImage(currentImageIndex);
    }

    // Previous image function
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + product.images.length) % product.images.length;
        showImage(currentImageIndex);
    }

    // Auto rotate function
    function toggleAutoRotate() {
        if (isAutoRotating) {
            clearInterval(autoRotateInterval);
            autoBtn.innerHTML = '<i class="fas fa-play"></i> Auto';
            autoBtn.style.background = '#FF3A2D';
            isAutoRotating = false;
        } else {
            autoRotateInterval = setInterval(nextImage, 1000);
            autoBtn.innerHTML = '<i class="fas fa-pause"></i> Stop';
            autoBtn.style.background = '#28a745';
            isAutoRotating = true;
        }
    }

    // Add event listeners
    prevBtn.addEventListener('click', prevImage);
    nextBtn.addEventListener('click', nextImage);
    autoBtn.addEventListener('click', toggleAutoRotate);

    // Mouse/touch controls
    let startX = 0;
    let isDragging = false;

    viewer.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        viewer.style.cursor = 'grabbing';
    });

    viewer.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - startX;
        if (Math.abs(deltaX) > 50) {
            if (deltaX > 0) {
                prevImage();
            } else {
                nextImage();
            }
            startX = e.clientX;
        }
    });

    viewer.addEventListener('mouseup', () => {
        isDragging = false;
        viewer.style.cursor = 'grab';
    });

    viewer.addEventListener('mouseleave', () => {
        isDragging = false;
        viewer.style.cursor = 'grab';
    });

    // Touch support for mobile
    viewer.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
    });

    viewer.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const deltaX = e.touches[0].clientX - startX;
        if (Math.abs(deltaX) > 30) {
            if (deltaX > 0) {
                prevImage();
            } else {
                nextImage();
            }
            startX = e.touches[0].clientX;
        }
    });

    viewer.addEventListener('touchend', () => {
        isDragging = false;
    });

    viewer.style.cursor = 'grab';

    // Add elements to viewer
    controls.appendChild(prevBtn);
    controls.appendChild(counter);
    controls.appendChild(autoBtn);
    controls.appendChild(nextBtn);

    viewer.appendChild(image);
    viewer.appendChild(controls);
    panorama.appendChild(viewer);

    // Start auto-rotate after 2 seconds
    setTimeout(() => {
        if (product.images.length > 2) {
            toggleAutoRotate();
        }
    }, 2000);
}

// Close modal
function closeModal() {
    document.getElementById('viewerModal').style.display = 'none';
    // Stop any auto-rotation
    const panorama = document.getElementById('panorama');
    const autoBtn = panorama.querySelector('button:nth-child(3)');
    if (autoBtn && autoBtn.innerHTML.includes('Stop')) {
        autoBtn.click();
    }
}

// Filter products
function filterProducts(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(product => product.category === category);
        displayProducts(filtered);
    }
}

// Search products
function searchProducts() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    if (!term) {
        displayProducts(products);
        return;
    }

    const results = products.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        (product.series && product.series.toLowerCase().includes(term))
    );

    displayProducts(results);
}

// Setup WhatsApp links
function setupWhatsAppLinks() {
    // Support links
    document.querySelectorAll('a[href="#"]').forEach(link => {
        const text = link.textContent.toLowerCase();

        if (text.includes('support') || text.includes('contact') || text.includes('tracking') || text.includes('shipping') || text.includes('returns')) {
            link.href = `https://wa.me/${whatsappNumbers.support}?text=Hello%20GEMCLASCS%20Support,%20I%20need%20assistance%20with:`;
            link.target = '_blank';
        }

        if (text.includes('about') || text.includes('story') || text.includes('careers') || text.includes('wholesale') || text.includes('inquiries')) {
            link.href = `https://wa.me/${whatsappNumbers.about}?text=Hello%20GEMCLASCS,%20I%20want%20to%20know%20more%20about:`;
            link.target = '_blank';
        }
    });
}

// Admin functions
function toggleAdmin() {
    const panel = document.getElementById('adminPanel');
    const btn = document.getElementById('adminToggle');

    if (panel.style.display === 'none' || !panel.style.display) {
        panel.style.display = 'block';
        btn.textContent = 'Exit Admin';
        btn.innerHTML = '<i class="fas fa-times"></i> Exit Admin';
    } else {
        panel.style.display = 'none';
        btn.textContent = 'Admin Mode';
        btn.innerHTML = '<i class="fas fa-cog"></i> Admin Mode';
    }
}

// Add new product
function addProduct() {
    const name = document.getElementById('productName').value;
    const price = document.getElementById('productPrice').value;
    const category = document.getElementById('productCategory').value;

    if (!name || !price || !category) {
        alert('Please fill required fields: Name, Price, Category');
        return;
    }

    const newProduct = {
        id: products.length + 1,
        name: name,
        price: price,
        category: category,
        code: 'GC-' + category.toUpperCase().substr(0, 3) + '-' + (products.length + 1).toString().padStart(3, '0'),
        description: document.getElementById('productDescription').value || 'Premium quality product from GEMCLASCS.',
        series: document.getElementById('productSeries').value || '',
        badge: document.getElementById('productBadge').value || '',
        images: getDefaultImages(category)
    };

    products.push(newProduct);
    displayProducts(products);
    alert('✅ Product added successfully!');

    // Reset form
    resetAdminForm();
}

// Get default images based on category
function getDefaultImages(category) {
    const imageMap = {
        'shorts': ["Hush shorts/001.jpg", "Hush shorts/002.jpg", "Hush shorts/003.jpg", "Hush shorts/004.jpg", "Hush shorts/005.jpg", "Hush shorts/006.jpg"],
        'pants': ["Serenity pants/001.jpg", "Serenity pants/002.jpg", "Serenity pants/003.jpg", "Serenity pants/004.jpg", "Serenity pants/005.jpg", "Serenity pants/006.jpg"],
        'sweatpants': ["Peace sweatpants/001.jpg", "Peace sweatpants/002.jpg", "Peace sweatpants/003.jpg", "Peace sweatpants/004.jpg", "Peace sweatpants/005.jpg", "Peace sweatpants/006.jpg"],
        'sleeveless': ["Stillness sleeveless/001.jpg", "Stillness sleeveless/002.jpg", "Stillness sleeveless/003.jpg", "Stillness sleeveless/004.jpg", "Stillness sleeveless/005.jpg", "Stillness sleeveless/006.jpg"],
        'roundneck': ["Retinence roundneck/001.jpg", "Retinence roundneck/002.jpg", "Retinence roundneck/003.jpg", "Retinence roundneck/004.jpg", "Retinence roundneck/005.jpg", "Retinence roundneck/006.jpg"],
        'caps': ["Caps/001.jpg", "Caps/002.jpg"]
    };

    return imageMap[category] || imageMap['shorts'];
}

// Reset admin form
function resetAdminForm() {
    document.getElementById('productName').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productSeries').value = '';
    document.getElementById('productDescription').value = '';
    document.getElementById('productBadge').value = '';
}

// Setup event listeners
function setupEventListeners() {
    // Search
    document.getElementById('searchBtn').addEventListener('click', searchProducts);
    document.getElementById('searchInput').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') searchProducts();
    });

    // Filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');
            filterProducts(filter);
        });
    });

    // Footer collection links
    document.querySelectorAll('.footer-col a[data-filter]').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const filter = this.getAttribute('data-filter');
            filterProducts(filter);
            document.querySelector('.catalog-controls').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Admin toggle
    document.getElementById('adminToggle').addEventListener('click', toggleAdmin);

    // Add product
    document.getElementById('publishProduct').addEventListener('click', addProduct);

    // Close modal
    document.getElementById('closeModal').addEventListener('click', closeModal);

    // Order now button in modal
    document.getElementById('orderNowBtn').addEventListener('click', function () {
        const productName = document.getElementById('viewerProductName').textContent;
        orderProduct(productName);
    });

    // Subscribe
    document.getElementById('subscribeBtn').addEventListener('click', function () {
        const email = document.getElementById('customerEmail').value;
        if (email.includes('@') && email.includes('.')) {
            alert('🎉 Thank you for subscribing to GEMCLASCS Inner Circle!');
            document.getElementById('customerEmail').value = '';
        } else {
            alert('Please enter a valid email address');
        }
    });

    // Navigation buttons
    document.getElementById('viewCollectionBtn').addEventListener('click', function () {
        document.querySelector('.catalog-controls').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('learnMoreBtn').addEventListener('click', function () {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    });
}

// Make functions global
window.open360Viewer = open360Viewer;
window.closeModal = closeModal;
window.filterProducts = filterProducts;
window.searchProducts = searchProducts;
window.orderProduct = orderProduct;