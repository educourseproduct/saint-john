// Array: daftar soal dalam satu variabel
let soal = [
  "Rara lebih suka kopi daripada teh.",
  "Rara takut kucing.",
  "Rara bisa main gitar.",
  // BARU: dua soal tambahan
  "Warna favorit Rara adalah hijau.",
  "Rara pernah juara lomba gambar."
];

// BARU: kunci jawaban, urutannya sama dengan soal
let kunci = [true, false, false, false, true];

let nomor = 0;
let skor = 0; // BARU
let teksSoal = document.getElementById("soal");
let hasil = document.getElementById("hasil"); // BARU

// Function: menampilkan satu soal atau skor akhir
function tampilkanSoal() {
  if (nomor < soal.length) {
    teksSoal.textContent = soal[nomor];
  } else {
    // BARU: tampilkan skor dan sembunyikan tombol
    teksSoal.textContent = "Skormu " + skor + " dari " + soal.length;
    document.getElementById("tombol").className = "sembunyi";
  }
}

// BARU: periksa jawaban teman (menggantikan soalBerikutnya)
function periksa(jawaban) {
  if (jawaban === kunci[nomor]) {
    skor = skor + 1;
    hasil.textContent = "Tepat!";
    hasil.className = "tepat";
  } else {
    hasil.textContent = "Yah, keliru!";
    hasil.className = "keliru";
  }
  nomor = nomor + 1;
  tampilkanSoal();
}

document.getElementById("benar").addEventListener("click", function () {
  periksa(true);
});
document.getElementById("salah").addEventListener("click", function () {
  periksa(false);
});

tampilkanSoal();
