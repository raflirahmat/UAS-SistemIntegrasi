# Kuesioner App

Aplikasi kuesioner berbasis Next.js App Router, TypeScript, Prisma, dan PostgreSQL.

## Menjalankan Lokal

1. Install dependency:

   ```bash
   npm install
   ```

2. Salin `.env.example` menjadi `.env.local`, lalu isi semua variable sesuai lingkungan lokal.

3. Jalankan migrasi Prisma:

   ```bash
   npx prisma migrate dev
   ```

4. Jalankan development server:

   ```bash
   npm run dev
   ```

5. Buka `http://localhost:3000`.

## Setup Google OAuth

1. Buka Google Cloud Console.
2. Buat atau pilih project.
3. Aktifkan OAuth consent screen dan isi informasi aplikasi.
4. Buat credential OAuth Client ID dengan tipe Web application.
5. Tambahkan Authorized JavaScript origins:

   ```text
   http://localhost:3000
   ```

6. Tambahkan Authorized redirect URIs:

   ```text
   http://localhost:3000/api/auth/callback/google
   ```

7. Salin Client ID dan Client Secret ke `.env.local`.

Untuk production, ganti origin dan callback URL dengan domain production, misalnya:

```text
https://example.com/api/auth/callback/google
```

## Environment Variables

`DATABASE_URL`: koneksi PostgreSQL untuk Prisma.

`GOOGLE_CLIENT_ID`: Client ID dari OAuth credential Google.

`GOOGLE_CLIENT_SECRET`: Client Secret dari OAuth credential Google.

`AUTH_SECRET`: secret acak minimal 32 byte untuk mengenkripsi session/cookie Auth.js. Buat nilai production yang kuat dan jangan commit credential asli.

`AUTH_URL`: base URL aplikasi. Lokal biasanya `http://localhost:3000`; production gunakan domain HTTPS aplikasi.

`ADMIN_EMAILS`: daftar email Google yang boleh mengakses admin, dipisahkan koma. Contoh: `admin@example.com,owner@example.com`.

## OAuth Admin

Fitur yang ditambahkan:

- NextAuth.js/Auth.js v5 dengan Google Provider.
- Route auth di `/api/auth/[...nextauth]`.
- Halaman `/login` dengan tombol "Login dengan Google" dan pesan error login.
- Proteksi `/admin`: belum login diarahkan ke `/login`, non-admin melihat pesan akses ditolak, admin melihat dashboard plus nama, email, dan tombol logout.
- Proteksi API admin untuk export, summary, dan file submission dengan status `401` atau `403`.

Halaman dan API publik tetap tidak memerlukan login:

- `/`
- `/api/submit`
- `/api/questions`
