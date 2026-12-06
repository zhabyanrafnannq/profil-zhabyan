# Profil HTML + asisten tanya jawab

Satu halaman profil berbahasa Indonesia, plus asisten kecil yang bisa ditanyai soal isi halaman itu. Semuanya jalan tanpa server, tanpa API, dan tanpa koneksi internet.

## Isi folder

| Berkas | Fungsi |
|---|---|
| `index.html` | hasil build, inilah yang dibuka orang. Satu file, sekitar 118 KB karena foto ikut disisipkan. |
| `core.js` | basis data profil (43 catatan) dan mesin pencocok pertanyaan. Tanpa DOM. |
| `template.html` | markup, CSS, dan skrip antarmuka versi gelap, dengan penanda `/*__CORE__*/`. |
| `template-terang.html` | arsip versi terang yang pertama, kalau nanti mau dibandingkan. |
| `build.js` | menyuntik `core.js` ke `template.html`, menulis `index.html`. |
| `test_core.js` | 65 pertanyaan uji beserta jawaban yang diharapkan. |
| `foto.jpg` | foto profil, dipotong 1,45:1 dengan mata di sepertiga atas. |
| `buka.bat` | klik dua kali untuk membuka halaman di browser. |
| `favicon.svg` | logo Z: cincin + Z Georgia bold, warna mint di plat gelap. Vektor, dipakai browser modern. |
| `favicon.ico` | versi raster 16/32/48 untuk browser lama dan Windows. |
| `apple-touch-icon.png` | 180×180 untuk layar utama iOS. |

Jangan menyunting `index.html` langsung. Ubah `core.js` atau `template.html`, lalu jalankan `node build.js`.

## Cara kerja asistennya

Pertanyaan diubah jadi daftar kata, kata imbuhan dan kata umum dibuang, lalu dicocokkan dengan tag tiap catatan. Skor tertinggi menang, dengan syarat melewati ambang 2,0. Kalau tidak ada yang lewat ambang, jawabannya jujur: bagian itu tidak ada di catatan, lalu menawarkan topik yang tersedia.

Konsekuensinya: pertanyaan yang bentuknya sangat jauh dari tag tidak akan terjawab. Untuk menambah cakupan, tambahkan sinonim di array `tags` pada catatan yang bersangkutan, bukan menambah catatan baru untuk hal yang sama.

Asisten ini bukan model bahasa. Tidak ada API, tidak ada data yang keluar dari browser, dan itu dinyatakan di panelnya supaya orang tidak salah sangka.

## Repo otomatis dari GitHub

Halaman menarik daftar repo publik langsung dari GitHub setiap kali dibuka, jadi proyek baru tidak perlu ditambahkan manual.

Alurnya:

1. `fetch("https://api.github.com/users/zhabyanrafnannq/repos?per_page=100&sort=pushed&type=owner")` tanpa token.
2. Hasil disaring: buang repo privat, fork, dan arsip. Repo profil (nama sama dengan username) dihitung di angka tetapi tidak dibuatkan kartu.
3. Setiap repo dicocokkan dengan atribut `data-repo` pada kartu kurasi. Yang belum ada dibuatkan kartu baru dengan gaya yang sama, lalu dihitung sebagai "baru".
4. Angka di strip ringkasan dan baris "Repo" di kartu profil ikut diperbarui, begitu juga status kecil di atas grid.
5. Repo baru juga didaftarkan ke basis data asisten, jadi "tanya apa itu nama-repo" langsung dijawab dari deskripsi GitHub-nya.

Yang perlu diketahui:

- **Cache**: hasil disimpan di `localStorage` dengan kunci `gh-repo-cache-v1` selama 10 menit, supaya tidak memakan kuota API. Tombol "segarkan" memaksa ambil ulang.
- **Kuota**: GitHub membatasi 60 permintaan per jam per alamat IP tanpa token. Dengan cache 10 menit, itu tidak akan tersentuh.
- **Kalau GitHub tidak terjangkau**: halaman memakai cache; kalau cache belum ada, kartu kurasi tetap tampil dan status berubah jadi "memakai data bawaan".
- **Repo privat tidak akan muncul** (memang tidak dikirim API), jadi empat proyek privat tetap dipertahankan sebagai kartu kurasi.
- **Menambah kartu manual**: beri atribut `data-repo="nama-repo"` pada `<article class="proj">` supaya tidak diduplikasi saat tarikan berikutnya.
- Berlaku juga saat dibuka lewat `file://`, karena GitHub mengizinkan CORS untuk endpoint ini.

## Lapisan lanjutan

