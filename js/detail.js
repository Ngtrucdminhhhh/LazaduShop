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

window.onload = function() {
    displaySimilarProducts();
    displayProductsMight();
    updatePrice();
}

// Lấy thông tin sản phẩm từ localStorage
const selectedProduct = JSON.parse(localStorage.getItem('selectedProduct'));

if (selectedProduct) {
    const productImg = document.getElementById('productImg');
    const title = document.querySelector('.text-title1');
    const star = document.querySelector('.text-body1');
    const price = document.querySelector('.price1');
    const inventory1 = document.querySelector('.text-inventory1'); 
    const inventory2 = document.querySelector('.text-inventory2'); 
    const description = document.querySelector('.text-description1'); 

    // Gán dữ liệu sản phẩm
    productImg.innerHTML = `<img src="${selectedProduct.ImagePath}" alt="${selectedProduct.Title}" style="width: 100%;">`;
    title.textContent = selectedProduct.Title;
    star.innerHTML = `${selectedProduct.Star} <img src="../image/star.png" style="width: 24px; margin-left: -2px;">`;
    price.textContent = `${selectedProduct.Price.toLocaleString()} đ`;

    // Kiểm tra và hiển thị thông tin inventory
    inventory1.innerHTML = `${selectedProduct.TimeValue} <img src="../image/Inventory.png" style="width: 26px; margin-left: 5px; margin-top: 10px">`;
    inventory2.textContent = selectedProduct.TimeValue < 1 ? 'Out of stock' : 'In stock'; 

    description.textContent = selectedProduct.Description; 
} else {
    console.error("No product selected or product data is missing");
}

// Lấy sản phẩm từ Firebase Realtime Database
function displaySimilarProducts() {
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
            let displayedCount = 0; // Đếm số sản phẩm đã hiển thị

            // Duyệt qua từng sản phẩm và tạo HTML
            Object.keys(data).forEach((key) => {
                const product = data[key];

                // Kiểm tra nếu sản phẩm có cùng Id với sản phẩm đã chọn
                if (product.Id !== selectedProduct.Id && product.CategoryId === selectedProduct.CategoryId) {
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
                    displayedCount++; // Tăng số lượng sản phẩm đã hiển thị

                    // Nếu đã đủ 4 sản phẩm, kết thúc carousel-item
                    if (count === 4 || displayedCount === 8) {
                        const activeClass = productHTML === '' ? 'active' : ''; // Đặt class 'active' cho nhóm đầu tiên
                        productHTML += `<div class="carousel-item ${activeClass}"><div class="row">${productGroupHTML}</div></div>`;
                        productGroupHTML = ''; // Reset nhóm
                        count = 0;
                    }

                    // Dừng vòng lặp nếu đã hiển thị đủ 8 sản phẩm
                    if (displayedCount === 8) {
                        return false; // Dừng vòng lặp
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
            carouselInner.innerHTML = '<p>No products available</p>'; 
        }
    });
}

// Lấy sản phẩm từ Firebase Realtime Database
function displayProductsMight() {
    const productsRef = ref(database, 'Foods/');
    onValue(productsRef, (snapshot) => {
        const data = snapshot.val();
        console.log(data); // Kiểm tra dữ liệu
        if (data && Object.keys(data).length > 0) {
            const carouselInner = document.querySelector('.product1');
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
            const carouselInner = document.querySelector('.product1');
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


// Mũi tên
document.getElementById('prev-arrow').addEventListener('click', function () {
    $('#productSlider').carousel('prev'); // Di chuyển về sản phẩm trước đó
});

document.getElementById('next-arrow').addEventListener('click', function () {
    $('#productSlider').carousel('next'); // Di chuyển tới sản phẩm tiếp theo
});

// Mũi tên
document.getElementById('prev-arrow1').addEventListener('click', function () {
    $('#productSlider1').carousel('prev'); // Di chuyển về sản phẩm trước đó
});

document.getElementById('next-arrow1').addEventListener('click', function () {
    $('#productSlider1').carousel('next'); // Di chuyển tới sản phẩm tiếp theo
});

// Số lượng
const priceElement = document.querySelector('.price1');
let quantityElement = document.querySelector('.quantity');

// Kiểm tra và gán giá cho phần tử giá
if (selectedProduct) {
    const price = selectedProduct.Price;
    priceElement.textContent = `${price.toLocaleString()} đ`; // Hiển thị giá mặc định

    // Cập nhật giá khi số lượng thay đổi
    function updatePrice() {
        const quantity = parseInt(quantityElement.textContent, 10);
        const totalPrice = price * quantity; // Tính tổng giá
        priceElement.textContent = `${totalPrice.toLocaleString()} đ`; // Cập nhật giá
    }

    // Thêm sự kiện click cho nút +
    document.getElementById('increase-btn').addEventListener('click', function() {
        let quantity = parseInt(quantityElement.textContent, 10);
        quantity += 1; // Tăng số lượng
        quantityElement.textContent = quantity; // Cập nhật số lượng
        updatePrice(); // Cập nhật giá
    });

    // Thêm sự kiện click cho nút -
    document.getElementById('decrease-btn').addEventListener('click', function() {
        let quantity = parseInt(quantityElement.textContent, 10);
        if (quantity > 1) { // Đảm bảo số lượng không giảm xuống dưới 1
            quantity -= 1; // Giảm số lượng
            quantityElement.textContent = quantity; // Cập nhật số lượng
            updatePrice(); // Cập nhật giá
        }
    });
}

/*      */
document.getElementById('addtocart').addEventListener('click', function() {
    if (selectedProduct) {
        const quantityElement = document.querySelector('.quantity'); // Lấy phần tử số lượng
        const quantity = parseInt(quantityElement.textContent, 10); // Lấy số lượng từ phần tử
        
        // Lưu thông tin sản phẩm vào localStorage
        const cartItem = {
            ...selectedProduct,
            quantity: quantity // Thêm số lượng vào đối tượng sản phẩm
        };

        // Lưu sản phẩm vào localStorage (có thể lưu nhiều sản phẩm)
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push(cartItem);
        localStorage.setItem('cart', JSON.stringify(cart));

        // Chuyển hướng sang trang cart.html
        window.location.href = 'cart.html';
    } else {
        console.error("No product selected or product data is missing");
    }
});


$(document).ready(function () {
    $(window).scroll(function () {
        var scrollThreshold = 400; 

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