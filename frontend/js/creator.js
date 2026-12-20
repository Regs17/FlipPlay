
// ========================================
// 1. MENGAMBIL ELEMEN HTML
// ========================================

const creatorInfo = document.getElementById("creator-info");
const errorMessage = document.getElementById("error-message");
const successMessage = document.getElementById("success-message");

const mediaForm = document.getElementById("media-form");
const mediaList = document.getElementById("creator-media-list");
const mediaLoading = document.getElementById("media-loading");
const submitButton = document.getElementById("submit-button");

let editingMediaId = null;


// ========================================
// 2. MEMERIKSA AKSES CREATOR
// ========================================

async function checkCreatorAccess() {
    if (!getToken()) {
        window.location.href = "login.html";
        return false;
    }

    try {
        const result = await apiFetch("/auth/me");
        const user = result.user || result.data?.user || result.data || {};

        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("role", user.role || "");

        if (user.role !== "creator") {
            errorMessage.textContent = "Akses hanya untuk Creator.";
            window.location.href = "index.html";
            return false;
        }

        creatorInfo.textContent =
            `Selamat datang, ${user.name}! (${user.email})`;

        return true;

    } catch (error) {
        errorMessage.textContent = error.message;
        removeToken();
        window.location.href = "login.html";
        return false;
    }
}


// ========================================
// 3. MENAMPILKAN KOLEKSI MEDIA
// ========================================

async function loadMedia() {
    mediaLoading.textContent = "Memuat koleksi media...";
    mediaList.innerHTML = "";

    try {
        const result = await apiFetch("/media");
        const media = result.data || [];

        if (media.length === 0) {
            mediaList.textContent = "Belum ada media tersedia.";
            return;
        }

        const baseURL = API_BASE_URL.replace(/\/api\/?$/, "");

        media.forEach(item => {
            const card = document.createElement("div");
            card.className = "media-card";

            // Informasi media
            const title = document.createElement("h3");
            title.textContent = item.title || "Tanpa Judul";

            const details = document.createElement("p");
            details.textContent =
                `${item.category || "-"} | ${item.genre || "-"}`;

            const description = document.createElement("p");
            description.textContent = item.description || "-";

            const rating = document.createElement("p");
            rating.textContent = `Rating: ${item.rating ?? "-"}/10`;

            const type = document.createElement("p");
            type.textContent = `Tipe: ${item.type || "-"}`;

            card.append(title, details, description, rating, type);

            // Informasi episode
            if (item.episode) {
                const episode = document.createElement("p");
                episode.textContent = `Episode: ${item.episode}`;
                card.appendChild(episode);
            }

            // Informasi chapter
            if (item.chapter) {
                const chapter = document.createElement("p");
                chapter.textContent = `Chapter: ${item.chapter}`;
                card.appendChild(chapter);
            }

            // Poster media
            const posterContainer = document.createElement("div");
            posterContainer.className = "poster-placeholder";

            const imageURL = item.poster_url ||
                (item.poster
                    ? `${baseURL}/storage/${item.poster}`
                    : "");

            if (imageURL) {
                const image = document.createElement("img");

                image.src = imageURL;
                image.alt = `Poster ${item.title || "Media"}`;
                image.className = "media-poster";

                image.onerror = function () {
                    posterContainer.textContent = "Poster belum tersedia";
                };

                posterContainer.appendChild(image);

            } else {
                posterContainer.textContent = "Poster belum tersedia";
            }

            card.appendChild(posterContainer);

            // Tombol aksi Creator
            const actions = document.createElement("div");
            actions.className = "media-actions";

            // Tombol Edit
            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.type = "button";
            editButton.className = "btn-edit";

            editButton.addEventListener("click", () => {
                editMedia(item);
            });

            // Tombol Hapus
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Hapus";
            deleteButton.type = "button";
            deleteButton.className = "btn-delete";

            deleteButton.addEventListener("click", () => {
                deleteMedia(item.id);
            });

            actions.append(editButton, deleteButton);
            card.appendChild(actions);

            mediaList.appendChild(card);
        });

    } catch (error) {
        mediaList.textContent = error.message;

    } finally {
        mediaLoading.textContent = "";
    }
}


