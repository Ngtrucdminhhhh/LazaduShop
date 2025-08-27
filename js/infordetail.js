import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getAuth, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCzG9X4yMcADg34osbd_iFh_BhMAiHOuuo",
    authDomain: "chuyendecongnghethongtin.firebaseapp.com",
    databaseURL: "https://chuyendecongnghethongtin-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "chuyendecongnghethonghethongtin",
    storageBucket: "chuyendecongnghethongtin.appspot.com",
    messagingSenderId: "516076729856",
    appId: "1:516076729856:web:3dc07702e13e12a9024ae5",
    measurementId: "G-Y8GM4E3QDH"
};

// Khởi tạo ứng dụng Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // Khởi tạo auth
auth.languageCode = "en";

// Giả sử bạn đã lưu thông tin người dùng trong localStorage khi đăng nhập
const userName = localStorage.getItem('fullname'); // Tên người dùng
const userEmail = localStorage.getItem('userEmail'); // Email đăng nhập

document.getElementById('user-name').innerText = userName;
document.getElementById('user-email').innerText = userEmail;

// Tạo số điểm thưởng ngẫu nhiên từ 1 đến 1.000.000
const randomRewardPoints = Math.floor(Math.random() * 1000000) + 1;
document.getElementById('reward-points').innerText = randomRewardPoints;

// Hiển thị thông tin cá nhân mặc định
document.getElementById('personal-info').style.display = 'block'; // Hiển thị thông tin cá nhân
document.getElementById('account-info').style.display = 'none'; // Ẩn thông tin tài khoản nếu có

// Sự kiện click cho "Personal Information"
document.getElementById('personalinfot').addEventListener('click', function() {
    document.getElementById('personal-info').style.display = 'block'; // Hiển thị thông tin cá nhân
    document.getElementById('account-info').style.display = 'none'; // Ẩn thông tin tài khoản
});

// Sự kiện click cho "Personal Account"
document.getElementById('account').addEventListener('click', function() {
    document.getElementById('account-info').style.display = 'block'; // Hiển thị thông tin tài khoản
    document.getElementById('personal-info').style.display = 'none'; // Ẩn thông tin cá nhân
});

// Sự kiện click cho "Log Out"
document.getElementById('logout').addEventListener('click', function() {
    // Xóa thông tin người dùng khỏi localStorage
    localStorage.removeItem('fullname');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('password');
    localStorage.removeItem('userUID');
    localStorage.setItem('isLoggedIn', 'false');
    
    // Chuyển hướng đến trang đăng nhập
    window.location.href = "login.html"; // Hoặc bất kỳ trang nào bạn muốn
});

// Đặt lại mật khẩu
const reset = document.getElementById("forgetpassword");
reset.addEventListener("click", function(event) {
    event.preventDefault();

    // Lấy email từ localStorage
    const email = userEmail; // Lấy email từ localStorage

    // Kiểm tra xem email có tồn tại không
    if (email) {
        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert("An email has been sent to reset your password.");
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert("Lỗi: " + errorMessage);
            });
    } else {
        alert("Login email not found.");
    }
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

document.getElementById('arrow-exit').addEventListener('click', function() {
    window.history.back(); // Quay lại trang trước đó
});