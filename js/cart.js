import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getDatabase} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-database.js";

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

window.onload = function () {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartDisplay(cart);
};

// Hàm hiển thị thông tin sản phẩm
function displayProduct(product, index, cart) {
    const productContainer = document.getElementById('product-container');

    // Tạo một div mới cho sản phẩm
    const productDiv = document.createElement('div');
    productDiv.classList.add('product-item', 'row'); // Bạn có thể thêm các lớp CSS nếu cần

    productDiv.innerHTML = `
        <div class="col-lg-4">
            <img src="${product.ImagePath}" alt="" class="product-image">
        </div>
        <div class="col-lg-4">
            <p class="title-product">${product.Title}</p>
            <p class="text-body" style="display: inline-flex; align-items: center;">
                ${product.Star} <img src="../image/star.png" style="width: 24px; margin-left: -2px;">
            </p>
            <p class="description-text">${product.Description}</p>
        </div>
        <div class="col-lg-4 delete-product">
            <img src="/image/exit.png" class="exit" style="width: 15px; height: 15px;" data-index="${index}">
            <p class="text-price">${product.Price.toLocaleString()} đ</p>
            <div style="padding-top: 40px; padding-left: 120px;">
                <p class="quantity-control">
                    <i class="fa fa-minus decrease-btn" aria-hidden="true" data-index="${index}"></i>
                    <span class="quantity">${product.quantity}</span>
                    <i class="fa fa-plus increase-btn" aria-hidden="true" data-index="${index}"></i>
                </p>
            </div>
        </div>
    `;

    productContainer.appendChild(productDiv);

    if (index < cart.length - 1) {
        const horizontalLine = document.createElement('div');
        horizontalLine.classList.add('horizontal-line');
        productContainer.appendChild(horizontalLine);
    }

    // Gán sự kiện cho nút tăng số lượng
    const increaseBtn = productDiv.querySelector('.increase-btn');
    const decreaseBtn = productDiv.querySelector('.decrease-btn');
    const quantityDisplay = productDiv.querySelector('.quantity');

    // Thêm sự kiện cho nút tăng
    increaseBtn.addEventListener('click', function () {
        product.quantity++;
        updateCartAfterChange(cart); // Cập nhật giỏ hàng
    });

    // Thêm sự kiện cho nút giảm
    decreaseBtn.addEventListener('click', function () {
        if (product.quantity > 1) { // Đảm bảo số lượng không âm
            product.quantity--;
            updateCartAfterChange(cart); // Cập nhật giỏ hàng
        }
    });

    // Thêm sự kiện cho nút exit
    const exitBtn = productDiv.querySelector('.exit');
    exitBtn.addEventListener('click', function () {
        cart.splice(index, 1); // Xóa sản phẩm khỏi giỏ hàng
        localStorage.setItem('cart', JSON.stringify(cart)); // Cập nhật lại giỏ hàng
        updateCartDisplay(cart); // Cập nhật giao diện giỏ hàng
    });
}

// Hàm cập nhật giỏ hàng sau khi thay đổi số lượng
function updateCartAfterChange(cart) {
    localStorage.setItem('cart', JSON.stringify(cart)); // Cập nhật lại giỏ hàng
    updateCartDisplay(cart); // Cập nhật giao diện giỏ hàng
}

// Hàm cập nhật giao diện giỏ hàng
function updateCartDisplay(cart) {
    const productContainer = document.getElementById('product-container');
    productContainer.innerHTML = ''; // Xóa tất cả sản phẩm trước khi cập nhật

    // Biến để lưu tổng giá
    let totalPrice = 0;

    if (cart.length > 0) {
        cart.forEach((product, index) => {
            displayProduct(product, index, cart); // Hiển thị từng sản phẩm và truyền cart vào
            totalPrice += product.Price * product.quantity; // Tính tổng giá
        });

        // Hiện giỏ hàng và ẩn thông báo
        document.getElementById('cartdetails').style.display = 'block';
        document.getElementById('empty-cart-message').style.display = 'none';

        // Cập nhật tổng giá
        document.getElementById('text-price2').textContent = `${totalPrice.toLocaleString()} đ`;

        // Cập nhật giá trị cho `text-price3`
        document.getElementById('text-price3').textContent = `${totalPrice.toLocaleString()} đ`;

        // Tính điểm thưởng (100 điểm cho mỗi 100,000 VND)
        const rewardPoints = Math.floor(totalPrice / 100000) * 100;
        document.getElementById('reward-points').textContent = `${rewardPoints} points`;

    } else {
        // Ẩn giỏ hàng nếu không có sản phẩm và hiển thị thông báo
        document.getElementById('cartdetails').style.display = 'none';
        document.getElementById('empty-cart-message').style.display = 'block';

        // Đặt tổng giá và điểm thưởng về 0
        document.getElementById('text-price2').textContent = '0 đ';
        document.getElementById('text-price3').textContent = '0 đ';
        document.getElementById('reward-points').textContent = '0 points';
    }
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById('PaymentZalopay').addEventListener('click', function (event) {
        event.preventDefault();
        console.log('ZaloPay button clicked');
        checkCustomerInfo('zalopay');
    });

    document.getElementById('PaymentPaypay').addEventListener('click', function (event) {
        event.preventDefault();
        console.log('PayPay button clicked'); 
        checkCustomerInfo('paypay'); 
    });
});

// Xử lý thanh toán
function checkCustomerInfo(paymentMethod) {
    // Lấy dữ liệu giỏ hàng từ localStorage
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];

    // Kiểm tra xem giỏ hàng có sản phẩm nào không
    if (cartItems.length === 0) {
        alert('Your cart is empty. Please add products before proceeding with payment.');
        return; // Dừng nếu không có sản phẩm
    }

    // Kiểm tra trạng thái đăng nhập
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        alert('Please log in before checking out.'); // Thông báo nếu chưa đăng nhập
        return; // Dừng nếu chưa đăng nhập
    }

    // Lấy giá trị từ các input
    const name = document.querySelector('input[placeholder="Name"]').value;
    const phone = document.querySelector('input[placeholder="Phone number "]').value;
    const city = document.querySelector('input[placeholder="Your City"]').value;
    const district = document.querySelector('input[placeholder="Your District"]').value;
    const ward = document.querySelector('input[placeholder="Your Ward"]').value;
    const street = document.querySelector('input[placeholder="House number, street name"]').value;

    // Lấy radio button (giới tính)
    const genderChecked = document.querySelector('input[name="radio-group"]:checked');

    // Kiểm tra nếu bất kỳ trường nào chưa được điền hoặc không có radio nào được chọn
    if (!name || !phone || !city || !district || !ward || !street || !genderChecked) {
        alert('Please fill in all the customer information fields before proceeding with payment.');
    } else {
        // Nếu tất cả thông tin đã được điền, kiểm tra phương thức thanh toán
        if (paymentMethod === 'zalopay') {
            alert('Proceeding to ZaloPay payment...');
        } else if (paymentMethod === 'paypay') {
            alert('Proceeding to PayPay payment...');
        }
    }
}





// Hàm xử lý nút quay về đầu trang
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