### Pencarian cepat (command palette)
`Ctrl+K` atau `/` atau tombol **Cari** di header. Satu kotak untuk semua: perintah (ganti tema, buka asisten, segarkan repo, cetak), lompat ke bagian, cari proyek, cari keahlian, dan pertanyaan siap kirim ke asisten. Navigasi `↑` `↓`, buka `Enter`, tutup `Esc`. Pencarian memakai pencocokan berurutan (bukan sekadar substring), jadi "spst" tetap menemukan `spatial-stats-id`.

### Filter proyek
Enam tombol di atas grid: semua, aplikasi, statistik, kaggle, alat, dari github. Kategori dibaca dari label kartu (`01 · aplikasi`), bukan dari daftar manual, jadi kartu baru dari GitHub ikut terklasifikasi. Tombol memakai `aria-pressed` supaya statusnya terbaca pembaca layar.

### Grafik bahasa
Dihitung dari `language` pada respons GitHub API, bukan dari teks kartu. Enam bahasa terbanyak, bar bertingkat. Kalau GitHub tidak terjangkau, grafik disusun dari kata kunci stack kartu kurasi (Python, R, TypeScript, dan seterusnya) supaya panelnya tidak kosong.

### Gaya cetak
`Ctrl+P` menghasilkan CV dua kolom tanpa navigasi, tombol, kursor, atau panel chat. Warna dipaksa hitam-putih, kartu diberi `break-inside: avoid`, dan setiap tautan luar mencetak URL-nya di belakang teks.

### Lain-lain
- **JSON-LD** `schema.org/Person` di `<head>` untuk mesin pencari.
- **Skip link** "Lompat ke isi" sebagai elemen fokus pertama.
- **Seksi aktif** ditandai di navigasi lewat `IntersectionObserver` (rootMargin `-45%/-50%`).
- **Palette** mengelola `aria-hidden` saat buka/tutup, dan daftar hasil berperan `listbox`.

## Deploy ke Cloudflare Pages

Halaman ini satu file statis tanpa build step, jadi paling gampang pakai **wrangler** lewat folder `dist/`.

### Persiapan
```
node build.js                      # hasilkan index.html
mkdir dist && cp index.html dist/  # dist/ = yang diunggah
```
`dist/_headers` berisi header keamanan (CSP, nosniff, frame, referrer, permissions). CSP mengizinkan `script-src 'self' 'unsafe-inline'` karena script-nya inline, dan `connect-src` hanya ke `https://api.github.com`.

### Deploy cepat (preview tanpa akun)
```
npx wrangler deploy --temporary
```
Menghasilkan URL `https://<nama>.<kata>.workers.dev` yang berlaku **60 menit**. Cocok untuk cek cepat, bukan untuk permanen.

### Deploy permanen
```
npx wrangler login
npx wrangler pages project create zhabyanrafnan --production-branch main
npx wrangler pages deploy dist --project-name zhabyanrafnan
```
Hasil: `https://zhabyanrafnan.pages.dev`. Setiap deploy berikutnya cukup ulangi perintah terakhir.

### Deploy via GitHub (otomatis tiap push)
1. Push repo ke GitHub.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Pilih repo, **Build command kosongkan**, **Build output directory: `dist`**.
4. Setelah itu setiap `git push` memicu deploy ulang.

### Catatan
- `_headers` hanya berlaku di Pages/Workers Assets — ikut terverifikasi aktif di deploy uji.
- Router memakai `not_found_handling = "single-page-application"` supaya URL apa pun tetap menyajikan halaman.
- Fetch GitHub tanpa token dibatasi 60 permintaan/jam per IP; cache `localStorage` 10 menit membuat halaman tetap ringan.
- Token Cloudflare **tidak** perlu ditanam di file mana pun — cukup `wrangler login` (tersimpan di profil mesin), atau `CLOUDFLARE_API_TOKEN` untuk CI.

## Mengganti foto

Foto disimpan terpisah sebagai `foto.jpg`, lalu `build.js` menyisipkannya ke `index.html` sebagai data URI supaya hasil akhirnya tetap satu berkas.

1. Siapkan foto baru, potong kira-kira 1,45:1 (lebar berbanding tinggi), minimal 470 px lebarnya.
2. Simpan menimpa `foto.jpg`.
3. Jalankan `node build.js`.
4. Kalau rasio fotonya beda, sesuaikan `width` dan `height` pada `<img>` di `template.html`, atau biarkan dan gambar akan diskalakan mengikuti lebar kartu.

Untuk hasil paling rapi: subjek di tengah, mata sekitar sepertiga dari atas, dan latar tidak terlalu ramai. Foto saat ini memakai potongan 470x324 dengan sedikit penurunan saturasi dan vignette supaya menyatu dengan tema gelap.

## Menambah atau mengubah jawaban

