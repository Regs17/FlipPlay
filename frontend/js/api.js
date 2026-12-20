// ========================================
// 1. KONFIGURASI API
// ========================================

const API_BASE_URL = "http://127.0.0.1:8000/api";


// ========================================
// 2. MENGAMBIL TOKEN
// ========================================

function getToken() {
    return localStorage.getItem("token");
}


// ========================================
// 3. MENYIMPAN TOKEN
// ========================================

function saveToken(token) {
    localStorage.setItem("token", token);
}


// ========================================
// 4. MENGHAPUS TOKEN
// ========================================

function removeToken() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
}


// ========================================
// 5. FUNGSI FETCH TERPUSAT
// ========================================

async function apiFetch(endpoint, options = {}) {

    const token = getToken();

    const headers = {
        Accept: "application/json",
        ...options.headers
    };

    // Menambahkan JWT jika tersedia
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    // Content-Type JSON untuk body biasa
    // FormData diatur otomatis oleh browser
    if (
        options.body &&
        !(options.body instanceof FormData)
    ) {
        headers["Content-Type"] = "application/json";
    }

    try {

        const response = await fetch(
            `${API_BASE_URL}${endpoint}`,
            {
                ...options,
                headers
            }
        );

        // Membaca respons server
        const result = await response.json().catch(() => ({}));

        // Token tidak valid atau kedaluwarsa
        if (response.status === 401) {
            throw new Error(
                "Sesi berakhir atau token tidak valid. Silakan login kembali."
            );
        }

        // Tidak memiliki hak akses
        if (response.status === 403) {
            throw new Error(
                "Kamu tidak memiliki izin untuk melakukan tindakan ini."
            );
        }

        // Kesalahan lainnya
        if (!response.ok) {

            const error = new Error(
                result.message || "Terjadi kesalahan pada server."
            );

            error.status = response.status;
            error.errors = result.errors || {};

            throw error;
        }

        return result;

    } catch (error) {

        console.error("API Error:", error.message);

        throw error;
    }
}
