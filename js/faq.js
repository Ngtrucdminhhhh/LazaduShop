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