# Library Public API

RESTful API untuk manajemen perpustakaan publik — Capstone Project Bootcamp Neo Telemetri 2026.

API ini menyediakan fitur autentikasi (JWT), manajemen user, kategori buku, buku, dan peminjaman buku, lengkap dengan validasi data dan dokumentasi interaktif via Swagger.

## Fitur

- **Autentikasi**: Register, Login, Refresh Token, Logout (JWT — access token 15 menit, refresh token 7 hari)
- **Manajemen User**: CRUD user dengan role `USER` / `ADMIN` (khusus ADMIN)
- **Manajemen Kategori**: CRUD kategori buku (lihat publik, kelola khusus ADMIN)
- **Manajemen Buku**: CRUD buku dengan relasi ke kategori (lihat publik, kelola khusus ADMIN)
- **Peminjaman Buku**: User dapat membuat peminjaman, ADMIN dapat memantau dan mengelola seluruh data peminjaman
- **Validasi Data**: menggunakan Zod di setiap endpoint input
- **Dokumentasi API**: Swagger / OpenAPI 3.0

## Tech Stack

| Kategori | Teknologi |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| ORM | Prisma |
| Database | MySQL |
| Autentikasi | JWT (jsonwebtoken) |
| Hashing Password | bcrypt |
| Validasi | Zod |
| Dokumentasi API | swagger-jsdoc + swagger-ui-express |
| Testing | Postman |

## Struktur Proyek

```
src/
├── config/         # Konfigurasi Prisma Client & Swagger
├── controllers/    # Logic bisnis tiap entity
├── routes/         # Definisi endpoint + dokumentasi Swagger
├── middlewares/     # Auth (JWT) & validasi (Zod)
├── validations/    # Skema validasi Zod
└── index.js        # Entry point server

prisma/
├── schema.prisma   # Skema database (User, Category, Book, Borrowing)
└── seed.js         # Script seeding data awal
```

## ERD (Entity Relationship Diagram)

![ERD](./ERD%20neo.drawio.png)

## Live Demo

- **Base URL API**: `<isi setelah deploy>`
- **Swagger UI**: `<isi setelah deploy>/api-docs`

## Instalasi & Setup Lokal

### 1. Clone repository

```bash
git clone https://github.com/arsyi-naya/Library-public-api.git
cd Library-public-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Konfigurasi environment variables

Buat file `.env` di root project, sesuaikan dengan `.env.example`:

```env
DATABASE_URL="mysql://user:password@localhost:3306/library_db"
JWT_SECRET="ganti-dengan-secret-key-anda"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_SECRET="ganti-dengan-secret-key-lain"
JWT_REFRESH_EXPIRES_IN="7d"
```

### 4. Migrasi database

```bash
npx prisma migrate dev
```

### 5. Seed data awal (opsional, untuk data demo)

```bash
node prisma/seed.js
```

Akun yang tersedia setelah seeding:

| Role | Email | Password |
|---|---|---|
| ADMIN | cipcipcip@gmail.com | admin123 |
| USER | budi@example.com | user123 |
| USER | siti@example.com | user123 |

### 6. Jalankan server

```bash
npm run dev
```

Server berjalan di `http://localhost:3000`.
Dokumentasi Swagger dapat diakses di `http://localhost:3000/api-docs`.

## Environment Variables

| Variable | Deskripsi |
|---|---|
| `DATABASE_URL` | Connection string MySQL |
| `JWT_SECRET` | Secret key untuk access token |
| `JWT_EXPIRES_IN` | Masa berlaku access token (contoh: `15m`) |
| `JWT_REFRESH_SECRET` | Secret key untuk refresh token |
| `JWT_REFRESH_EXPIRES_IN` | Masa berlaku refresh token (contoh: `7d`) |

## Daftar Endpoint

Dokumentasi lengkap setiap endpoint (request body, response, status code) tersedia di Swagger UI (`/api-docs`). Ringkasan endpoint utama:

### Auth
| Method | Endpoint | Akses |
|---|---|---|
| POST | `/auth/register` | Publik |
| POST | `/auth/login` | Publik |
| POST | `/auth/refresh-token` | Publik |
| POST | `/auth/logout` | Publik |

### Users
| Method | Endpoint | Akses |
|---|---|---|
| GET | `/users` | ADMIN |
| GET | `/users/:id` | ADMIN |
| POST | `/users` | ADMIN |
| PUT | `/users/:id` | ADMIN |
| DELETE | `/users/:id` | ADMIN |

### Categories
| Method | Endpoint | Akses |
|---|---|---|
| GET | `/categories` | Publik |
| GET | `/categories/:id` | Publik |
| POST | `/categories` | ADMIN |
| PUT | `/categories/:id` | ADMIN |
| DELETE | `/categories/:id` | ADMIN |

### Books
| Method | Endpoint | Akses |
|---|---|---|
| GET | `/books` | Publik |
| GET | `/books/:id` | Publik |
| POST | `/books` | ADMIN |
| PUT | `/books/:id` | ADMIN |
| DELETE | `/books/:id` | ADMIN |

### Borrowings
| Method | Endpoint | Akses |
|---|---|---|
| GET | `/borrowings` | ADMIN |
| GET | `/borrowings/:id` | ADMIN |
| POST | `/borrowings` | User terautentikasi |
| PUT | `/borrowings/:id` | ADMIN |
| DELETE | `/borrowings/:id` | ADMIN |

## Catatan Pengembangan

Beberapa hal yang sengaja disederhanakan (di luar scope rubrik wajib) karena keterbatasan waktu pengerjaan:
- Tidak ada pengurangan stok buku otomatis saat peminjaman dibuat
- Tidak ada validasi keberadaan `userId`/`bookId` di endpoint peminjaman (mengandalkan foreign key constraint database)
- Belum ada pagination/filtering pada endpoint list

## Author

Arsyifa — Capstone Project Bootcamp Neo Telemetri 2026
