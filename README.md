# MyAdventures

Portal web sekolah dengan konten yang seluruhnya dapat diubah melalui admin panel berbasis CRUD di browser (localStorage). Tidak memerlukan server tambahan atau instalasi paket karena semua logika berjalan di sisi klien.

## Cara menjalankan
1. Buka `index.html` langsung di browser untuk melihat tampilan publik.
2. Masuk ke `admin.html` untuk mengubah konten. Gunakan kredensial bawaan **admin / admin123**.
3. Semua perubahan tersimpan di `localStorage` browser. Tombol **Reset ke Default** mengembalikan data bawaan.

## Deploy ke Cloudflare Pages
1. Pastikan Anda berada di root repo ini.
2. Jalankan `npm install` (tidak ada dependensi tambahan) lalu `npm run build` untuk membuat folder `dist` yang siap dipublikasikan.
3. Di Cloudflare Pages, set **Build command** ke `npm run build` dan **Build output directory** ke `dist`.
4. Jika menggunakan CLI, cukup jalankan `npx wrangler versions upload` karena `wrangler.toml` sudah menginstruksikan build otomatis ke folder `dist` sebelum mengunggah aset.
5. Jika ingin menjalankan manual tanpa build otomatis, jalankan `npm run build` lalu deploy dengan `npx wrangler versions upload --assets=dist`.
6. Deploy akan menghasilkan situs statis sepenuhnya sehingga admin panel dan tampilan publik dapat berjalan tanpa server khusus.

## Fitur
- Halaman utama menampilkan hero, profil sekolah, program unggulan, berita/pengumuman, testimoni, dan kontak.
- Admin panel menyediakan formulir CRUD untuk profil sekolah, hero & highlight, daftar program, berita/pengumuman, serta testimoni.
- Setiap pembaruan langsung tercermin di halaman publik setelah memuat ulang.
