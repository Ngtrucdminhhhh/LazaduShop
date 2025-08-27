import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getDatabase, ref, onValue, get, child } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyCzG9X4yMcADg34osbd_iFh_BhMAiHOuuo",
    authDomain: "chuyendecongnghethongtin.firebaseapp.com",
    databaseURL: "https://chuyendecongnghethongtin-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "chuyendecongnghethongtin",
    storageBucket: "chuyendecongnghethongtin.appspot.com",
    messagingSenderId: "516076729856",
    appId: "1:516076729856:web:3dc07702e13e12a9024ae5",
    measurementId: "G-Y8GM4E3QDH"
};

// Khởi tạo ứng dụng Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app); // Khởi tạo database

// Lấy sản phẩm từ Firebase Realtime Database
function displayProducts() {
    const productsRef = ref(database, 'Foods/');
    onValue(productsRef, (snapshot) => {
        const data = snapshot.val();
        console.log(data); // Kiểm tra dữ liệu
        if (data && Object.keys(data).length > 0) {
            const carouselInner = document.querySelector('.product');
            carouselInner.innerHTML = ''; // Xóa nội dung cũ

            let productHTML = ''; // Chứa các item carousel
            let productGroupHTML = ''; // Chứa nhóm 4 sản phẩm
            let count = 0; // Đếm số lượng sản phẩm trong một nhóm

            // Duyệt qua từng sản phẩm và tạo HTML
            Object.keys(data).forEach((key) => {
                const product = data[key];

                // Kiểm tra nếu sản phẩm là "BestFood"
                if (product.BestFood) {
                    const productItemHTML = `
                        <div class="col-md-3">
                            <div class="card">
                                <div class="card-img">
                                    <img src="${product.ImagePath}" alt="${product.Title}" class="card-img-top">
                                </div>
                                <div class="card-info">
                                    <p class="text-title">${product.Title}</p>
                                    <p class="text-body" style="display: inline-flex; align-items: center;">
                                        ${product.Star} <img src="../image/star.png" style="width: 24px; margin-left: -2px;">
                                    </p>
                                </div>
                                <div class="card-footer">
                                    <span class="text-title">${product.Price.toLocaleString()} đ</span>
                                    <div class="card-button">
                                        <svg class="svg-icon" viewBox="0 0 20 20" data-key="${key}">
                                            <path d="M17.72,5.011H8.026c-0.271,0-0.49,0.219-0.49,0.489c0,0.271,0.219,0.489,0.49,0.489h8.962l-1.979,4.773H6.763L4.935,5.343C4.926,5.316,4.897,5.309,4.884,5.286c-0.011-0.024,0-0.051-0.017-0.074C4.833,5.166,4.025,4.081,2.33,3.908C2.068,3.883,1.822,4.075,1.795,4.344C1.767,4.612,1.962,4.853,2.231,4.88c1.143,0.118,1.703,0.738,1.808,0.866l1.91,5.661c0.066,0.199,0.252,0.333,0.463,0.333h8.924c0.116,0,0.22-0.053,0.308-0.128c0.027-0.023,0.042-0.048,0.063-0.076c0.026-0.034,0.063-0.058,0.08-0.099l2.384-5.75c0.062-0.151,0.046-0.323-0.045-0.458C18.036,5.092,17.883,5.011,17.72,5.011z"></path>
                                            <path d="M8.251,12.386c-1.023,0-1.856,0.834-1.856,1.856s0.833,1.853,1.856,1.853c1.021,0,1.853-0.83,1.853-1.853S9.273,12.386,8.251,12.386z M8.251,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C9.126,14.724,8.733,15.116,8.251,15.116z"></path>
                                            <path d="M13.972,12.386c-1.022,0-1.855,0.834-1.855,1.856s0.833,1.853,1.855,1.853c1.021,0,1.853-0.83,1.853-1.853S14.993,12.386,13.972,12.386z M13.972,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C14.847,14.724,14.454,15.116,13.972,15.116z"></path>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>`;

                    // Gom 4 sản phẩm thành một nhóm
                    productGroupHTML += productItemHTML;
                    count++;

                    // Nếu đã đủ 4 sản phẩm, kết thúc carousel-item
                    if (count === 4) {
                        const activeClass = productHTML === '' ? 'active' : ''; // Đặt class 'active' cho nhóm đầu tiên
                        productHTML += `<div class="carousel-item ${activeClass}"><div class="row">${productGroupHTML}</div></div>`;
                        productGroupHTML = ''; // Reset nhóm
                        count = 0;
                    }
                }
            });

            // Nếu còn sản phẩm chưa đủ 4 cái, thêm vào carousel
            if (count > 0) {
                const activeClass = productHTML === '' ? 'active' : ''; // Đặt class 'active' cho nhóm đầu tiên
                productHTML += `<div class="carousel-item ${activeClass}"><div class="row">${productGroupHTML}</div></div>`;
            }

            // Chèn nội dung vào carousel
            carouselInner.innerHTML = productHTML;

            // Thêm sự kiện click cho các nút sản phẩm
            document.querySelectorAll('.svg-icon').forEach(svgIcon => {
                svgIcon.addEventListener('click', function () {
                    const productKey = this.getAttribute('data-key');
                    viewProductDetail(productKey);
                });
            });

        } else {
            console.error("No data found or empty data");
            const carouselInner = document.querySelector('.product');
            carouselInner.innerHTML = '<p>No products available</p>'; // Thông báo không có sản phẩm
        }
    });
}

