const fs = require("fs");
const path = require("path");

const dir = __dirname;
const tpl = fs.readFileSync(path.join(dir, "template.html"), "utf8");
const core = fs.readFileSync(path.join(dir, "core.js"), "utf8");

if (tpl.indexOf("/*__CORE__*/") === -1) {
  throw new Error("placeholder /*__CORE__*/ tidak ada di template.html");
}

let out = tpl.replace("/*__CORE__*/", () => core);
if (out.indexOf("/*__CORE__*/") !== -1) throw new Error("placeholder masih tersisa");

// foto disisipkan sebagai data URI supaya hasil akhirnya tetap satu file
const fotoPath = path.join(dir, "foto.jpg");
if (fs.existsSync(fotoPath)) {
  const b64 = fs.readFileSync(fotoPath).toString("base64");
  const before = out.length;
  out = out.replace(/src="foto\.jpg"/g, () => 'src="data:image/jpeg;base64,' + b64 + '"');
  console.log(`foto: data URI ~${(b64.length / 1024).toFixed(0)} KB`);
  if (out.length === before) console.log("foto: peringatan, referensi foto.jpg tidak ditemukan di template");
} else {
  console.log("foto: foto.jpg tidak ada, halaman memakai referensi berkas biasa");
}

const target = path.join(dir, "index.html");
fs.writeFileSync(target, out, "utf8");
console.log(`index.html: ${(Buffer.byteLength(out) / 1024).toFixed(1)} KB`);

// salinan untuk deploy (Cloudflare Pages / Workers Assets)
const dist = path.join(dir, "dist");
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, "index.html"), out, "utf8");

// aset ikon ikut disalin supaya favicon.ico & apple-touch-icon bisa diambil langsung
for (const nama of ["favicon.ico", "favicon.svg", "apple-touch-icon.png"]) {
  const asal = path.join(dir, nama);
  if (fs.existsSync(asal)) {
    fs.copyFileSync(asal, path.join(dist, nama));
    console.log(`dist/${nama}: ${fs.statSync(asal).size} B`);
  } else {
    console.log(`dist/${nama}: peringatan, berkas tidak ditemukan`);
  }
}
console.log("dist/index.html: siap deploy");
