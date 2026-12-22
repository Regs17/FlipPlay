# 🎬 FlipPlay – Media Digital

FlipPlay merupakan aplikasi web untuk menampilkan dan mengelola koleksi media digital. Aplikasi ini memiliki dua jenis pengguna, yaitu **User** dan **Creator**, dengan hak akses yang berbeda.

- **User:** Pengguna yang dapat melihat daftar media dan detail informasi media.
- **Creator:** Pengguna yang memiliki hak akses untuk melihat, menambahkan, mengubah, dan menghapus data media.

Project ini dikembangkan sebagai bagian dari Demo Modul 6 mata kuliah Praktikum Pemrograman Web, Universitas Muhammadiyah Malang.

## ✨ Fitur Utama

### User
- Registrasi akun.
- Login dan logout.
- Melihat daftar media digital.
- Melihat detail informasi media.
- Mencari media berdasarkan judul.

### Creator
- Login sebagai Creator.
- Melihat daftar media.
- Melihat detail media.
- Menambahkan media baru.
- Mengubah informasi media.
- Menghapus media.
- Mengunggah poster atau gambar media.

### Sistem
- Autentikasi menggunakan JSON Web Token (JWT).
- Pembatasan akses berdasarkan role.
- Integrasi frontend dengan REST API.
- Upload gambar menggunakan FormData.
- Loading state dan error handling.
- Penyimpanan gambar menggunakan Laravel Storage.

## 🛠️ Teknologi yang Digunakan

**Frontend**
- HTML
- CSS
- JavaScript
- Fetch API

**Backend**
- Laravel 12
- PHP 8.2 atau lebih baru
- MySQL
- JWT Authentication
- Laravel Storage

**Tools**
- Visual Studio Code
- Laragon
- Postman
- Git dan GitHub

## 📁 Struktur Project

```text
flipplay-modul6/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/
│   │   ├── Middleware/
│   │   ├── Requests/
│   │   └── Resources/
│   └── Models/
├── bootstrap/
├── config/
├── database/
│   ├── migrations/
│   └── seeders/
├── frontend/
│   ├── CSS/
│   ├── js/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   └── creator.html
├── public/
├── resources/
├── routes/
│   ├── api.php
│   └── web.php
├── storage/
├── tests/
├── .env.example
├── .gitignore
├── artisan
├── composer.json
├── composer.lock
└── README.md
```

## ⚙️ Persyaratan Instalasi

Pastikan perangkat sudah memiliki:
- PHP 8.2 atau lebih baru.
- Composer.
- MySQL.
- Laragon atau lingkungan server lokal lainnya.
- Visual Studio Code.
- Browser.

## 🚀 Cara Menjalankan Project

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME/flipplay-modul6.git
```

Masuk ke folder project:

```bash
cd flipplay-modul6
```

### 2. Install Dependency Backend

```bash
composer install
```

Perintah ini digunakan untuk menginstal seluruh dependency Laravel yang tercantum dalam `composer.json`.

### 3. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`.

Untuk Windows:

```bash
copy .env.example .env
```

Untuk Linux/macOS:

```bash
cp .env.example .env
```

