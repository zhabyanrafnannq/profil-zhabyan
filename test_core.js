const { answer, KB } = require("./core.js");

const CASES = [
  ["halo", "sapaan"],
  ["siang, mau tanya", "sapaan"],
  ["zhabyan itu siapa sih", "identitas"],
  ["profilnya dong", "identitas"],
  ["kuliah di mana", "kampus"],
  ["jurusan apa", "kampus"],
  ["tinggal di mana", "domisili"],
  ["pakai bahasa pemrograman apa", "bahasa"],
  ["python nya sampai mana", "python"],
  ["bisa R ga", "r"],
  ["bisa bikin website", "web"],
  ["metode statistik apa aja yang pernah dipakai", "metode"],
  ["proyeknya apa saja", "daftar-proyek"],
  ["portfolio", "daftar-proyek"],
  ["ceritakan nusantara datahub", "nusantara"],
  ["datahub itu apa", "nusantara"],
  ["benford apbd", "benford"],
  ["spatial stats id", "spatial"],
  ["moran I", "spatial"],
  ["korpus skripsi", "korpus"],
  ["oai pmh", "korpus"],
  ["proyek nfl", "nfl"],
  ["big data bowl", "nfl"],
  ["name that llm", "ntl"],
  ["dashboard nyc", "nyc"],
  ["bike sharing", "bike"],
  ["statkit", "statkit"],
  ["computer vision", "cv"],
  ["bisindo", "cv"],
  ["kaggle", "kaggle"],
  ["prestasi", "haki"],
  ["sertifikat hak cipta", "haki"],
  ["pengalaman jualan", "cabjam"],
  ["pernah survei", "survei"],
  ["bisa kerja tim", "tim"],
  ["bisa magang", "magang"],
  ["kontak", "kontak"],
  ["cara menghubungi", "kontak"],
  ["risetnya apa", "riset"],
  ["kenapa suka data publik", "motivasi"],
  ["bagian tersulit", "tantangan"],
  ["proyek favorit", "favorit"],
  ["kelemahan", "kelemahan"],
  ["kenapa harus pilih dia", "kekuatan"],
  ["sumber data apa saja", "opendata"],
  ["bisa sql", "database"],
  ["machine learning", "ml"],
  ["beda statkit dan nusantara", "beda-statkit"],
  ["tips buat pemula", "pelajaran"],
  ["kamu ai ya", "bot"],
  ["makasih", "terima-kasih"],
  ["umur", "belum-ada"],
  ["hobi", "hobi"],
  ["gaji", "gaji"],
  ["kelemahannya apa", "kelemahan"],
  ["proyeknya apa aja", "daftar-proyek"],
  ["skill python nya gimana", "python"],
  ["dia bisa apa saja", "kekuatan"],
  ["magangnya gimana", "magang"],
  ["kontaknya dimana", "kontak"],
  ["sertifikatnya apa", "haki"],
  ["bisindo itu apa", "cv"],
  ["resep nasi goreng", "fallback"],
  ["siapa presiden indonesia", "fallback"],
  ["", "kosong"]
];

let pass = 0;
const fails = [];
for (const [q, want] of CASES) {
  const r = answer(q);
  const ok = r.id === want;
  if (ok) pass++;
  else fails.push({ q, want, got: r.id, score: r.score });
}
console.log(`KB entries: ${KB.length}`);
console.log(`lulus ${pass}/${CASES.length}`);
if (fails.length) {
  console.log("GAGAL:");
  fails.forEach(f => console.log(`  "${f.q}" -> ${f.got} (skor ${f.score}), harusnya ${f.want}`));
}

const low = [
  "apa kabar",
  "dia anak baik ga",
  "bisa ngajar statistik?",
  "kapan lulus",
  "punya pacar",
  "makanan favorit"
];
console.log("\ncek pertanyaan di luar data:");
low.forEach(q => {
  const r = answer(q);
  console.log(`  "${q}" -> ${r.id} (skor ${r.score === undefined ? "-" : r.score})`);
});