1. Buka `core.js`, cari catatan yang mau diubah (misalnya `id: "nusantara"`).
2. Sunting `a` untuk teks jawaban. Boleh HTML sederhana: `<b>`, `<a href>`, `<i>`.
3. Tambahkan sinonim di `tags` supaya pertanyaan lain ikut cocok, misalnya `"datahub"`, `"gempa"`, `"satu data"`.
4. Kalau menambah catatan baru, tambahkan juga satu kasus uji di `test_core.js`.
5. Jalankan:

```bash
node test_core.js   # harus lulus semua
node build.js       # tulis ulang index.html
```

6. Buka `index.html`, klik tombol Tanya, coba pertanyaan barunya.

## Yang perlu dijaga kalau mengubah isi

- Angka di halaman harus sama dengan angka di repo. Kalau README berubah, ubah juga teks di `core.js` dan kartu proyek di `template.html`.
- Repo privat jangan diberi tautan. Empat proyek di sini privat; kartunya cuma punya tombol tanya.
- Jangan menambah klaim yang tidak ada buktinya. Kalau ragu, buang kalimatnya.

## Menaruh di internet

`index.html` bisa langsung diunggah ke Netlify Drop (tarik berkasnya), GitHub Pages, atau Vercel sebagai situs statis. Tidak ada build step di sisi server, tidak ada variabel lingkungan yang perlu diisi.

Kalau memakai GitHub Pages, cukup taruh `index.html` di branch `gh-pages` atau folder `/docs`.

## Tema gelap dan cerah

Ada dua tema, diatur lewat tombol ikon matahari/bulan di kanan atas bar navigasi.

- Kunjungan pertama mengikuti setelan sistem (`prefers-color-scheme`).
- Pilihan pengguna disimpan di `localStorage` dengan kunci `tema`, jadi tidak berubah saat halaman dibuka lagi.
- Tema dipasang sebelum halaman digambar (skrip kecil di `<head>`), jadi tidak ada kedipan putih saat pindah tema.
- `meta[name="theme-color"]` ikut berubah supaya bilah browser di ponsel menyesuaikan.

Token tema gelap ada di `:root`, tema cerah di `[data-theme="light"]`, dan penyesuaian khusus tema cerah (bayangan, warna tombol, border kartu) ada di blok `/* penyesuaian tema cerah */` tepat sebelum media query. Untuk menambah tema ketiga, buat blok `[data-theme="nama"]` dengan token yang sama, lalu perluas logika `pasangTema()`.

## Gerak

Semua animasi hanya memakai `transform` dan `opacity`, jadi tidak memicu perhitungan ulang tata letak. Hasil ukur layout shift (CLS) di Chrome: 0.

| Gerak | Pemicu | Durasi |
|---|---|---|
| Hero masuk berurutan (label, judul, paragraf, tombol) | saat halaman dimuat | 0,85 s, jeda 0,04–0,4 s |
| Kartu profil masuk | saat halaman dimuat | 0,85 s, jeda 0,32 s |
| Bagian muncul saat digulir | IntersectionObserver | 0,7 s |
| Kartu proyek bergiliran | IntersectionObserver | 0,7 s, selang-seling 0,08 s |
| Angka 514 dan 747 rb menghitung naik | saat strip terlihat | 1,05 s, ease-out |
| Bar atas menyusut 68 → 56 px | gulir > 28 px | 0,28 s |
| Garis mint di bawah judul seksi menggambar | saat seksi terlihat | 0,7 s |
| Latar bergerak (dua cahaya radial) | terus, sangat pelan | 34 s dan 46 s |
| Stempel berputar | terus | 90 s per putaran |
| Pesan chat muncul | tiap balasan | 0,32 s |
| Perpindahan tema | saat tombol tema diklik | 0,34 s |

Aturan yang dipakai: tidak ada gerak yang menghalangi klik, tidak ada animasi yang berulang cepat, dan angka di bawah 50 tidak dihitung karena lompatannya terlalu berisik.

Mode `prefers-reduced-motion: reduce` mematikan semuanya: semua blok langsung terlihat, angka langsung final, lapisan cahaya disembunyikan, stempel berhenti.

Kalau mau mengubah tempo, cari blok `/* gerak */` di `template.html`. Jeda per elemen memakai variabel `--d`, dan durasi ada di masing-masing `animation`.

## Sistem huruf

Hanya tiga keluarga huruf, masing-masing satu peran. Jangan menambah keluarga keempat.

| Peran | Keluarga | Dipakai di |
|---|---|---|
| Bacaan | `--serif` (Iowan Old Style, Palatino, Georgia) | judul, paragraf, isi proyek, keterangan linimasa, pesan chat |
| Label data | `--mono` (ui-monospace) | nomor seksi, tahun, stack, kode, label kartu, catatan kaki |
| Kontrol | `--sans` (system UI) | tombol, navigasi, chip, kolom isian, tautan aksi |

