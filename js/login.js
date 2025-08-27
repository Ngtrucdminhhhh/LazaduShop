import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getDatabase, ref, get, child } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-database.js";
import { getAuth, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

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
const database = getDatabase(app);
const auth = getAuth(app); // Khởi tạo auth
auth.languageCode = "en";

// Đăng nhập người dùng
document.getElementById("login-btn").addEventListener("click", async (event) => {
    event.preventDefault();
    const email = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Lấy tên người dùng từ Realtime Database
        const dbRef = ref(database);
        const snapshot = await get(child(dbRef, `users/${user.uid}`));

        if (snapshot.exists()) {
            const userData = snapshot.val();
            const fullname = userData.fullname; // Lấy tên người dùng
            
            // Lưu thông tin tên người dùng vào localStorage
            localStorage.setItem('fullname', fullname);
            localStorage.setItem('userEmail', user.email); 
            localStorage.setItem('userUID', user.uid); // Lưu UID (ID của người dùng)
            localStorage.setItem('isLoggedIn', 'true'); // Lưu trạng thái đã đăng nhập

            console.log("User has logged in: ", user);
            window.location.href = "home.html"; // Chuyển hướng đến trang chính
        } else {
            console.log("User data not found.");
        }
    } catch (error) {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error("Error Login: ", errorCode, errorMessage);
        alert("Login failed. Please check your login information.");
    }
});

// Đặt lại mật khẩu
const reset = document.getElementById("reset");
reset.addEventListener("click", function (event) {
    event.preventDefault();

    const email = document.getElementById("username").value;
    sendPasswordResetEmail(auth, email)
        .then(() => {
            alert("An email has been sent to reset your password.");
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert("Error: " + errorMessage);
        });
});

// Kiểm tra trạng thái checkbox
$(document).ready(function () {
    $('#terms-checkbox-37').change(function () {
        if ($(this).is(':checked')) {
            $('#login-btn').prop('disabled', false).css('opacity', 1); // Hiển thị nút "Đăng nhập"
        } else {
            $('#login-btn').prop('disabled', true).css('opacity', 0.2); // Ẩn nút "Đăng nhập"
        }
    });
});
