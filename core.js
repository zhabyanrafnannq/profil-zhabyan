/* core.js — basis data profil + mesin pencocokan pertanyaan.
   Tanpa DOM, tanpa jaringan. Dipakai di browser (inline) dan di Node (tes). */

const KB = [
  {
    id: "sapaan",
    q: "Halo",
    tags: ["halo", "hai", "hi", "pagi", "siang", "malam", "assalam", "permisi", "tes", "test", "mulai"],
    a: `Halo. Saya bisa menjawab soal proyek, keahlian teknis, kuliah, kompetisi, dan karya yang tercatat di halaman ini. Mau mulai dari proyek, atau dari keahlian?`
  },
  {
    id: "identitas",
    q: "Zhabyan itu siapa?",
    tags: ["siapa zhabyan", "profil", "profilnya", "profil saya", "tentang", "biodata", "nama lengkap", "zhabyan", "byan", "perkenalan", "dirimu"],
    a: `Zhabyan Rafnan Nur Qohharsya, mahasiswa Program Studi Statistika dan Sains Data, FMIPA Universitas Negeri Semarang. Sebagian besar pekerjaannya berputar di data publik Indonesia: gempa BMKG, katalog Satu Data, statistik daerah BPS, dan anggaran daerah dari DJPK. Kode dan proyeknya ada di <a href="https://github.com/zhabyanrafnannq" target="_blank" rel="noopener">github.com/zhabyanrafnannq</a>.`
  },
  {
    id: "kampus",
    q: "Kuliah di mana?",
    tags: ["kuliah", "kampus", "unnes", "universitas", "prodi", "jurusan", "studi", "nim", "fakultas", "semester"],
    a: `Di Universitas Negeri Semarang, Program Studi Statistika dan Sains Data, Fakultas Matematika dan Ilmu Pengetahuan Alam. NIM 2504220028. Prodi ini yang membuat banyak proyeknya berhenti di pertanyaan yang sama: data resmi ini sebenarnya bisa bilang apa.`
  },
  {
    id: "domisili",
    q: "Tinggal di mana?",
    tags: ["tinggal", "domisili", "asal", "rumah", "alamat", "kota", "semarang", "tuntang"],
    a: `Kuliah di Semarang, domisili di kawasan Tuntang, Kabupaten Semarang. Alamat lengkap dan nomor telepon tidak dipasang di halaman publik ini; untuk keperluan resmi bisa diminta langsung.`
  },
  {
    id: "bahasa",
    q: "Pakai bahasa pemrograman apa?",
    tags: ["bahasa pemrograman", "programming", "stack", "teknologi", "tools", "perkakas", "software", "aplikasi apa"],
    a: `Python untuk analisis dan aplikasi Streamlit, R untuk laporan R Markdown, TypeScript dan JavaScript untuk antarmuka Next.js, SQL untuk MySQL, dan C++ sebatas tugas kuliah. Untuk perhitungan statistik klasik juga memakai SPSS.`
  },
  {
    id: "python",
    q: "Python-nya sampai mana?",
    tags: ["python", "pandas", "numpy", "scikit", "statsmodels", "streamlit", "matplotlib", "analisis data python"],
    a: `Python dipakai harian: pandas untuk wrangling, statsmodels untuk regresi dan uji, scikit-learn untuk model, matplotlib untuk grafik, Streamlit untuk aplikasi. Bagian yang paling sering menyita waktu justru bukan modeling, tapi membersihkan payload API yang formatnya berubah dan memastikan hasil kosong tidak ikut tersimpan di cache.`
  },
  {
    id: "r",
    q: "Bisa R?",
    tags: ["r", "rstudio", "rmarkdown", "r markdown", "rmd", "laporan r"],
    a: `Bisa. R dipakai untuk analisis dan terutama untuk laporan: R Markdown dijalankan sehingga kode, output, dan narasi jadi satu dokumen Word atau PDF, dan versi .Rmd maupun .tex-nya ikut disimpan. Laporan praktikum komputasi statistika disusun dengan cara ini.`
  },
  {
    id: "web",
    q: "Bisa bikin website?",
    tags: ["web", "website", "frontend", "nextjs", "react", "typescript", "javascript", "html", "css", "tailwind", "pwa"],
    a: `Bisa. Nusantara DataHub dibangun dengan Next.js 15, TypeScript, Tailwind, dan Leaflet untuk peta, lengkap dengan PWA. Untuk alat kecil yang harus jalan tanpa internet, dia lebih suka satu file HTML tanpa build step, seperti StatKit.`
  },
  {
    id: "metode",
    q: "Statistika apa saja yang pernah dipakai?",
    tags: ["metode", "statistika", "uji hipotesis", "anova", "khi kuadrat", "chi square", "regresi", "uji t", "asumsi", "control chart", "klaster", "clustering", "deret waktu", "time series"],
    a: `Uji hipotesis (uji-t berpasangan, ANOVA, khi-kuadrat), uji asumsi, control chart, regresi, analisis klaster, pemodelan deret waktu dengan Random Forest, Hukum Benford, dan statistika spasial lewat Moran's I, LISA, serta regresi spasial. Semuanya pernah dipakai di proyek atau laporan yang ada di repositori, bukan cuma di kelas.`
  },
  {
    id: "daftar-proyek",
    q: "Proyeknya apa saja?",
    tags: ["proyek", "project", "repo", "repositori", "portofolio", "karya", "github", "apa saja yang dibuat", "hasil kerja", "project", "portfolio", "project apa saja"],
    a: `Ada sepuluh proyek kurasi di halaman ini, ditambah repo publik terbaru yang ditarik langsung dari GitHub saat halaman dibuka. Yang paling besar: <b>Nusantara DataHub</b> (dashboard data publik, Next.js), <b>spatial-stats-id</b> (analisis spasial 514 kabupaten/kota), <b>benford-apbd</b> (audit digit APBD dan dana desa), <b>korpus-skripsi-statistika</b> (panen metadata 11 repositori kampus), dua proyek Kaggle, dashboard kehadiran sekolah NYC, dashboard bike sharing, dan StatKit. Tautan repo publiknya ada di <a href="https://github.com/zhabyanrafnannq" target="_blank" rel="noopener">GitHub</a>; empat proyek kurasi bersifat privat dan tidak dipasang tautannya.`
  },
  {
    id: "nusantara",
    q: "Ceritakan soal Nusantara DataHub",
    tags: ["nusantara", "datahub", "data hub", "satu data", "bmkg", "gempa", "cuaca", "open-meteo", "katalog", "glosarium", "netlify", "dashboard data publik"],
    a: `Satu dashboard untuk empat sumber data pemerintah: gempa BMKG dengan analitik 90 hari, katalog Satu Data Indonesia (sekitar 747 ribu dataset, dengan filter facet dan ekspor CSV), prakiraan cuaca Open-Meteo untuk seluruh kota dan kabupaten, serta glosarium 46 istilah statistik. Yang paling menyita waktu justru portal datanya: kadang membalas HTTP 200 tapi isinya halaman kosong, dan hasil seperti itu harus dibedakan dari "memang tidak ada data" sebelum diulang atau disimpan. Semua permintaan lewat proxy server dengan cache ber-TTL dan single-flight, dan ada 12 unit test yang jalan tanpa jaringan. <a href="https://nusantara-datahub.netlify.app" target="_blank" rel="noopener">Buka demonya</a>.`
  },
  {
    id: "benford",
    q: "Apa itu benford-apbd?",
    tags: ["benford", "apbd", "dana desa", "anggaran", "djpk", "audit", "fraud", "digit", "kemenkeu", "korupsi"],
    a: `Uji Hukum Benford untuk anggaran daerah. Proyek ini mengunduh data APBD dan dana desa dari portal DJPK Kemenkeu, menguji sebaran digit pertama, lalu memberi peringkat daerah yang pola digitnya paling menyimpang. Hasilnya disajikan sebagai laporan dan dashboard Streamlit. Sifatnya penyaringan awal untuk melihat daerah mana yang layak diperiksa lebih jauh, bukan tuduhan.`
  },
  {
    id: "spatial",
    q: "Apa itu spatial-stats-id?",
    tags: ["spasial", "spatial", "moran", "lisa", "peta", "kemiskinan", "stunting", "wilayah", "kabupaten", "sig", "geospasial"],
    a: `Analisis spasial untuk 514 kabupaten dan kota: Moran's I untuk melihat autokorelasi, klaster LISA untuk menemukan wilayah yang berkumpul dengan nilai serupa, dan regresi spasial untuk kemiskinan serta stunting. Datanya BPS 2022 dan SSGI 2022, geometri wilayahnya diturunkan dari BIG, dan hasilnya bisa dijelajahi lewat Streamlit.`
  },
  {
    id: "korpus",
    q: "Apa itu korpus-skripsi-statistika?",
    tags: ["korpus", "skripsi", "oai", "oai-pmh", "repositori kampus", "judul skripsi", "metadata", "sqlite", "harvest", "tren topik", "co-occurrence"],
    a: `Proyek panen metadata skripsi statistika dari 11 repositori kampus memakai OAI-PMH, protokol resmi yang menyediakan XML terstruktur dengan resumption token, jadi tidak perlu membongkar HTML. Datanya masuk ke SQLite secara inkremental, lalu dianalisis untuk tren topik, jaringan kata kunci yang sering muncul bersamaan, dan indeks kemiripan judul antar kampus. Beberapa kampus membalas 403 karena WAF, dan itu dibiarkan, bukan dipaksa.`
  },
  {
    id: "nfl",
    q: "Ceritakan proyek NFL-nya",
    tags: ["nfl", "big data bowl", "bdb", "yac", "receiver", "sepak bola amerika", "tracking", "kinematika", "gauntlet", "kaggle nfl"],
    a: `Ikut NFL Big Data Bowl 2027 jalur University Track. Yang dibangun adalah indeks kinematika dari drill Gauntlet berkecepatan 10 Hz untuk memprediksi tambahan YAC seorang receiver. Korelasinya 0,43 setelah disesuaikan urutan draft, dan indeks ini masih memberi sinyal untuk pemain yang memilih tidak ikut uji 3-cone atau shuttle.`
  },
  {
    id: "ntl",
    q: "Apa itu Name That LLM?",
    tags: ["name that llm", "llm", "tebak model", "balanced accuracy", "klasifikasi teks", "18 model", "kaggle llm"],
    a: `Kompetisi Kaggle untuk menebak tulisan 18 model bahasa berasal dari model yang mana. Metriknya balanced accuracy, dan kompetisinya berbasis kode sehingga seluruh pipeline harus jalan di dalam notebook. Bagian sulitnya bukan menebak model yang gayanya khas, tapi memisahkan model satu keluarga yang menulis dengan pola hampir sama.`
  },
  {
    id: "nyc",
    q: "Proyek dashboard NYC itu apa?",
    tags: ["nyc", "new york", "kehadiran", "sekolah", "attendance", "277", "big data", "borough", "tugas kelompok"],
    a: `Dashboard kehadiran siswa sekolah negeri New York 2018–2019 dari 277 ribu baris data NYC Open Data: tren bulanan, perbedaan antar borough, deteksi hari yang tidak normal, dan peringkat sekolah. Proyek kelompok mata kuliah Big Data dan Basis Data, dikerjakan tim Kelompok 07 dengan Streamlit.`
  },
  {
    id: "bike",
    q: "Dashboard bike sharing itu tugas apa?",
    tags: ["bike", "sepeda", "bike sharing", "dicoding", "submission", "tugas dicoding", "analisis data dicoding"],
    a: `Submission kelas analisis data Dicoding: pola permintaan sewa sepeda 2011–2012 berdasarkan jam dan cuaca, ditambah analisis klaster manual tanpa library clustering. Struktur notebooknya mengikuti template penilaian: pertanyaan bisnis, wrangling, EDA, visualisasi, lalu kesimpulan.`
  },
  {
    id: "statkit",
    q: "StatKit itu apa?",
    tags: ["statkit", "kalkulator", "offline", "pwa kalkulator", "satu file", "tanpa internet"],
    a: `Kalkulator statistik satu file HTML sekitar 58 KB yang jalan tanpa internet: statistik deskriptif, uji-t, khi-kuadrat, ANOVA, regresi, plus tabel distribusi t, z, F, dan χ². Mesin hitungnya dipisah di core.js, disuntik ke template saat build, lalu diuji di Node. Bisa dipasang ke home screen sebagai PWA.`
  },
  {
    id: "cv",
    q: "Proyek computer vision-nya apa saja?",
    tags: ["computer vision", "opencv", "mediapipe", "bisindo", "isyarat", "kantuk", "wajah", "ekspresi", "webcam", "haar", "ear"],
    a: `Empat proyek yang semuanya jalan di CPU laptop kelas bawah (i3 generasi 12, RAM 8 GB), tanpa TensorFlow atau PyTorch: penerjemah isyarat BISINDO ke teks, deteksi kantuk berbasis Eye Aspect Ratio dari Face Landmarker, pengenalan ekspresi wajah, dan deteksi wajah dengan Haar Cascade. Batasannya jelas: ini pendekatan geometri dan model siap pakai, bukan model yang dilatih sendiri.`
  },
  {
    id: "kaggle",
    q: "Prestasi Kaggle-nya apa?",
    tags: ["kaggle", "kompetisi", "lomba", "leaderboard", "skor", "peringkat", "competition", "medali"],
    a: `Dua kompetisi yang serius diikuti: NFL Big Data Bowl 2027 (University Track) dengan korelasi 0,43 setelah penyesuaian draft, dan Name That LLM dengan metrik balanced accuracy. Di Name That LLM skornya bertahan di sekitar 0,68 di public leaderboard, sementara puncak leaderboard ada di kisaran 0,75. Tidak ada medali yang diklaim di halaman ini.`
  },
  {
    id: "haki",
    q: "Sertifikat atau karya tulisnya apa?",
    tags: ["sertifikat", "hak cipta", "haki", "karya tulis", "car free day", "polusi", "kualitas udara", "uji t berpasangan", "penghargaan", "prestasi"],
    a: `Ada karya tulis berjudul "Evaluating the Impact of Car Free Day on Air Quality Using Paired Sample T-Test" yang tercatat sebagai ciptaan di Kemenkumham dengan nomor EC002026095667 dan pemegang hak cipta UNNES. Isinya uji-t berpasangan untuk membandingkan kualitas udara pada hari Car Free Day dan hari biasa. Penulisnya tim, bukan satu orang.`
  },
  {
    id: "cabjam",
    q: "Pengalaman di luar data apa?",
    tags: ["usaha", "bisnis", "jualan", "selai", "kubis", "cabjam", "kewirausahaan", "keuangan", "wirausaha", "startup kampus"],
    a: `Jadi penanggung jawab keuangan pada CabJam, usaha selai kubis kelompok 16 mata kuliah Kewirausahaan. Mulai dari produksi perdana September 2026 sampai penjualan di Gelar Karya MIPA Semarang. Tugasnya mencatat biaya bahan, menetapkan harga, dan menghitung laba per produksi, lalu memakainya untuk menyesuaikan takaran gula setelah masukan pembeli pertama.`
  },
  {
    id: "survei",
    q: "Pernah kerja lapangan?",
    tags: ["survei", "survey", "lapangan", "kkmp", "angket", "kuesioner", "responden", "wawancara", "cepoko"],
    a: `Pernah, lewat survei KKMP di Cepoko. Mulai dari menyusun angket, mengambil data ke responden, sampai mengolah dan menuliskan hasilnya jadi laporan. Pengalaman ini yang membuat dia terbiasa dengan data yang tidak rapi, karena isian lapangan jarang sesuai rencana awal.`
  },
  {
    id: "tim",
    q: "Bisa kerja tim?",
    tags: ["tim", "kelompok", "kolaborasi", "teamwork", "kerja sama", "organisasi", "kepemimpinan"],
    a: `Semua proyek besar di halaman ini punya unsur tim. Dashboard NYC dikerjakan Kelompok 07, karya tulis Car Free Day ditulis beberapa orang, CabJam dikelola empat anggota dengan pembagian tugas tertulis, dan survei Cepoko dikerjakan bersama. Di CabJam perannya sebagai penanggung jawab keuangan, bukan ketua.`
  },
  {
    id: "magang",
    q: "Bisa diajak magang?",
    tags: ["magang", "internship", "intern", "kerja", "lowongan", "rekrut", "hire", "ketersediaan", "available", "kontrak", "part time", "remote"],
    a: `Untuk ketersediaan magang, tanggal mulai, dan skema kerja, halaman ini tidak menyimpannya, jadi sebaiknya ditanyakan langsung. Yang bisa dinilai dari sini: repo publik yang bisa dibaca, aplikasi yang bisa dibuka, dan laporan yang bisa diminta. Pengalaman lapangan sudah ada lewat survei dan magang mandiri.`
  },
  {
    id: "kontak",
    q: "Bagaimana cara menghubungi?",
    tags: ["kontak", "email", "hubungi", "linkedin", "whatsapp", "wa", "nomor", "telepon", "dm", "sosmed", "instagram", "menghubungi", "cara kontak", "kontaknya"],
    a: `Lewat GitHub <a href="https://github.com/zhabyanrafnannq" target="_blank" rel="noopener">zhabyanrafnannq</a> atau Kaggle <a href="https://www.kaggle.com/zhabyanrafnan01" target="_blank" rel="noopener">zhabyanrafnan01</a>. Alamat email dan nomor telepon sengaja tidak dipasang di halaman publik ini; kalau dibutuhkan untuk keperluan resmi, bisa diminta langsung.`
  },
  {
    id: "riset",
    q: "Riset atau skripsinya soal apa?",
    tags: ["skripsi", "tesis", "riset", "penelitian", "thesis", "topik penelitian", "arah penelitian", "risetnya", "penelitiannya", "penelitian apa"],
    a: `Arah riset yang sedang dijalani ada dua: statistika spasial dan analisis korpus teks. Jejaknya kelihatan di spatial-stats-id (Moran's I, LISA, regresi spasial) dan korpus-skripsi-statistika (harvest metadata, tren topik, kemiripan judul). Judul final skripsi belum dipasang di halaman ini.`
  },
  {
    id: "motivasi",
    q: "Kenapa tertarik data publik?",
    tags: ["motivasi", "tertarik", "minat", "alasan", "tujuan", "visi", "misi", "data pemerintah", "suka data publik", "kenapa suka", "tertarik data", "motivasi"],
    a: `Karena datanya sudah ada dan sudah dibayar publik, tapi sering berhenti sebagai tabel yang tidak dibuka siapa pun. Pemerintah punya gempa BMKG, katalog Satu Data, statistik BPS, dan angka APBD; yang jarang ada alat bacanya. Jadi sebagian besar proyeknya adalah pekerjaan kecil untuk menutup jarak itu, satu dashboard per waktu.`
  },
  {
    id: "tantangan",
    q: "Apa bagian tersulit dari proyek-proyeknya?",
    tags: ["sulit", "tantangan", "kendala", "hambatan", "kesulitan", "masalah", "error", "gagal", "kegagalan", "tersulit", "paling sulit", "kesulitannya"],
    a: `Bagian tersulit hampir selalu data mentahnya, bukan modelnya. Portal Satu Data kadang membalas HTTP 200 dengan halaman kosong, BMKG mengubah bentuk payload, dan repositori kampus memblokir klien non-browser dengan 403. Menyelesaikan itu butuh validasi respons, cache yang tidak menyimpan hasil palsu, dan keberanian untuk menyerah pada sumber yang memang menolak.`
  },
  {
    id: "favorit",
    q: "Proyek favoritnya yang mana?",
    tags: ["proyek favorit", "proyek paling suka", "paling suka", "proyek paling bagus", "kebanggaan", "proyek terbaik"],
    a: `Kalau dilihat dari berapa lama digarap, Nusantara DataHub. Kalau dilihat dari yang paling cepat memberi kejutan, benford-apbd, karena pola digit anggaran daerah bisa menunjukkan hal yang tidak kelihatan di tabel biasa. Korpus skripsi juga dianggap paling aneh sekaligus menyenangkan, karena memanen metadata 11 kampus bukan pekerjaan yang biasa dikerjakan mahasiswa.`
  },
  {
    id: "kelemahan",
    q: "Apa kelemahannya?",
    tags: ["kelemahan", "kekurangan", "weakness", "belum bisa", "keterbatasan", "limitasi", "gap"],
    a: `Belum punya satu bidang yang benar-benar dalam. Model machine learning-nya masih sebatas memakai model siap pakai dan validasi sederhana, belum pernah melatih model besar dari nol. Penulisan metodologi juga masih diperbaiki, karena laporan sering terlalu cepat ke hasil tanpa menjelaskan kenapa metodenya dipilih.`
  },
  {
    id: "kekuatan",
    q: "Kenapa harus memilih dia?",
    tags: ["kelebihan", "kekuatan", "strength", "kenapa pilih", "nilai jual", "beda dengan", "unggulan", "keunikan", "pilih", "pilih dia", "direkrut", "memilih", "alasan memilih", "bisa apa saja", "bisa apa"],
    a: `Yang bisa dicek tanpa percaya kata-kata: enam repo publik yang jalan, satu dashboard yang live di internet, laporan yang bisa dibaca, dan angka yang bisa diverifikasi di README masing-masing. Yang biasanya jarang dimiliki mahasiswa tingkat ini adalah kebiasaan menyelesaikan proyek sampai jadi aplikasi yang bisa dibuka orang lain, bukan berhenti di notebook.`
  },
  {
    id: "opendata",
    q: "Data apa saja yang pernah dipakai?",
    tags: ["data publik", "open data", "sumber data", "bps", "djpk", "bmkg", "ssgi", "big", "kemenkes", "data indonesia", "dataset"],
    a: `BMKG untuk gempa, Satu Data Indonesia untuk katalog dataset, Open-Meteo untuk cuaca, BPS 2022 untuk statistik daerah, SSGI 2022 Kemenkes untuk stunting, DJPK Kemenkeu untuk APBD dan dana desa, geometri wilayah dari BIG, USGS untuk data gempa global, dan NYC Open Data untuk kehadiran sekolah.`
  },
  {
    id: "database",
    q: "Bisa SQL dan SPSS?",
    tags: ["sql", "mysql", "database", "basis data", "spss", "excel", "query", "join"],
    a: `MySQL dipakai untuk merancang skema, join, dan fungsi agregasi, termasuk untuk tugas basis data e-commerce. SPSS dipakai untuk ANOVA, uji lanjut, dan control chart, dengan lisensi lokal di laptop. Excel tetap dipakai untuk pekerjaan cepat, tapi bukan tempat menyimpan data yang serius.`
  },
  {
    id: "ml",
    q: "Pengalaman machine learning-nya bagaimana?",
    tags: ["machine learning", "ml", "model", "random forest", "sklearn", "klasifikasi", "regresi model", "prediksi", "deep learning"],
    a: `Sejauh ini berupa model tabular dan teks: Random Forest untuk deret waktu, klasifikasi teks di Name That LLM, dan indeks kinematika di NFL Big Data Bowl. Untuk deep learning, pengalamannya masih di computer vision dengan model siap pakai seperti MediaPipe, belum melatih arsitektur sendiri.`
  },
  {
    id: "beda-statkit",
    q: "Bedanya StatKit dan Nusantara DataHub?",
    tags: ["beda statkit", "statkit vs", "beda nusantara", "perbedaan proyek"],
    a: `StatKit satu file HTML sekitar 58 KB, tanpa dependensi, jalan sepenuhnya offline, isinya kalkulator statistik. Nusantara DataHub aplikasi Next.js 15 dengan node_modules, butuh internet karena menarik data BMKG, Satu Data, dan Open-Meteo. Dua proyek terpisah, tidak berbagi kode.`
  },
  {
    id: "pelajaran",
    q: "Apa yang bisa dipelajari dari dia?",
    tags: ["belajar", "saran", "tips", "pemula", "mulai dari mana", "mahasiswa baru", "nasihat"],
    a: `Kalau dari cara kerjanya: ambil satu pertanyaan kecil, jadikan satu alat yang bisa dibuka orang lain, lalu tulis batasannya. Proyek pertama yang direkomendasikan justru yang paling sederhana, misalnya dashboard dari satu API publik, karena yang dilatih di situ adalah bagian yang tidak diajarkan di kelas: data kotor, portal yang mati, dan hasil kosong yang menipu.`
  },
  {
    id: "bot",
    q: "Kamu AI?",
    tags: ["kamu siapa", "ini ai", "kamu ai", "kamu bot", "robot", "chatbot", "kecerdasan buatan", "asisten", "gpt"],
    a: `Bukan model bahasa. Saya pencocok pertanyaan yang jalan di dalam halaman ini: pertanyaan Anda dicocokkan dengan 43 catatan profil, lalu jawaban yang paling dekat ditampilkan. Karena itu saya bisa jalan tanpa internet dan tanpa mengirim data ke mana pun, tapi saya juga tidak bisa menjawab hal yang tidak ada di catatan.`
  },
  {
    id: "terima-kasih",
    q: "Terima kasih",
    tags: ["terima kasih", "makasih", "thanks", "thank you", "oke", "sip", "mantap"],
    a: `Sama-sama. Kalau ada yang belum terjawab, biasanya jawabannya ada di README repo atau bisa ditanyakan langsung ke Zhabyan.`
  },
  {
    id: "belum-ada",
    q: "Umur berapa?",
    tags: ["umur", "usia", "lahir", "tanggal lahir", "genap", "makanan favorit", "makanan kesukaan", "film favorit", "musik favorit"],
    a: `Tidak ada di catatan profil ini. Yang tercatat hanya hal-hal yang berhubungan dengan pekerjaan: proyek, keahlian, kuliah, dan karya.`
  },
  {
    id: "hobi",
    q: "Hobinya apa?",
    tags: ["hobi", "liburan", "suka ngapain", "waktu luang", "kesukaan"],
    a: `Tidak ada di catatan profil ini. Yang kelihatan dari jejak kerjanya: kalau ada data resmi yang belum punya alat baca, dia biasanya langsung membuatnya sendiri, dan itu sering menghabiskan waktu luang.`
  },
  {
    id: "gaji",
    q: "Ekspektasi gajinya berapa?",
    tags: ["gaji", "salary", "bayaran", "fee", "honor", "upah", "negosiasi"],
    a: `Tidak ada di halaman ini, dan memang bukan tempatnya. Untuk pembahasan itu, hubungi Zhabyan langsung.`
  }
];