function viewProductDetail(productId) {
    const productRef = ref(database, 'Foods/' + productId);
    onValue(productRef, (snapshot) => {
        const productData = snapshot.val();
        if (productData) {
            // Lưu thông tin sản phẩm vào localStorage
            localStorage.setItem('selectedProduct', JSON.stringify(productData));

            // Chuyển hướng sang trang detail.html
            window.location.href = 'detailsp.html';
        } else {
            console.error("Product data not found");
        }
    }, {
        onlyOnce: true // Chỉ lấy dữ liệu một lần
    });
}

// cart 2 
function getProducts() {
    const productsRef = ref(database, 'Foods'); // Sử dụng ref để truy cập database

    // Sử dụng onValue để lấy dữ liệu
    onValue(productsRef, (snapshot) => {
        console.log("Data fetched:", snapshot.val()); // Kiểm tra dữ liệu
        const productList = document.getElementById('productList');
        productList.innerHTML = ''; // Xóa nội dung cũ
        let count = 0; // Đếm số lượng sản phẩm
        const productsArray = []; // Mảng chứa các sản phẩm

        // Duyệt qua từng sản phẩm và thêm vào mảng
        snapshot.forEach((childSnapshot) => {
            const product = childSnapshot.val();
            const key = childSnapshot.key; // Lưu trữ khóa sản phẩm
            productsArray.push({ ...product, key }); // Thêm sản phẩm vào mảng cùng với key
        });

        // Kiểm tra nếu không có sản phẩm
        if (productsArray.length === 0) {
            console.error("No data found or empty data");
            productList.innerHTML = '<p>No products available</p>'; // Thông báo không có sản phẩm
            document.getElementById('productCount').textContent = count; // Cập nhật số lượng sản phẩm
            return; // Dừng hàm nếu không có sản phẩm
        }

        // Xáo trộn mảng sản phẩm để lấy ngẫu nhiên
        productsArray.sort(() => Math.random() - 0.5);

        // Duyệt qua từng sản phẩm trong mảng đã xáo trộn và tạo phần tử HTML
        productsArray.forEach((product) => {
            const productDiv = document.createElement('div');
            productDiv.className = 'col-md-3';
            productDiv.innerHTML = `
                <div class="card">
                    <div class="card-img">
                         <img src="${product.ImagePath}" alt="${product.Title}" class="card-img-top">
                    </div>
                    <div class="card-info">
                        <p class="text-title">${product.Title}</p>
                        <p class="text-body" style="display: inline-flex; align-items: center;">
                            ${product.Star} <img src="../image/star.png" style="width: 24px; margin-left: -2px;">
                        </p>
                    </div>
                    <div class="card-footer">
                        <span class="text-title">${product.Price.toLocaleString()} đ</span>
                        <div class="card-button">
                            <svg class="svg-icon" viewBox="0 0 20 20" data-key="${product.key}">
                                <path d="M17.72,5.011H8.026c-0.271,0-0.49,0.219-0.49,0.489c0,0.271,0.219,0.489,0.49,0.489h8.962l-1.979,4.773H6.763L4.935,5.343C4.926,5.316,4.897,5.309,4.884,5.286c-0.011-0.024,0-0.051-0.017-0.074C4.833,5.166,4.025,4.081,2.33,3.908C2.068,3.883,1.822,4.075,1.795,4.344C1.767,4.612,1.962,4.853,2.231,4.88c1.143,0.118,1.703,0.738,1.808,0.866l1.91,5.661c0.066,0.199,0.252,0.333,0.463,0.333h8.924c0.116,0,0.22-0.053,0.308-0.128c0.027-0.023,0.042-0.048,0.063-0.076c0.026-0.034,0.063-0.058,0.08-0.099l2.384-5.75c0.062-0.151,0.046-0.323-0.045-0.458C18.036,5.092,17.883,5.011,17.72,5.011z"></path>
                                <path d="M8.251,12.386c-1.023,0-1.856,0.834-1.856,1.856s0.833,1.853,1.856,1.853c1.021,0,1.853-0.83,1.853-1.853S9.273,12.386,8.251,12.386z M8.251,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C9.126,14.724,8.733,15.116,8.251,15.116z"></path>
                                <path d="M13.972,12.386c-1.022,0-1.855,0.834-1.855,1.856s0.833,1.853,1.855,1.853c1.021,0,1.853-0.83,1.853-1.853S14.993,12.386,13.972,12.386z M13.972,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C14.847,14.724,14.454,15.116,13.972,15.116z"></path>
                            </svg>
                        </div>
                    </div>
                </div>
            `;
            // Thêm sản phẩm vào danh sách
            productList.appendChild(productDiv);
            count++; // Tăng biến đếm
        });

        // Thêm sự kiện click cho các nút sản phẩm
        document.querySelectorAll('.svg-icon').forEach(svgIcon => {
            svgIcon.addEventListener('click', function () {
                const productKey = this.getAttribute('data-key');
                viewProductDetail(productKey);
            });
        });

        // Cập nhật số lượng sản phẩm
        document.getElementById('productCount').textContent = count;

    }, (error) => {
        console.error("Error fetching products:", error);
    });
}

