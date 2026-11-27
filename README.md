# Portal Informasi dan Pendaftaran Kegiatan Donor Darah Kampus

Aplikasi web *front-end* statis untuk menyajikan informasi lengkap kegiatan donor darah kampus serta mengelola pendaftaran peserta secara interaktif di sisi klien (*client-side*).

## Identitas Mahasiswa
* **Nama:** Dwi Alfian Ferdiansah
* **NIM:** 250040150
* **Kelas:** VA254
* **Variasi Topik:** Kegiatan Donor Darah

## Tautan Proyek & Publikasi
* **Repository GitHub:** https://github.com/dwialfian500/portal-donor-darah-250040150
* **GitHub Pages (Live Demo):** https://dwialfian500.github.io/portal-donor-darah-250040150/

## Deskripsi Proyek
Panitia kegiatan kemanusiaan kampus membutuhkan pusat informasi terpadu agar mahasiswa maupun masyarakat umum mudah mengetahui jadwal donor darah, lokasi kegiatan, syarat calon pendonor, dan alur pendaftaran. Aplikasi ini dibangun menggunakan **HTML5 semantik**, **CSS3 native** (Box Model, Flexbox, Grid, dan tata letak responsif), serta **JavaScript ES6 native** dengan penyimpanan data menggunakan **Web Storage** (`localStorage` dan `sessionStorage`).

## Daftar Fitur Utama
1. **Informasi Kegiatan & Multimedia:**
   * Menampilkan deskripsi acara, jadwal sesi donor darah, lokasi, dan persyaratan medis dasar calon pendonor menggunakan struktur HTML semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`).
   * Dilengkapi ilustrasi grafis kegiatan donor darah serta media edukasi audio panduan persiapan donor darah.
2. **Pendaftaran Peserta Donor Darah (Variasi Khusus NIM 250040150):**
   * Form pendaftaran lengkap (nama lengkap, NIM/NIK, kategori peserta, golongan darah, **pilihan jadwal kedatangan**, nomor WhatsApp/HP, dan email).
   * **Validasi Sisi Klien:** Memeriksa seluruh kolom wajib, format nomor telepon Indonesia, format email, serta menampilkan **pesan validasi yang secara khusus mengingatkan peserta agar memastikan data kontak yang diisi sudah benar** untuk pengiriman konfirmasi antrean.
   * **Penyajian Data Real-Time:** Data peserta yang berhasil mendaftar langsung disimpan ke `localStorage` dan ditampilkan dalam tabel daftar peserta terdaftar lengkap dengan filter jadwal kedatangan.
3. **Login Simulasi & Halaman Dashboard Peserta:**
   * Proses autentikasi disimulasikan secara asinkron menggunakan fungsi `async/await` dan mengembalikan *token dummy*.
   * Status sesi dan *token dummy* disimpan di `sessionStorage`, sementara data profil serta riwayat pendaftaran dibaca dari `localStorage`.
   * Menangani kondisi ketika pengguna belum *login* (menampilkan pesan pembatasan akses ke dashboard peserta) serta menyediakan tombol **Logout** untuk menghapus sesi aktif.

## Petunjuk Menjalankan dan Menggunakan Aplikasi
1. **Melalui GitHub Pages (Online):**
   * Buka tautan: `https://dwialfian500.github.io/portal-donor-darah-250040150/`
2. **Secara Lokal di Komputer:**
   * *Clone* atau unduh *repository* ini ke komputer Anda.
   * Buka folder proyek, lalu buka file `index.html` langsung di browser modern (Chrome, Safari, Firefox, atau Edge) atau jalankan melalui ekstensi *Live Server*.
3. **Alur Penggunaan:**
   * Jelajahi bagian **Informasi Kegiatan** dan **Jadwal & Syarat** untuk melihat detail acara.
   * Isi formulir pada bagian **Pendaftaran Donor Darah**, pilih **Jadwal Kedatangan**, dan pastikan **Nomor WhatsApp & Email** benar sebelum menekan tombol **Daftar Sekarang**.
   * Masuk ke bagian **Portal Peserta (Login)** menggunakan kredensial demo di bawah untuk memeriksa status sesi, token simulasi, dan riwayat pendaftaran, lalu coba fitur **Logout**.

