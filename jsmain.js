
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
    
    const products = [
        {
            id: 1,
            name: "Floral Summer Dress",
            price: 49.99,
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
            category: "dresses",
            featured: true
        },
        {
            id: 2,
            name: "Classic White Blouse",
            price: 34.99,
            image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400",
            category: "tops",
            featured: true
        },
        {
            id: 3,
            name: "High-Waisted Jeans",
            price: 59.99,
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400",
            category: "bottoms",
            featured: true
        },
        {
            id: 4,
            name: "Leather Crossbody Bag",
            price: 79.99,
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
            category: "accessories",
            featured: true
        },
        {
            id: 5,
            name: "Elegant Evening Gown",
            price: 129.99,
            image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400",
            category: "dresses",
            featured: false
        },
        {
            id: 6,
            name: "Casual T-Shirt",
            price: 24.99,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
            category: "tops",
            featured: false
        }
    ];
    
    const featuredProductsContainer = document.getElementById('featured-products');
    const cartCount = document.getElementById('cart-count');
    
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    function renderFeaturedProducts() {
        const featuredProducts = products.filter(product => product.featured);
        
        featuredProductsContainer.innerHTML = featuredProducts.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `).join('');
    }
    
    window.addToCart = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        alert('Product added to cart!');
    };
    
    renderFeaturedProducts();
    updateCartCount();
});