// selection
document.addEventListener('DOMContentLoaded', function () {
    var categories = document.querySelectorAll('.category-item');

    categories.forEach(function (category) {
        category.addEventListener('click', function () {
            handleCategoryClick(this.id);
        });
    });
});

function handleCategoryClick(categoryId) {
    console.log('Category clicked:', categoryId);

    if (categoryId === "all-items") {
        getProducts();
    } else {
        // Gọi hàm để hiển thị sản phẩm theo danh mục
        const categoryMapping = {
            "microwave": 0, // Lò vi sóng
            "washing-machine": 1, // Máy giặt
            "fan": 2, // Quạt
            "air-conditioner": 3, // Máy lạnh
            "pots-and-pans": 4, // Nồi, chảo
            "tivi": 5, // Tivi
            "hair-dryer": 6, // Máy sấy tóc
            "fridge": 7 // Tủ lạnh
        };

        if (categoryMapping[categoryId] !== undefined) {
            displayProductsByCategory(categoryMapping[categoryId]);
        } else {
            console.log(`No products found for category: ${categoryId}`);
        }
    }
}

// Hàm hiển thị sản phẩm theo danh mục
function displayProductsByCategory(categoryId) {
    const dbRef = ref(getDatabase());
    const productContainer = document.getElementById("productList");
    productContainer.innerHTML = ""; // Xóa nội dung cũ trước khi hiển thị sản phẩm mới

    // Thêm thông báo đang tải
    const loadingMessage = document.createElement('p');
    loadingMessage.textContent = "Loading products...";
    productContainer.appendChild(loadingMessage);

    // Lấy toàn bộ dữ liệu từ "Foods" trên Firebase Realtime Database
    get(child(dbRef, 'Foods')).then((snapshot) => {
        productContainer.innerHTML = ""; // Xóa thông báo đang tải

        if (snapshot.exists()) {
            const products = snapshot.val();

            console.log('Category clicked:', categoryId);

            // Lọc các sản phẩm dựa trên CategoryId
            const filteredProducts = Object.values(products).filter(product => product.CategoryId === categoryId);
            console.log("Filtered Products: ", filteredProducts); // Thêm log để kiểm tra sản phẩm lọc

            // Kiểm tra nếu có sản phẩm sau khi lọc
            if (filteredProducts.length > 0) {
                // Cập nhật phần hiển thị sản phẩm
                filteredProducts.forEach(product => {
                    // Tạo phần tử để hiển thị sản phẩm
                    const productDiv = document.createElement("div");
                    productDiv.classList.add("col-md-3", "product-item");
                    productDiv.innerHTML = `
                        <div class="card">
                            <div class="card-img">
                                <img src="${product.ImagePath}" alt="${product.Title}" class="card-img-top">
                            </div>
                            <div class="card-info">
                                <p class="text-title">${product.Title}</p>
                                <p class="text-body" style="display: inline-flex; align-items: center;">
                                    ${product.Star} <img src="../image/star.png" style="width: 24px; margin-left: -2px;">
                                </p>
                            </div>
                            <div class="card-footer">
                                <span class="text-title">${product.Price.toLocaleString()} đ</span>
                                <div class="card-button">
                                    <svg class="svg-icon" viewBox="0 0 20 20" data-product-title="${product.Title}"> 
                                        <path d="M17.72,5.011H8.026c-0.271,0-0.49,0.219-0.49,0.489c0,0.271,0.219,0.489,0.49,0.489h8.962l-1.979,4.773H6.763L4.935,5.343C4.926,5.316,4.897,5.309,4.884,5.286c-0.011-0.024,0-0.051-0.017-0.074C4.833,5.166,4.025,4.081,2.33,3.908C2.068,3.883,1.822,4.075,1.795,4.344C1.767,4.612,1.962,4.853,2.231,4.88c1.143,0.118,1.703,0.738,1.808,0.866l1.91,5.661c0.066,0.199,0.252,0.333,0.463,0.333h8.924c0.116,0,0.22-0.053,0.308-0.128c0.027-0.023,0.042-0.048,0.063-0.076c0.026-0.034,0.063-0.058,0.08-0.099l2.384-5.75c0.062-0.151,0.046-0.323-0.045-0.458C18.036,5.092,17.883,5.011,17.72,5.011z"></path>
                                        <path d="M8.251,12.386c-1.023,0-1.856,0.834-1.856,1.856s0.833,1.853,1.856,1.853c1.021,0,1.853-0.83,1.853-1.853S9.273,12.386,8.251,12.386z M8.251,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C9.126,14.724,8.733,15.116,8.251,15.116z"></path>
                                        <path d="M13.972,12.386c-1.022,0-1.855,0.834-1.855,1.856s0.833,1.853,1.855,1.853c1.021,0,1.853-0.83,1.853-1.853S14.993,12.386,13.972,12.386z M13.972,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C14.847,14.724,14.454,15.116,13.972,15.116z"></path>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    `;
                    // Thêm sản phẩm vào product-container
                    productContainer.appendChild(productDiv);
                });

                // Cập nhật số lượng sản phẩm
                document.getElementById('productCount').textContent = filteredProducts.length;

                // Thêm sự kiện click cho các nút sản phẩm sau khi thêm chúng vào DOM
                document.querySelectorAll('.svg-icon').forEach(svgIcon => {
                    svgIcon.addEventListener('click', function () {
                        const productTitle = this.getAttribute('data-product-title'); 
                        viewProductDetail1(productTitle); 
                    });
                });

            } else {
                productContainer.innerHTML = `<p class="no-products">No products available in this category.</p>`;
                document.getElementById('productCount').textContent = 0;
            }
        } else {
            productContainer.innerHTML = `<p class="no-products">No data available.</p>`;
            document.getElementById('productCount').textContent = 0;
        }
    }).catch((error) => {
        console.error("Error getting products: ", error);
        const productContainer = document.getElementById("productList");
        productContainer.innerHTML = `<p class="error-message">An error occurred while fetching the data. Please try again later.</p>`;
    });
}