## Kredensial Demo & Catatan Keamanan
Gunakan salah satu akun demo berikut untuk menguji fitur login simulasi:
* **Email:** `peserta.donor@kampus.ac.id` | **Kata Sandi:** `Donor2026!`
* **Email:** `dwialfian@kampus.ac.id` | **Kata Sandi:** `Kampus250040150`

> **Batasan Keamanan Autentikasi Simulasi:**  
> Mekanisme login dan *token dummy* pada proyek ini dibuat semata-mata untuk tujuan pembelajaran pemrograman web sisi klien (*front-end*). Token disimpan di `sessionStorage` tanpa verifikasi *server* maupun tanda tangan kriptografi (seperti JWT asli dari *backend*), sehingga rentan dimodifikasi melalui DevTools atau skrip XSS. Pada aplikasi produksi nyata, autentikasi wajib divalidasi di sisi *server* melalui HTTPS menggunakan cookie `HttpOnly` dan manajemen token yang aman.

## Penjelasan Konsep Web dalam Konteks Aplikasi Ini
1. **Browser:** Perangkat lunak pada perangkat pengguna (seperti Chrome atau Safari) yang bertugas meminta berkas situs, mengurai kode HTML, merender tampilan CSS, dan mengeksekusi logika JavaScript serta Web Storage di sisi pengguna.
2. **Client (Klien):** Sisi pengguna aplikasi (peramban web di laptop atau ponsel) yang berinteraksi langsung dengan antarmuka situs, melakukan validasi form awal, serta mengirim permintaan data.
3. **Server:** Komputer jarak jauh yang menyimpan berkas aplikasi web (dalam proyek ini dilayani oleh server GitHub Pages) dan merespons setiap permintaan dari klien dengan mengirimkan dokumen HTML, CSS, JavaScript, serta aset multimedia.
4. **HTTP / HTTPS:** Protokol komunikasi standar antara *client* dan *server* untuk bertukar sumber daya web. **HTTPS** (*Hypertext Transfer Protocol Secure*) menambahkan lapisan enkripsi TLS/SSL sehingga data yang dikirimkan antara browser pengguna dan GitHub Pages terlindungi dari penyadapan maupun manipulasi pihak ketiga.
5. **DNS (Domain Name System):** Sistem buku telepon internet yang menerjemahkan nama domain yang mudah dibaca manusia (`dwialfian500.github.io`) menjadi alamat IP numerik server tujuan agar browser dapat terhubung ke server hosting yang tepat.
6. **Hosting:** Layanan penyediaan ruang penyimpanan dan infrastruktur server yang selalu terhubung ke internet agar situs web dapat diakses publik kapan saja. Proyek ini menggunakan layanan *static web hosting* gratis dari **GitHub Pages**.
7. **CORS (Cross-Origin Resource Sharing):** Mekanisme keamanan pada browser yang mengatur apakah sebuah halaman web dari suatu *origin* (gabungan protokol, domain, dan port) diizinkan meminta sumber daya dari *origin* lain. Karena proyek ini memuat aset lokal dari *origin* yang sama (`dwialfian500.github.io`), seluruh berkas dimuat tanpa hambatan lintas-origin; apabila kelak terhubung ke API eksternal di domain berbeda, server API tersebut perlu mengirimkan header `Access-Control-Allow-Origin` yang sesuai.


## Skenario & Hasil Pengujian Aplikasi
1. **Validasi Jadwal Kedatangan & Pengingat Data Kontak:** Menguji pengiriman formulir pendaftaran saat jadwal kedatangan belum dipilih atau nomor WhatsApp/email tidak valid/kosong; sistem menampilkan pesan error spesifik dan mengingatkan peserta agar memastikan data kontak benar sebelum mengirim.
2. **Pendaftaran & Penyimpanan ke `localStorage`:** Mengisi data peserta secara lengkap, memilih sesi kedatangan, lalu menekan tombol kirim; nomor antrean otomatis terbentuk, data tampil pada tabel peserta (dan dapat difilter per sesi), serta tersimpan persisten di `localStorage` meskipun halaman di-*refresh*.
3. **Autentikasi Simulasi (`async/await` & `sessionStorage`) & Logout:** Melakukan *login* menggunakan akun demo (`peserta.donor@kampus.ac.id` / `Donor2026!`), memverifikasi token *dummy* tersimpan di `sessionStorage` serta dashboard peserta menampilkan status sesi aktif dan data pendaftaran, lalu menekan **Logout** untuk menghapus sesi dan mengembalikan tampilan ke kondisi sesi belum tersedia.
