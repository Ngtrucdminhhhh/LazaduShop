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

let hideChatTimeout;

document.getElementById("buttoncb").addEventListener("click", function() {
    var chatbot = document.getElementById("chatbot");
    chatbot.style.display = "block"; // Hiện thẻ chatbot
    chatbot.setAttribute("intent", "WELCOME"); // Tùy chọn: Đặt lại intent nếu cần

    // Thiết lập lại thời gian ẩn
    resetHideChatTimeout();
});

// Hàm thiết lập thời gian ẩn
function resetHideChatTimeout() {
    clearTimeout(hideChatTimeout);
    hideChatTimeout = setTimeout(function() {
        var chatbot = document.getElementById("chatbot");
        chatbot.style.display = "none"; // Ẩn chatbot sau 5 giây không hoạt động
    }, 5000); // 5000ms = 5 giây
}

// Lắng nghe sự kiện blur trên chatbot
document.getElementById("chatbot").addEventListener("blur", function() {
    resetHideChatTimeout(); // Thiết lập lại thời gian ẩn khi chatbot bị mất tiêu điểm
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