// Hàm xem chi tiết sản phẩm
function viewProductDetail1(productTitle) {
    const dbRef = ref(getDatabase());

    // Lấy toàn bộ sản phẩm từ Firebase để lấy chi tiết sản phẩm
    get(child(dbRef, 'Foods')).then((snapshot) => {
        if (snapshot.exists()) {
            const products = snapshot.val();
            const productDetails = Object.values(products).find(product => product.Title === productTitle);

            if (productDetails) {
                // Chuyển hướng đến trang chi tiết sản phẩm, truyền ProductId trong URL
                window.location.href = `detailsp.html?productId=${productDetails.Title}`; 
            } else {
                console.error("No product found for productTitle:", productTitle);
            }
        } else {
            console.error("No products available.");
        }
    }).catch((error) => {
        console.error("Error getting product details: ", error);
    });
}


// Mũi tên
document.getElementById('prev-arrow').addEventListener('click', function () {
    $('#productSlider').carousel('prev'); // Di chuyển về sản phẩm trước đó
});

document.getElementById('next-arrow').addEventListener('click', function () {
    $('#productSlider').carousel('next'); // Di chuyển tới sản phẩm tiếp theo
});

// Count
function getProductCount() {
    const productsRef = ref(database, 'Foods');

    onValue(productsRef, (snapshot) => {
        // Đếm số lượng sản phẩm
        let count = 0;
        snapshot.forEach(() => {
            count++; // Tăng biến đếm cho mỗi sản phẩm
        });

        // Cập nhật số lượng sản phẩm lên giao diện
        document.getElementById('productCount').textContent = count; // Hiển thị số lượng
    }, (error) => {
        console.error("Error fetching product count:", error);
    });
}