// ========================================
// 4. MENAMBAHKAN DAN MEMPERBARUI MEDIA
// ========================================

mediaForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    errorMessage.textContent = "";
    successMessage.textContent = "";

    if (!mediaForm.reportValidity()) return;

    submitButton.disabled = true;
    submitButton.textContent =
        editingMediaId ? "Memperbarui..." : "Menyimpan...";

    try {
        const formData = new FormData();

        formData.append(
            "title",
            document.getElementById("title").value.trim()
        );

        formData.append(
            "category",
            document.getElementById("category").value.trim()
        );

        formData.append(
            "genre",
            document.getElementById("genre").value.trim()
        );

        formData.append(
            "description",
            document.getElementById("description").value.trim()
        );

        formData.append(
            "rating",
            document.getElementById("rating").value
        );

        formData.append(
            "type",
            document.getElementById("type").value
        );

        const poster = document.getElementById("poster").files[0];

        if (poster) {
            formData.append("poster", poster);
        }

        const episode = document.getElementById("episode").value;
        const chapter = document.getElementById("chapter").value;

        if (episode) formData.append("episode", episode);
        if (chapter) formData.append("chapter", chapter);

        if (editingMediaId) {
            // Memperbarui media
            formData.append("_method", "PUT");

            await apiFetch(`/creator/media/${editingMediaId}`, {
                method: "POST",
                body: formData
            });

            successMessage.textContent =
                "Media berhasil diperbarui!";

        } else {
            // Menambahkan media baru
            await apiFetch("/creator/media", {
                method: "POST",
                body: formData
            });

            successMessage.textContent =
                "Media berhasil ditambahkan!";
        }

        mediaForm.reset();
        editingMediaId = null;

        await loadMedia();

    } catch (error) {
        let message = error.message;

        if (error.errors) {
            message += " " + Object.values(error.errors).flat().join(" ");
        }

        errorMessage.textContent = message;

    } finally {
        submitButton.disabled = false;
        submitButton.textContent =
            editingMediaId ? "Simpan Perubahan" : "Tambah Media";
    }
});


// ========================================
// 5. EDIT MEDIA
// ========================================

function editMedia(item) {
    editingMediaId = item.id;

    document.getElementById("title").value = item.title || "";
    document.getElementById("category").value = item.category || "";
    document.getElementById("genre").value = item.genre || "";
    document.getElementById("description").value = item.description || "";
    document.getElementById("rating").value = item.rating ?? "";
    document.getElementById("type").value = item.type || "";
    document.getElementById("episode").value = item.episode || "";
    document.getElementById("chapter").value = item.chapter || "";

    submitButton.textContent = "Simpan Perubahan";

    successMessage.textContent =
        `Mengedit media: ${item.title}`;

    errorMessage.textContent = "";

    mediaForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ========================================
// 6. MENGHAPUS MEDIA
// ========================================

async function deleteMedia(id) {
    const confirmation = confirm(
        "Yakin ingin menghapus media ini?"
    );

    if (!confirmation) return;

    errorMessage.textContent = "";
    successMessage.textContent = "";

    try {
        await apiFetch(`/creator/media/${id}`, {
            method: "DELETE"
        });

        successMessage.textContent =
            "Media berhasil dihapus!";

        await loadMedia();

    } catch (error) {
        errorMessage.textContent = error.message;
    }
}


// ========================================
// 7. INISIALISASI DASHBOARD
// ========================================

async function initializeDashboard() {
    const allowed = await checkCreatorAccess();

    if (allowed) {
        await loadMedia();
    }
}

initializeDashboard();
