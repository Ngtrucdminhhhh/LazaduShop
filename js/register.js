import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { ref, set } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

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
const auth = getAuth(app); // Khởi tạo auth
auth.languageCode = "en";

const submit = document.getElementById("login-btn");

submit.addEventListener("click", async function (event) {
    event.preventDefault();

    // Lấy giá trị email và mật khẩu
    const email = document.querySelector("input[name='email']").value;
    const password = document.querySelector("input[name='password']").value;
    const fullname = document.querySelector("input[name='fullname']").value;

    if (password.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
    }

    try {
        // Kiểm tra xem email đã tồn tại chưa
        const signInMethods = await fetchSignInMethodsForEmail(auth, email);
        if (signInMethods.length > 0) {
            alert("This email has already been used. Please choose a different email.");
            return;
        }

        // Đăng ký bằng email và mật khẩu
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Lưu tên người dùng vào Realtime Database
        await set(ref(database, 'users/' + user.uid), {
            fullname: fullname,
            email: email
        });

        alert("Registration successful: " + user.email);
        window.location.href = "login.html";
    } catch (error) {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert("Error: " + errorMessage);
    }
});