// selection
function filterProducts(selectedPriceRange, selectedStarRating) {
    const [minPrice, maxPrice] = selectedPriceRange.split(" - ").map(price => parseInt(price.replace(/\./g, '').trim()));

    const productsRef = ref(database, 'Foods/');
    onValue(productsRef, (snapshot) => {
        console.log("Data mm:", snapshot.val()); // Kiểm tra dữ liệu
        const productList = document.getElementById('productList');
        productList.innerHTML = ''; // Xóa nội dung cũ
        let count = 0; // Đếm số lượng sản phẩm
        const productsArray = [];

        // Phân tích khoảng đánh giá
        const [minStar, maxStar] = selectedStarRating.split(" - ").map(star => parseInt(star.trim()));

        snapshot.forEach((childSnapshot) => {
            const product = childSnapshot.val();
            const productPrice = product.Price;
            const productStar = parseInt(product.Star); // Chuyển đổi thành số

            // Kiểm tra xem sản phẩm có nằm trong khoảng giá và đánh giá không
            if (productPrice >= minPrice && productPrice <= maxPrice && productStar >= minStar && productStar <= maxStar) {
                productsArray.push({ ...product, key: childSnapshot.key }); // Thêm key sản phẩm
            }
        });

        productsArray.forEach((product) => {
            const productDiv = document.createElement('div');
            productDiv.className = 'col-md-3';
            productDiv.innerHTML = `
                <div class="card">
                    <div class="card-img">
                        <img src="${product.ImagePath}" alt="${product.Title}" class="card-img-top">
                    </div>
                    <div class="card-info">
                        <p class="text-title">${product.Title}</p>
                        <p class="text-body" style="display: inline-flex; align-items: center;">
                            ${product.Star} <img src="../image/star.png" style="width: 24px; margin-left: -2px;">
                        </p>
                    </div>
                    <div class="card-footer">
                        <span class="text-title">${product.Price.toLocaleString()} đ</span>
                        <div class="card-button">
                            <svg class="svg-icon" viewBox="0 0 20 20" data-key="${product.key}">
                                <path d="M17.72,5.011H8.026c-0.271,0-0.49,0.219-0.49,0.489c0,0.271,0.219,0.489,0.49,0.489h8.962l-1.979,4.773H6.763L4.935,5.343C4.926,5.316,4.897,5.309,4.884,5.286c-0.011-0.024,0-0.051-0.017-0.074C4.833,5.166,4.025,4.081,2.33,3.908C2.068,3.883,1.822,4.075,1.795,4.344C1.767,4.612,1.962,4.853,2.231,4.88c1.143,0.118,1.703,0.738,1.808,0.866l1.91,5.661c0.066,0.199,0.252,0.333,0.463,0.333h8.924c0.116,0,0.22-0.053,0.308-0.128c0.027-0.023,0.042-0.048,0.063-0.076c0.026-0.034,0.063-0.058,0.08-0.099l2.384-5.75c0.062-0.151,0.046-0.323-0.045-0.458C18.036,5.092,17.883,5.011,17.72,5.011z"></path>
                                <path d="M8.251,12.386c-1.023,0-1.856,0.834-1.856,1.856s0.833,1.853,1.856,1.853c1.021,0,1.853-0.83,1.853-1.853S9.273,12.386,8.251,12.386z M8.251,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C9.126,14.724,8.733,15.116,8.251,15.116z"></path>
                                <path d="M13.972,12.386c-1.022,0-1.855,0.834-1.855,1.856s0.833,1.853,1.855,1.853c1.021,0,1.853-0.83,1.853-1.853S14.993,12.386,13.972,12.386z M13.972,15.116c-0.484,0-0.877-0.393-0.877-0.874c0-0.484,0.394-0.878,0.877-0.878c0.482,0,0.875,0.394,0.875,0.878C14.847,14.724,14.454,15.116,13.972,15.116z"></path>
                            </svg>
                        </div>
                    </div>
                </div>
            `;
            productList.appendChild(productDiv);
            count++;
        });

        if (productsArray.length === 0) {
            const noProductsDiv = document.createElement('div');
            noProductsDiv.innerHTML = `<p>No products found for the selected filters.</p>`;
            productList.appendChild(noProductsDiv);
        }

        // Thêm sự kiện click cho các nút sản phẩm
        document.querySelectorAll('.svg-icon').forEach(svgIcon => {
            svgIcon.addEventListener('click', function () {
                const productKey = this.getAttribute('data-key');
                viewProductDetail(productKey);
            });
        });

        document.getElementById('productCount').textContent = count;
    }, (error) => {
        console.error("Error fetching products:", error);
    });
}

