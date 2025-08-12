document.addEventListener("DOMContentLoaded", () => {
    let loginForm = document.querySelector(".login-form");

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let username = document.getElementById("usernameLogin").value;
        let password = document.getElementById("passwordLogin").value;

        fetch("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ usernameLogin: username, passwordLogin: password })
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    window.location.href = "/home";
                } else {
                    let modal = new bootstrap.Modal(document.getElementById("loginFailModal"));
                    modal.show();
                }
            })
            .catch(error => console.error("Lỗi:", error));
    });
});


