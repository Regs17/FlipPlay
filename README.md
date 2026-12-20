# 🎬 FlipPlay – Media Digital

FlipPlay merupakan aplikasi web untuk menampilkan dan mengelola koleksi media digital. Aplikasi ini memiliki dua jenis pengguna, yaitu **User** dan **Creator**, dengan hak akses yang berbeda.

Project ini dikembangkan sebagai bagian dari Demo Modul 6 mata kuliah Pemrograman Web.

## ✨ Fitur Utama

### User
- Registrasi akun.
- Login dan logout.
- Melihat koleksi media digital.
- Melihat informasi media.

### Creator
- Login sebagai Creator.
- Menambahkan media baru.
- Mengubah informasi media.
- Menghapus media.
- Mengunggah poster atau gambar media.

### Sistem
- Autentikasi menggunakan JWT.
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
- PHP 8.3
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
flipplay-modul5/
├── app/
├── bootstrap/
├── config/
├── database/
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
- PHP 8.3 atau versi yang kompatibel.
- Composer.
- MySQL.
- Laragon atau lingkungan server lokal lainnya.
- Visual Studio Code.
- Browser.

## 🚀 Cara Menjalankan Project

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME/flipplay-modul5.git
```

Masuk ke folder project:

```bash
cd flipplay-modul5
```

### 2. Install Dependency Backend

```bash
composer install
```

### 3. Konfigurasi Environment

Salin `.env.example` menjadi `.env`.

```bash
copy .env.example .env
```

Sesuaikan konfigurasi database di file `.env`:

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

Pastikan konfigurasi JWT sudah disiapkan sesuai konfigurasi project.

### 4. Siapkan Database

Buat database dengan nama:

```text
flipplay_db
```

Jalankan migrasi:

```bash
php artisan migrate
```

Jika project menggunakan seeder untuk data awal, jalankan seeder sesuai konfigurasi project.

### 5. Siapkan Penyimpanan Gambar

```bash
php artisan storage:link
```

### 6. Jalankan Backend

```bash
php artisan serve
```

Backend berjalan pada:

```text
http://127.0.0.1:8000
```

### 7. Jalankan Frontend

1. Buka folder `frontend` di Visual Studio Code.
2. Jalankan file `index.html` menggunakan ekstensi Live Server.
3. Pastikan backend Laravel sedang berjalan.
4. Pastikan Base URL API pada `js/api.js` sesuai dengan alamat backend.

Base URL API:

```text
http://127.0.0.1:8000/api
```

## 🔗 API Endpoint

### Authentication

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/auth/register` | Registrasi |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Informasi pengguna |

### Media

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/media` | Menampilkan seluruh media |
| GET | `/api/media/{id}` | Menampilkan detail media |

Operasi tambah, ubah, dan hapus media tersedia melalui endpoint khusus Creator sesuai konfigurasi route backend.

## 🔐 Autentikasi dan Hak Akses

FlipPlay menggunakan JSON Web Token (JWT) untuk autentikasi pengguna.

- User hanya dapat mengakses fitur yang diizinkan untuk role User.
- Creator memiliki akses untuk mengelola koleksi media.
- Endpoint yang dilindungi memerlukan token JWT.
- Sistem menggunakan respons HTTP 401 untuk masalah autentikasi dan HTTP 403 untuk akses yang tidak diizinkan.

## 📤 Upload File

Upload gambar dilakukan menggunakan FormData dari frontend dan diproses oleh backend Laravel.

Gambar disimpan menggunakan Laravel Storage dan dapat diakses melalui URL file yang dikembalikan oleh API.

## 🛡️ Keamanan

- File `.env` tidak boleh diunggah ke repository.
- Gunakan `.env.example` sebagai contoh konfigurasi.
- Jangan membagikan password atau kredensial rahasia.
- Akses fitur dibatasi berdasarkan role pengguna.

## 👨‍💻 Pengembang

**FlipPlay – Demo Modul 6**

Universitas Muhammadiyah Malang  
Program Studi Informatika

