// Array: daftar soal dalam satu variabel
let soal = [
  "Rara lebih suka kopi daripada teh.",
  "Rara takut kucing.",
  "Rara bisa main gitar."
];

// Indeks dimulai dari 0
let nomor = 0;
let teksSoal = document.getElementById("soal");

// Function: menampilkan satu soal
function tampilkanSoal() {
  teksSoal.textContent = soal[nomor];
}

// Function: pindah ke soal berikutnya, berhenti di soal terakhir
function soalBerikutnya() {
  if (nomor < soal.length - 1) {
    nomor = nomor + 1;
    tampilkanSoal();
  }
}

document.getElementById("benar").addEventListener("click", soalBerikutnya);
document.getElementById("salah").addEventListener("click", soalBerikutnya);

tampilkanSoal();
