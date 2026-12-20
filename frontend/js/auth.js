
// ========================================
// 1. MENYIMPAN DATA LOGIN
// ========================================

function setLoginData(token, user) {
    localStorage.setItem("token", token);
    localStorage.setItem("role", user.role);
    localStorage.setItem("user", JSON.stringify(user));
}

// ========================================
// 2. MEMPERBARUI NAVBAR
// ========================================

function updateAuthUI() {
    const token = getToken();
    const role = localStorage.getItem("role");

    const loginLink = document.getElementById("login-link");
    const registerLink = document.getElementById("register-link");
    const logoutButton = document.getElementById("logout-button");
    const creatorStudioLink = document.getElementById("creator-studio-link");

    if (token) {
        if (loginLink) loginLink.hidden = true;
        if (registerLink) registerLink.hidden = true;
        if (logoutButton) logoutButton.hidden = false;

        // Hanya akun Creator yang dapat melihat menu ini
        if (creatorStudioLink) {
            creatorStudioLink.hidden = role !== "creator";
        }

    } else {
        if (loginLink) loginLink.hidden = false;
        if (registerLink) registerLink.hidden = false;
        if (logoutButton) logoutButton.hidden = true;
        if (creatorStudioLink) creatorStudioLink.hidden = true;
    }
}

// ========================================
// 3. REGISTER AKUN
// ========================================

const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const errorMessage = document.getElementById("error-message");
        const successMessage = document.getElementById("success-message");
        const button = document.getElementById("register-button");

        errorMessage.textContent = "";
        successMessage.textContent = "";

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const passwordConfirmation =
            document.getElementById("password_confirmation").value;

        if (password !== passwordConfirmation) {
            errorMessage.textContent = "Konfirmasi password tidak cocok.";
            return;
        }

        button.disabled = true;
        button.textContent = "Mendaftarkan...";

        try {
            const result = await apiFetch("/auth/register", {
                method: "POST",
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    password_confirmation: passwordConfirmation
                })
            });

            successMessage.textContent =
                result.message || "Registrasi berhasil! Silakan login.";

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {
            errorMessage.textContent = error.message;

            if (error.errors) {
                errorMessage.textContent += " " +
                    Object.values(error.errors).flat().join(" ");
            }
        } finally {
            button.disabled = false;
            button.textContent = "Register";
        }
    });
}

// ========================================
// 4. LOGOUT AKUN
// ========================================

const logoutButton = document.getElementById("logout-button");

if (logoutButton) {
    logoutButton.addEventListener("click", async function() {
        logoutButton.disabled = true;
        logoutButton.textContent = "Keluar...";

        try {
            if (getToken()) {
                await apiFetch("/auth/logout", {
                    method: "POST"
                });
            }
        } catch (error) {
            console.error("Logout API:", error.message);
        } finally {
            removeToken();
            window.location.href = "login.html";
        }
    });
}

// ========================================
// 5. JALANKAN SAAT HALAMAN DIBUKA
// ========================================

updateAuthUI();