// Đối tượng chứa các khoảng giá và các đánh giá tương ứng
const subjectObject = {
    "100.000 - 1.000.000": ["1 - 2", "2 - 3", "3 - 5"],
    "1.000.000 - 10.000.000": ["1 - 2", "2 - 3", "3 - 5"],
    "10.000.000 - 50.000.000": ["1 - 2", "2 - 3", "3 - 5"]
};

// Hàm chạy khi trang được tải
window.onload = function () {
    displayProducts();
    getProductCount();
    getProducts();

    var subjectPrice = document.getElementById("price");
    var topicStar = document.getElementById("star");

    // Thêm các tùy chọn khoảng giá vào dropdown
    for (var x in subjectObject) {
        subjectPrice.options[subjectPrice.options.length] = new Option(x, x);
    }

    // Thay đổi khi chọn khoảng giá
    subjectPrice.onchange = function () {
        topicStar.length = 1; // Reset các tùy chọn trong star
        // Thêm các tùy chọn đánh giá tương ứng
        for (var i = 0; i < subjectObject[this.value].length; i++) {
            topicStar.options[topicStar.options.length] = new Option(subjectObject[this.value][i], subjectObject[this.value][i]);
        }
    };

    // Bắt sự kiện cho nút Submit choose
    document.getElementById("buttonsb").onclick = function () {
        const selectedPriceRange = subjectPrice.value; // Lấy khoảng giá đã chọn
        const selectedStarRating = topicStar.value; // Lấy đánh giá đã chọn

        // Kiểm tra xem người dùng đã chọn khoảng giá và đánh giá hay chưa
        if (selectedPriceRange && selectedStarRating) {
            filterProducts(selectedPriceRange, selectedStarRating); // Gọi hàm lọc sản phẩm
        } else {
            alert("Please select both price range and star rating."); // Thông báo lỗi
        }
    };
};


$(document).ready(function () {
    $(window).scroll(function () {
        var scrollThreshold = 2000;

        if ($(this).scrollTop() > scrollThreshold) {
            $('#backtop').fadeIn();
        } else {
            $('#backtop').fadeOut();
        }
    });

    $("#backtop").click(function () {
        $('html, body').animate({
            scrollTop: 0
        }, 100);
    });
});


// Kiểm tra trạng thái người dùng
document.addEventListener("DOMContentLoaded", () => {
    const userIcon = document.getElementById("user-icon");

    if (userIcon) {
        userIcon.addEventListener("click", (event) => {
            event.preventDefault();

            // Kiểm tra trạng thái đăng nhập từ localStorage
            const isLoggedIn = localStorage.getItem('isLoggedIn');

            if (isLoggedIn === 'true') {
                window.location.href = "infordetail.html"; // Chuyển đến trang thông tin chi tiết nếu đã đăng nhập
            } else {
                window.location.href = "login.html"; // Chuyển đến trang đăng nhập nếu chưa đăng nhập
            }
        });
    }
});