/* ------------------------------------------------------------------ */

const STOP = new Set(("yang dan di ke dari untuk saya aku kamu apa itu ini ada bisa kah nya dengan atau juga sih dong ya tentang soal gimana bagaimana berapa siapa dimana mana kapan mengapa kenapa adalah pada dalam banyak lebih sudah belum masih akan bikin buat punya pernah tolong coba jelaskan ceritakan kasih tau tahu info kak min nih tuh deh kok apakah apakahkah punyakah gitu begitu caranya gimanaa dia orang pak").split(" "));

const SUGGEST = [
  "Proyeknya apa saja?",
  "Ceritakan soal Nusantara DataHub",
  "Python-nya sampai mana?",
  "Prestasi Kaggle-nya apa?",
  "Pernah kerja lapangan?",
  "Bisa diajak magang?",
  "Apa kelemahannya?",
  "Bagaimana cara menghubungi?"
];

function norm(s) {
  return String(s).toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stem(t) {
  if (t.length >= 6) {
    return t.replace(/(nya|kah|lah|pun|ku|mu)$/, "");
  }
  return t;
}

function tokenize(s) {
  return norm(s).split(" ").map(stem).filter(function (t) {
    return t.length >= 3 && !STOP.has(t);
  });
}

function scoreEntry(entry, rawQuery) {
  const qn = " " + norm(rawQuery) + " ";
  const qStem = " " + norm(rawQuery).split(" ").map(stem).join(" ") + " ";
  const tokens = tokenize(rawQuery);
  let score = 0;

  entry.tags.forEach(function (tag) {
    const t = norm(tag);
    if (!t) return;
    const tStem = t.split(" ").map(stem).join(" ");
    const words = t.split(" ").length;
    if (qn.indexOf(" " + t + " ") !== -1 || qStem.indexOf(" " + tStem + " ") !== -1) {
      score += 2 + words;
    } else if (words > 1 && (qn.indexOf(t) !== -1 || qStem.indexOf(tStem) !== -1)) {
      score += 1.5 + words;
    }
  });

  const tagTokens = [];
  entry.tags.forEach(function (tag) {
    norm(tag).split(" ").map(stem).forEach(function (w) {
      if (w.length >= 4) tagTokens.push(w);
    });
  });

  tokens.forEach(function (tok) {
    for (let i = 0; i < tagTokens.length; i++) {
      const t = tagTokens[i];
      if (t === tok) { score += 1.6; break; }
      if (tok.length >= 5 && t.length >= 5) {
        if (t.indexOf(tok) === 0 || tok.indexOf(t) === 0) { score += 1.0; break; }
        if (tok.indexOf(t) !== -1 || t.indexOf(tok) !== -1) { score += 0.8; break; }
      }
    }
  });

  if (qn.indexOf(" " + entry.id.replace(/-/g, " ") + " ") !== -1) score += 3;
  return score;
}

function rank(query) {
  return KB.map(function (entry) {
    return { entry: entry, score: scoreEntry(entry, query) };
  }).sort(function (a, b) { return b.score - a.score; });
}

function chipsFor(entry, seed) {
  const out = [];
  for (let i = 0; i < 3; i++) {
    const idx = (seed + i * 3 + 1) % SUGGEST.length;
    const s = SUGGEST[idx];
    if (s !== entry.q && out.indexOf(s) === -1) out.push(s);
  }
  return out;
}

function answer(query) {
  const cleaned = String(query || "").trim();
  if (!cleaned) {
    return {
      id: "kosong",
      ok: false,
      a: "Tulis pertanyaannya dulu, misalnya soal proyek, keahlian, atau kompetisi.",
      chips: SUGGEST.slice(0, 3)
    };
  }

  const ranked = rank(cleaned);
  const best = ranked[0];
  const second = ranked[1];
  const THRESHOLD = 2.0;

  if (!best || best.score < THRESHOLD) {
    return {
      id: "fallback",
      ok: false,
      a: "Bagian itu belum ada di catatan profil saya. Yang bisa saya jawab: proyek dan isinya, keahlian teknis, kuliah dan riset, kompetisi, karya yang tercatat, atau cara menghubungi.",
      chips: SUGGEST.slice(0, 4)
    };
  }

  let text = best.entry.a;
  let extra = null;

  if (second && second.score >= THRESHOLD && second.score >= best.score * 0.85 && second.entry.id !== best.entry.id) {
    extra = second.entry;
    text += '<div class="also"><span>Juga soal itu:</span>' + second.entry.a + "</div>";
  }

  const seed = best.entry.id.length + (extra ? extra.id.length : 0);
  return {
    id: best.entry.id,
    ok: true,
    score: Math.round(best.score * 10) / 10,
    a: text,
    chips: chipsFor(best.entry, seed)
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { KB: KB, answer: answer, norm: norm, tokenize: tokenize, rank: rank, SUGGEST: SUGGEST };
}