Aturan praktisnya: kalau teksnya dibaca berurutan lebih dari satu baris, pakai serif. Kalau teksnya label pendek berhuruf kapital, mono. Kalau teksnya disentuh (tombol, isian), sans.

Ukuran label mono dijaga di 9–10,5 px, isi serif 15–18 px, judul 21–34 px. Angka di strip ringkasan 27 px supaya tidak berubah jadi pajangan angka raksasa.

Hasil pemeriksaan di browser: seluruh elemen di halaman hanya menghasilkan tiga nilai `font-family` (serif, mono, sans), tidak ada yang menyimpang.

## Logo dan favicon

Logonya huruf Z Georgia bold di dalam cincin tipis: mint `#8fe3c0` di atas plat gelap `#0e1110`. Tiga berkas, tiga tugas.

`favicon.svg` yang utama — vektor, tajam di layar mana pun, dipakai Chrome, Firefox, dan Safari modern. `favicon.ico` berisi tiga resolusi (16/32/48) untuk browser lama. `apple-touch-icon.png` 180 piksel untuk iOS.

Di 16 piksel cincinnya dilepas. Bukan lupa: cincin 1 piksel hancur jadi bintik di grid sekecil itu, sementara Z sendirian tetap terbaca. Jadi ikon kecil cuma Z, ikon besar pakai cincin.

Ketiga berkas ikon disalin ke `dist/` oleh `build.js`, jadi `node build.js` selalu menyiapkan folder deploy dengan lengkap. Di HTML, `favicon.ico` disisipkan sebagai data URI supaya halaman tetap satu berkas saat dibuka lewat `file://`; `favicon.svg` juga data URI; hanya `apple-touch-icon.png` yang dirujuk sebagai berkas, dan hanya dipakai iOS.

Kalau mau mengganti logonya, ubah `favicon.svg` (dan `.ico` serta `.png`-nya), lalu jalankan `node build.js`. Tidak ada yang perlu disentuh di `template.html` selain kalau kamu mengganti data URI-nya juga.

## Catatan anti-slop

Copy halaman diaudit dengan pola dari skill `humanizer` (blader/humanizer), lalu tampilannya diperiksa dengan daftar sepuluh tanda "desain mesin" dari skill `claude-design`.

Tiga perbaikan copy yang dilakukan:

1. "Sebagian besar pekerjaan saya menutup jarak itu" diganti "Pekerjaan saya kebanyakan mengisi bagian itu" (kalimat penutup bernada slogan).
2. "Bagian tersulitnya bukan desain, tapi ..." diganti "Yang paling menyita waktu justru portalnya" (paralelisme negatif).
3. "Termasuk bagian yang jarang diceritakan" diganti "Termasuk pekerjaan yang tidak kelihatan di hasil akhir" (memuji diri sendiri).

Pemeriksaan akhir: tidak ada kata seperti berkomitmen, bersemangat, mendalam, solusi inovatif, menjembatani, di era, atau tidak hanya; tidak ada em dash di dalam paragraf; tidak ada tanda seru; tidak ada emoji.

Skor daftar sepuluh tanda desain mesin: 1 dari 10. Yang tersisa hanya dua pilihan sadar, yaitu latar buram di bar atas (fungsional, karena menempel di atas isi) dan strip empat angka (diberi label dan ukuran 27 px, bukan angka raksasa tanpa konteks).

## Tampilan

Tema gelap arsip-editorial: latar #0e1110 dengan dua lapis gradasi radial dan tekstur grain, aksen mint untuk data dan amber untuk statistika, judul serif, label huruf mono. Bagian kiri tiap seksi memuat nomor dan judul yang menempel saat digulir; kartu proyek pertama dibuat lebar dengan diagram alur sumber data.

Semua warna dan jarak ada di blok `:root` di bagian atas `template.html`. Untuk mengubah aksen, cukup ganti `--mint` atau `--amber`. Untuk membuat versi terang, mulai dari `template-terang.html` atau balik nilai `--bg` dan `--ink`.

## Catatan teknis

- Tidak ada font, ikon, atau pustaka dari CDN. Semua inline, jadi halaman tetap benar saat offline.
- Sudah diuji di Chrome: dua blok skrip lolos `node --check`, tidak ada error runtime, tidak ada scroll horizontal di 1280 px maupun 390 px, animasi muncul saat digulir terpicu 13 dari 13 blok, dan teks ponsel berjarak 20 px dari tepi.
- Panel chat di ponsel jadi satu layar penuh, dengan tombol tutup di kanan atas.