Sesuaikan konfigurasi database pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flipplay_db
DB_USERNAME=root
DB_PASSWORD=
```

Generate application key:

```bash
php artisan key:generate
```

Generate JWT secret:

```bash
php artisan jwt:secret
```

### 4. Siapkan Database

Buat database MySQL dengan nama:

```text
flipplay_db
```

Jalankan migrasi:

```bash
php artisan migrate
```

Perintah tersebut digunakan untuk membuat tabel database sesuai migration yang tersedia pada project.

### 5. Siapkan Penyimpanan Gambar

```bash
php artisan storage:link
```

Perintah ini membuat symbolic link agar file yang disimpan melalui Laravel Storage pada disk `public` dapat diakses melalui folder `public/storage`.

### 6. Jalankan Backend

```bash
php artisan serve
```

Backend berjalan pada alamat:

```text
http://127.0.0.1:8000
```

### 7. Jalankan Frontend

1. Buka folder `frontend` menggunakan Visual Studio Code.
2. Jalankan file `index.html` menggunakan ekstensi Live Server.
3. Pastikan backend Laravel sedang berjalan.
4. Pastikan Base URL API pada `frontend/js/api.js` sesuai dengan alamat backend.

Base URL API:

```text
http://127.0.0.1:8000/api
```

---

## 🔗 API Endpoint

Seluruh endpoint menggunakan prefix `/api`.

### A. Authentication

Digunakan untuk mengelola registrasi, login, logout, dan informasi pengguna.

| Method | Endpoint | Fungsi | Status Berhasil | Hasil Respons |
|---|---|---|---|---|
| POST | `/api/auth/register` | Mendaftarkan akun baru | 201 Created | Pesan registrasi, data user, access token, dan token type |
| POST | `/api/auth/login` | Memvalidasi email dan password | 200 OK | Pesan login, data user, access token, dan token type |
| POST | `/api/auth/logout` | Mengakhiri sesi pengguna | 200 OK | Pesan logout berhasil |
| GET | `/api/auth/me` | Mengambil informasi pengguna yang sedang login | 200 OK | Data user yang sedang login |

**Contoh respons registrasi berhasil (201 Created):**

```json
{
    "message": "User registered successfully",
    "user": {
        "id": 1,
        "name": "Nama Pengguna",
        "email": "user@example.com",
        "role": "user"
    },
    "access_token": "JWT_TOKEN",
    "token_type": "bearer"
}
```

**Contoh respons login gagal (401 Unauthorized):**

```json
{
    "message": "Invalid email or password"
}
```

Keterangan:
- Register membutuhkan `name`, `email`, dan `password`.
- Login membutuhkan `email` dan `password`.
- Logout dan endpoint `/me` membutuhkan JWT.
- Token dikirim melalui header `Authorization: Bearer TOKEN`.

### B. Public Media

Digunakan untuk menampilkan informasi media digital. Endpoint ini dapat diakses tanpa login.

| Method | Endpoint | Fungsi | Status Berhasil | Hasil Respons |
|---|---|---|---|---|
| GET | `/api/media` | Menampilkan seluruh media | 200 OK | Daftar data media dalam format JSON |
| GET | `/api/media/{id}` | Menampilkan detail media berdasarkan ID | 200 OK | Detail informasi media |

**Pencarian media:**

```http
GET /api/media?search=judul
```

Parameter `search` digunakan untuk mencari media berdasarkan judul. Jika parameter tidak diberikan, seluruh media akan ditampilkan.

Data media yang dikembalikan meliputi:
- ID media.
- Judul.
- Kategori.
- Genre.
- Deskripsi.
- Poster dan URL poster.
- Rating.
- Tipe media.
- Episode atau chapter.
- Waktu pembuatan dan pembaruan.

### C. Creator Studio

Digunakan oleh pengguna dengan role `creator` untuk mengelola data media.

Seluruh endpoint pada bagian ini membutuhkan JWT dan hak akses Creator.

| Method | Endpoint | Fungsi | Status Berhasil | Hasil Respons |
|---|---|---|---|---|
| GET | `/api/creator/media` | Menampilkan seluruh media | 200 OK | Daftar data media |
| GET | `/api/creator/media/{id}` | Melihat detail media | 200 OK | Detail informasi media |
| POST | `/api/creator/media` | Menambahkan media baru | 201 Created | Data media yang berhasil dibuat |
| PUT/PATCH | `/api/creator/media/{id}` | Mengubah informasi media | 200 OK | Data media terbaru |
| DELETE | `/api/creator/media/{id}` | Menghapus media | 200 OK | Pesan media berhasil dihapus |

**Data yang diperlukan untuk menambahkan media:**

| Field | Keterangan |
|---|---|
| title | Judul media, wajib dan unik |
| category | Kategori media |
| genre | Genre media |
| description | Deskripsi media |
| poster | File gambar JPG, JPEG, PNG, atau WEBP (opsional) |
| rating | Rating antara 0–10 |
| type | Tipe media: `video` atau `reading` |
| episode | Jumlah episode (opsional) |
| chapter | Jumlah chapter (opsional) |

Jika `release_year` tidak dikirim, backend akan mengisi tahun rilis menggunakan tahun saat ini.

### D. Ringkasan Status HTTP

| Status HTTP | Nama | Keterangan | Contoh Kondisi |
|---|---|---|---|
| 200 | OK | Request berhasil diproses | GET, update, logout, dan delete berhasil |
| 201 | Created | Data baru berhasil dibuat | Registrasi atau penambahan media berhasil |
| 401 | Unauthorized | Autentikasi gagal | Token tidak tersedia atau login gagal |
| 403 | Forbidden | Tidak memiliki hak akses | User mencoba mengakses fitur Creator |
| 404 | Not Found | Data tidak ditemukan | Media dengan ID tertentu tidak tersedia |
| 409 | Conflict | Terjadi konflik data | Data bertentangan dengan aturan aplikasi |
| 422 | Unprocessable Entity | Validasi input gagal | Email sudah digunakan atau input tidak valid |

Catatan: Status HTTP menunjukkan hasil pemrosesan request oleh backend. Status aktual dapat berbeda berdasarkan kondisi request dan implementasi endpoint.

---

## 🔐 Autentikasi dan Hak Akses

FlipPlay menggunakan JSON Web Token (JWT) sebagai mekanisme autentikasi pengguna.

**Alur autentikasi:**

1. Pengguna melakukan login menggunakan email dan password.
2. Backend memvalidasi kredensial pengguna.
3. Jika berhasil, backend mengembalikan access token JWT.
4. Frontend menyimpan token pada Local Storage.
5. Setiap request ke endpoint yang dilindungi mengirimkan token melalui header Authorization.
6. Backend memeriksa token sebelum memproses request.

**Pembagian hak akses:**

| Role | Hak Akses |
|---|---|
| User | Registrasi, login, logout, melihat daftar media, mencari media, dan melihat detail media |
| Creator | Melihat daftar media, melihat detail media, menambahkan media, mengubah informasi media, dan menghapus media |

Endpoint Creator dilindungi menggunakan middleware autentikasi dan pemeriksaan role `creator`.

## 📤 Upload File

Upload gambar dilakukan menggunakan FormData dari frontend dan diproses oleh backend Laravel.

Ketentuan upload:
- Format gambar: JPG, JPEG, PNG, atau WEBP.
- Ukuran maksimal: 2 MB.
- Penyimpanan menggunakan Laravel Storage pada disk `public`.
- File poster disimpan di folder `posters`.

Backend menyediakan `poster_url` untuk mengakses gambar yang telah disimpan.

## 🛡️ Keamanan

- File `.env` tidak boleh diunggah ke repository.
- Gunakan `.env.example` sebagai contoh konfigurasi.
- Jangan membagikan password, JWT secret, atau kredensial database.
- Endpoint yang dilindungi menggunakan autentikasi JWT.
- Hak akses Creator diperiksa menggunakan middleware `CheckRole`.
- Validasi input dilakukan pada backend sebelum data disimpan.

## 👨‍💻 Pengembang

**FlipPlay – Demo Modul 6**

Universitas Muhammadiyah Malang  
Program Studi Informatika
