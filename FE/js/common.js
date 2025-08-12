document.addEventListener("DOMContentLoaded", function () {
    // thông tin người dùng khi trang tải
    fetch('/session', { credentials: 'include' })
        .then(response => response.json())
        .then(data => {
            let userInfo = document.getElementById("user-info");
            let userIconLink = document.querySelector('.user-icon-link');

            if (data.loggedIn) {
                userInfo.innerHTML = `
                    <span>Hi, <span id="username">${data.username}</span></span>
                    <a href="#" id="logout-btn" class="ms-3 text-decoration" style="color: black; text-decoration: none;">Thoát</a>
                `;

                setTimeout(() => {
                    let logoutBtn = document.getElementById("logout-btn");
                    if (logoutBtn) { 
                        logoutBtn.addEventListener("click", function (e) {
                            e.preventDefault();

                            fetch('/logout', { credentials: 'include' })
                                .then(response => {
                                    
                                    if (response.ok) {
                                        window.location.href = '/home';
                                    } else {
                                        console.error("Logout failed with status:", response.status);
                                        userInfo.innerHTML = `
                                            <span style="color: red;">Đăng xuất thất bại. Vui lòng thử lại.</span>
                                            <a href="/html/login.html" class="text-decoration" style="color: black; text-decoration: none;">Đăng Nhập</a>
                                            <span class="mx-2">/</span>
                                            <a href="/html/register.html" class="text-decoration" style="color: black; text-decoration: none;">Đăng Ký</a>
                                        `;
                                        if (userIconLink) {
                                            userIconLink.setAttribute("href", "../html/login.html");
                                        }
                                    }
                                })
                                .catch(err => {
                                    console.error("Lỗi khi đăng xuất:", err);
                                    userInfo.innerHTML = `
                                        <span style="color: red;">Lỗi kết nối. Vui lòng thử lại.</span>
                                        <a href="/html/login.html" class="text-decoration" style="color: black; text-decoration: none;">Đăng Nhập</a>
                                        <span class="mx-2">/</span>
                                        <a href="/html/register.html" class="text-decoration" style="color: black; text-decoration: none;">Đăng Ký</a>
                                    `;
                                    if (userIconLink) {
                                        userIconLink.setAttribute("href", "../html/login.html");
                                    }
                                });
                        });
                    }
                }, 0);
            } else {
                userInfo.innerHTML = `
                    <a href="/html/login.html" class="text-decoration" style="color: black; text-decoration: none;">Đăng Nhập</a>
                    <span class="mx-2">/</span>
                    <a href="/html/register.html" class="text-decoration" style="color: black; text-decoration: none;">Đăng Ký</a>
                `;
                if (userIconLink) {
                    userIconLink.setAttribute("href", "../html/login.html");
                }
            }
        })
        .catch(err => console.error("Lỗi khi kiểm tra session:", err)); 

    fetch("/user-session", { credentials: 'include' })
        .then(res => res.json())
        .then(data => {
            let userIconLink = document.querySelector('.user-icon-link');
            if (!userIconLink) return;

            if (data.loggedIn) {
                if (data.vaitro === "MAVT1") {
                    userIconLink.setAttribute("href", "../html/admin.html");
                } else if (data.vaitro === "MAVT2") {
                    userIconLink.setAttribute("href", "../html/info_members.html");
                }
            } else {
                userIconLink.setAttribute("href", "../html/login.html");
            }
        })
        .catch(err => console.error("Lỗi khi kiểm tra session:", err));
});
