# Antarmuka Web API Gemini

Aplikasi full-stack yang menyediakan antarmuka web untuk berinteraksi dengan Google Gemini API. Proyek ini memiliki fitur chat, upload file (gambar, dokumen, audio) untuk dianalisis oleh AI.

## Fitur

- Antarmuka chat modern dengan React dan Tailwind CSS v4.
- Backend Node.js/Express untuk menangani permintaan ke Gemini API.
- Upload dan proses input berupa teks, gambar, dokumen, dan audio.
- Pemisahan yang jelas antara lingkungan `client` (frontend) dan `server` (backend).

## Teknologi yang Digunakan

- **Frontend**:
  - React
  - Vite
  - Tailwind CSS v4 (@tailwindcss/vite)
- **Backend**:
  - Node.js
  - Express.js
  - Google GenAI SDK (`@google/genai`)
  - Multer untuk file upload
  - Dotenv untuk manajemen environment

## Panduan Instalasi dan Penggunaan

### 1. Prasyarat

- Node.js (versi 18.x atau lebih tinggi direkomendasikan)
- NPM (biasanya sudah terinstal bersama Node.js)
- API Key dari [Google AI Studio](https://aistudio.google.com/).

### 2. Kloning Repositori

```bash
git clone <URL_REPOSITORI_ANDA>
cd <NAMA_FOLDER_REPOSITORI>
```

### 3. Pengaturan Backend

Backend menangani semua logika dan komunikasi dengan Gemini API.

1.  **Masuk ke direktori server:**

    ```bash
    cd server
    ```

2.  **Install dependensi:**

    ```bash
    npm install
    ```

3.  **Konfigurasi Environment Variable:**
    Buat file bernama `.env` di dalam folder `server/`. File ini akan berisi API key Anda.
    ```bash
    # Di dalam folder server/
    touch .env
    ```
    Isi file `.env` dengan format berikut:
    ```
    GEMINI_API=MASUKKAN_API_KEY_ANDA_DI_SINI
    ```
    Ganti `MASUKKAN_API_KEY_ANDA_DI_SINI` dengan API key yang Anda dapatkan dari Google AI Studio.

### 4. Pengaturan Frontend

Frontend adalah antarmuka pengguna yang dibuat dengan React.

1.  **Masuk ke direktori client:**
    (Jika Anda dari folder `server/`, kembali dulu dengan `cd ..`)

    ```bash
    cd client
    ```

2.  **Install dependensi:**

    ```bash
    npm install
    ```

3.  **(PENTING) Sinkronisasi Port:**
    Backend dikonfigurasi untuk menerima permintaan dari `http://localhost:5173`. Untuk menghindari error CORS, pastikan server Vite Anda juga berjalan di port `5173`.

    Buka file `client/vite.config.js` dan pastikan konfigurasinya seperti ini:

    ```javascript
    import { defineConfig } from "vite";
    import react from "@vitejs/plugin-react";
    import tailwindcss from "@tailwindcss/vite";

    export default defineConfig({
      plugins: [react(), tailwindcss()],
      server: {
        port: 5173, // Pastikan port ini 5173
        open: true,
      },
    });
    ```

### 5. Menjalankan Aplikasi

Anda perlu menjalankan dua terminal terpisah: satu untuk backend dan satu untuk frontend.

1.  **Jalankan Server Backend:**

    ```bash
    # Di dalam terminal 1 (di direktori /server)
    npm start
    ```

    Anda akan melihat pesan `Server ready on http://localhost:3000`.

2.  **Jalankan Aplikasi Frontend:**
    ```bash
    # Di dalam terminal 2 (di direktori /client)
    npm run dev
    ```
    Browser akan otomatis terbuka ke alamat `http://localhost:5173`.

Sekarang aplikasi Anda sudah berjalan dan siap digunakan!
