
// ========================================
// 1. MENGAMBIL ELEMEN HTML
// ========================================

const mediaList = document.getElementById("media-list");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");


// ========================================
// 2. MENAMPILKAN DAFTAR MEDIA
// ========================================

async function getMedia() {
    loading.textContent = "Memuat koleksi media...";
    loading.style.display = "block";
    errorMessage.textContent = "";
    mediaList.innerHTML = "";

    try {
        const result = await apiFetch("/media");
        const media = result.data || [];

        if (media.length === 0) {
            mediaList.textContent = "Belum ada media tersedia.";
            return;
        }

        media.forEach(item => {
            const card = document.createElement("div");
            card.className = "media-card";

            // ========================================
            // JUDUL
            // ========================================

            const title = document.createElement("h3");
            title.textContent = item.title || "Tanpa Judul";

            // ========================================
            // INFORMASI MEDIA
            // ========================================

            const category = document.createElement("p");
            category.textContent = `Kategori: ${item.category || "-"}`;

            const genre = document.createElement("p");
            genre.textContent = `Genre: ${item.genre || "-"}`;

            const description = document.createElement("p");
            description.textContent =
                item.description || "Tidak ada deskripsi.";

            const rating = document.createElement("p");
            rating.textContent = `Rating: ${item.rating ?? "-"}`;

            const type = document.createElement("p");
            type.textContent = `Tipe: ${item.type || "-"}`;

            // ========================================
            // MENAMBAHKAN INFORMASI KE CARD
            // ========================================

            card.append(
                title,
                category,
                genre,
                description,
                rating,
                type
            );

            // ========================================
            // POSTER DI BAGIAN PALING BAWAH
            // ========================================

            if (item.poster_url) {
                const image = document.createElement("img");

                image.src = item.poster_url;
                image.alt = `Poster ${item.title || "Media"}`;

                image.onerror = function () {
                    this.style.display = "none";
                    console.error(
                        "Gagal memuat poster:",
                        item.poster_url
                    );
                };

                card.appendChild(image);

            } else {
                const placeholder = document.createElement("div");

                placeholder.className = "poster-placeholder";
                placeholder.textContent = "Poster belum tersedia";

                card.appendChild(placeholder);
            }

            // ========================================
            // MENAMPILKAN CARD
            // ========================================

            mediaList.appendChild(card);
        });

    } catch (error) {
        errorMessage.textContent = error.message;

    } finally {
        loading.style.display = "none";
    }
}


// ========================================
// 3. MENJALANKAN FUNGSI
// ========================================

getMedia();
