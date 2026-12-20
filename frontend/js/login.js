
const loginForm = document.getElementById("login-form");
const errorMessage = document.getElementById("error-message");
const successMessage = document.getElementById("success-message");
const loginButton = document.getElementById("login-button");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    errorMessage.textContent = "";
    successMessage.textContent = "";

    loginButton.disabled = true;
    loginButton.textContent = "Memproses...";

    try {
        const result = await apiFetch("/auth/login", {
            method: "POST",
            body: JSON.stringify({
                email: document.getElementById("email").value.trim(),
                password: document.getElementById("password").value
            })
        });

        const token = result.access_token;
        const user = result.user;

        if (!token || !user) {
            throw new Error("Data login dari server tidak lengkap.");
        }

        setLoginData(token, user);

        successMessage.textContent = "Login berhasil!";

        if (user.role === "creator") {
            window.location.href = "creator.html";
        } else {
            window.location.href = "index.html";
        }

    } catch (error) {
        errorMessage.textContent = error.message;
    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
});
