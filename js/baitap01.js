// Mảng sản phẩm
const products = [
    { id: 1, name: "iPhone 14promax", price: "20.000.000₫"  },
    { id: 2, name: "Samsung Galaxy S23", price: "18.000.000₫"  },
    { id: 3, name: "MacBook Air M2", price: "25.000.000₫"  },
    { id: 4, name: "AirPods Pro", price: "5.000.000₫"  },
    { id: 5, name: "Apple Watch Series 8", price: "8.000.000₫" }
];

// Hiển thị tất cả sản phẩm khi trang được load
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);	
});

// Hàm hiển thị sản phẩm
function displayProducts(productsArray) {
    const container = document.getElementById('productsContainer');
    const errorMessage = document.getElementById('errorMessage');
    
    // Xóa nội dung cũ
    container.innerHTML = '';
    errorMessage.textContent = '';
    
    if (productsArray.length === 0) {
        errorMessage.textContent = 'Không tìm thấy sản phẩm nào!';
        return;
    }
    
    // Tạo HTML cho từng sản phẩm
    productsArray.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product-card';
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${product.price}</p>
        `;
        container.appendChild(productElement);
    });
}

// Hàm tìm kiếm sản phẩm
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        displayProducts(products);
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    
    displayProducts(filteredProducts);
}

// Thêm sự kiện enter để tìm kiếm
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchProducts();
    }
});